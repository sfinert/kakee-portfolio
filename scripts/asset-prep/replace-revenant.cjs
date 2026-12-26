// Replaces every Revenant file on the site from a new master of the film.
//
//   node scripts/asset-prep/replace-revenant.cjs <master.mp4> [--start <seconds>] [--out <folder>] [--preset <x264 preset>]
//
// The site plays a 94.86 s cut of the film. The cut's place in the master is found by lining up
// the two soundtracks, so the same passage is used again; --start sets it by hand instead.
// FFmpeg and FFprobe must be on PATH (or set FFMPEG / FFPROBE).
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '../..');
const args = process.argv.slice(2);
const option = name => {
  const at = args.indexOf(name);
  return at < 0 ? undefined : args.splice(at, 2)[1];
};
const startOption = option('--start');
const outRoot = path.resolve(option('--out') || path.join(root, 'public'));
const preset = option('--preset') || 'slow';
const master = args[0];
const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const ffprobe = process.env.FFPROBE || 'ffprobe';
const reference = path.join(root, 'public/media/works/revenant.mp4');
const live = outRoot === path.join(root, 'public');

// Where each derived file sits inside the cut, in seconds from the cut's first frame.
const CUT_SECONDS = 94.863991;
const POSTER_AT = 20.833;
const STAGE = { at: 19, seconds: 8 };
const LOOP = { at: 18.1, seconds: 10, posterAt: 4 };

if (!master || !fs.existsSync(master)) {
  console.error('Give the path of the new master, e.g.\n  node scripts/asset-prep/replace-revenant.cjs ~/Documents/Work/audio_visual/revenant_4k/final/Revenant_4K_final.mp4');
  process.exit(1);
}
const run = list => execFileSync(ffmpeg, ['-v', 'error', '-y', ...list], { stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 256 * 1024 * 1024 });
const probe = (file, entries) => JSON.parse(execFileSync(ffprobe, ['-v', 'error', '-show_entries', entries, '-of', 'json', file]).toString());

const info = probe(master, 'format=duration:stream=codec_type,width,height,r_frame_rate,color_transfer,pix_fmt');
const picture = info.streams.find(stream => stream.codec_type === 'video');
const duration = Number(info.format.duration);
const hasSound = info.streams.some(stream => stream.codec_type === 'audio');
console.log(`Master: ${picture.width}×${picture.height}, ${picture.r_frame_rate} fps, ${duration.toFixed(2)} s, ${picture.pix_fmt}`);
if (/smpte2084|arib-std-b67/.test(picture.color_transfer || '')) {
  console.error('This master is HDR. A plain conversion would wash it out; export an SDR (Rec.709) master and run this again.');
  process.exit(1);
}
if (duration < CUT_SECONDS) {
  console.error(`The master is shorter than the ${CUT_SECONDS.toFixed(2)} s cut the site plays.`);
  process.exit(1);
}

// Loudness of a soundtrack, one value every 10 ms.
function envelope(file) {
  const pcm = run(['-i', file, '-vn', '-ac', '1', '-ar', '8000', '-f', 's16le', 'pipe:1']);
  const values = new Float32Array(Math.floor(pcm.length / 160));
  for (let index = 0; index < values.length; index++) {
    let energy = 0;
    for (let sample = 0; sample < 80; sample++) {
      const value = pcm.readInt16LE((index * 80 + sample) * 2) / 32768;
      energy += value * value;
    }
    values[index] = Math.sqrt(energy / 80);
  }
  return values;
}
// Slides the cut's loudness curve along the master's and returns the best fit.
function align(cut, whole) {
  const count = cut.length;
  const cutMean = cut.reduce((sum, value) => sum + value, 0) / count;
  let cutPower = 0;
  for (const value of cut) cutPower += (value - cutMean) ** 2;
  let best = { score: -1, lag: 0 };
  let runnerUp = -1;
  for (let lag = 0; lag + count <= whole.length; lag++) {
    let mean = 0;
    for (let index = 0; index < count; index++) mean += whole[lag + index];
    mean /= count;
    let cross = 0;
    let power = 0;
    for (let index = 0; index < count; index++) {
      const value = whole[lag + index] - mean;
      cross += value * (cut[index] - cutMean);
      power += value * value;
    }
    const score = cross / Math.sqrt(power * cutPower || 1);
    if (score > best.score) {
      if (Math.abs(lag - best.lag) > 100) runnerUp = best.score;
      best = { score, lag };
    } else if (Math.abs(lag - best.lag) > 100 && score > runnerUp) {
      runnerUp = score;
    }
  }
  return { seconds: best.lag / 100, score: best.score, runnerUp };
}

let start;
if (startOption !== undefined) {
  start = Number(startOption);
  console.log(`Cut starts at ${start.toFixed(3)} s of the master (given).`);
} else {
  if (!fs.existsSync(reference) || !hasSound) {
    console.error('Nothing to line the master up with. Pass --start <seconds>.');
    process.exit(1);
  }
  const found = align(envelope(reference), envelope(master));
  console.log(`Cut starts at ${found.seconds.toFixed(2)} s of the master (soundtrack match ${found.score.toFixed(3)}, next best ${found.runnerUp.toFixed(3)}).`);
  if (found.score < .6) {
    console.error('The soundtracks do not line up well enough to trust. Pass --start <seconds>.');
    process.exit(1);
  }
  start = found.seconds;
}
if (start + CUT_SECONDS > duration + .05) {
  console.error('The cut would run past the end of the master.');
  process.exit(1);
}

// Old and new frames side by side, to check by eye that the passage is the same.
if (fs.existsSync(reference)) {
  const checks = path.join(root, 'exports');
  fs.mkdirSync(checks, { recursive: true });
  for (const at of [5, 47, 90]) {
    run(['-ss', String(at), '-i', reference, '-ss', String(start + at), '-i', master,
      '-filter_complex', '[0:v]scale=640:360[a];[1:v]scale=640:360[b];[a][b]hstack', '-frames:v', '1', '-q:v', '3',
      path.join(checks, `revenant-check-${at}s.jpg`)]);
  }
  console.log('Wrote exports/revenant-check-*.jpg (old on the left, new on the right).');
}

const outputs = [];
function write(relative, list) {
  const target = path.join(outRoot, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const pending = target.replace(/(\.\w+)$/, '.pending$1');
  run([...list, pending]);
  outputs.push([pending, target, relative]);
}
const at = seconds => ['-ss', (start + seconds).toFixed(3)];
const x264 = (crf, extra = []) => ['-c:v', 'libx264', '-profile:v', 'high', '-preset', preset, '-crf', String(crf), '-pix_fmt', 'yuv420p', ...extra, '-movflags', '+faststart'];
const silent = ['-an', '-map_metadata', '-1'];

console.log('Encoding the film (this is the slow one)…');
write('media/works/revenant.mp4', [...at(0), '-t', String(CUT_SECONDS), '-i', master, '-map', '0:v:0', '-map', '0:a:0?',
  '-vf', 'scale=1920:1080:flags=lanczos', ...x264(23, ['-maxrate', '2800k', '-bufsize', '5600k', '-g', '120']),
  '-c:a', 'aac', '-b:a', '128k', '-ar', '44100', '-ac', '2', '-map_metadata', '-1']);
// The same cut for phones (hero-field.js picks it under 620px or with data saver): 720p30, same sound.
write('media/works/revenant-mobile.mp4', [...at(0), '-t', String(CUT_SECONDS), '-i', master, '-map', '0:v:0', '-map', '0:a:0?',
  '-vf', 'fps=30,scale=1280:720:flags=lanczos', ...x264(26, ['-maxrate', '1000k', '-bufsize', '2000k', '-g', '60']),
  '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-ac', '2', '-map_metadata', '-1']);
write('media/works/revenant-poster.jpg', [...at(POSTER_AT), '-i', master, '-frames:v', '1', '-vf', 'scale=1600:900:flags=lanczos', '-q:v', '3']);

console.log('Encoding the backdrop and loops…');
write('media/stage/revenant.mp4', [...at(STAGE.at), '-t', String(STAGE.seconds), '-i', master,
  '-vf', 'fps=30,scale=1600:900:flags=lanczos', ...x264(26, ['-g', '60']), ...silent]);
write('media/stage/revenant.jpg', [...at(STAGE.at), '-i', master, '-frames:v', '1', '-vf', 'scale=1600:900:flags=lanczos', '-q:v', '4']);
const upright = 'crop=ih*9/16:ih,scale=720:1280:flags=lanczos';
write('media/loathe-hero-desktop.mp4', [...at(LOOP.at), '-t', String(LOOP.seconds), '-i', master,
  '-vf', 'fps=30,scale=1440:810:flags=lanczos', ...x264(25, ['-g', '60']), ...silent]);
write('media/loathe-hero-mobile.mp4', [...at(LOOP.at), '-t', String(LOOP.seconds), '-i', master,
  '-vf', 'fps=30,' + upright, ...x264(25, ['-g', '60']), ...silent]);
write('media/loathe-poster-desktop.jpg', [...at(LOOP.at + LOOP.posterAt), '-i', master, '-frames:v', '1', '-vf', 'scale=1440:810:flags=lanczos', '-q:v', '3']);
write('media/loathe-poster-mobile.jpg', [...at(LOOP.at + LOOP.posterAt), '-i', master, '-frames:v', '1', '-vf', upright, '-q:v', '3']);

// Nothing on the site changes until every file has encoded.
for (const [pending, target, relative] of outputs) {
  fs.renameSync(pending, target);
  console.log(`${(fs.statSync(target).size / 1e6).toFixed(2).padStart(8)} MB  ${relative}`);
}
const film = fs.statSync(path.join(outRoot, 'media/works/revenant.mp4')).size / 1e6;
if (film > 50) console.warn(`The film is ${film.toFixed(0)} MB. GitHub warns above 50 MB and refuses files above 100 MB.`);

if (live) {
  // The points on the home page move to the soundtrack, so its analysis is redone from the new cut.
  execFileSync(process.execPath, [path.join(__dirname, 'build-audio-bands.cjs')], { stdio: 'inherit' });
  console.warn('The home corridor (public/assets/revenant-room/film.json) lists the lights of every frame of the old cut. If the passage or its lights changed, it has to be measured again; see HANDOFF.md.');
  console.log('Done. Check exports/revenant-check-*.jpg, then commit and push public/media and public/assets/revenant-hero-data.js.');
} else {
  console.log('Done (written outside public/, so the sound analysis was left alone).');
}

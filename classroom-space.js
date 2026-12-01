import { createSpace } from './station-space.js';

// The Classroom card of the Worlds & Objects reel as a space: its still is projected from the original render
// camera onto the rebuilt classroom (the Blender copy of the Maya scene), like the Shinjuku station.
const PLATE = 'media/stage/classroom-space-plate-4k.jpg';
// How far the first scroll carries the camera in, in metres. The desks start right in front of the lens:
// past about 1.5 m the camera skims them, at 2.5 m it reaches the candles.
const DEPTH = 1.2;
// The reel cut that owns the card.
const CUT = 'worlds';

const still = document.querySelector('.backdrops [data-work="classroom"]');
const stage = document.querySelector('#stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const coarse = matchMedia('(pointer: coarse)');
// A file:// page cannot upload its own images to WebGL, so it keeps the still without fetching the data.
const local = location.protocol === 'file:';
// stage.js runs after this module and installs the step hooks. A zero timeout can fire between two module
// scripts, so wait until the hooks are actually there (for a few seconds at most).
let tries = 0;
const init = () => {
  if (!still || !stage || local || reduce.matches || coarse.matches) return;
  if (stage.stepHooks && innerWidth >= 760) setupClassroomSpace(still, stage);
  else if (++tries < 60) setTimeout(init, 100);
};
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', init, { once: true });
else setTimeout(init);

// At rest the card's backdrop is the still. While it is the active work, the first step down (wheel, arrow,
// page down, space) enters the room instead of leaving the cut; the next step down leaves as usual, a step
// up walks back out to the still.
function setupClassroomSpace(still, stage) {
  const canvas = document.createElement('canvas');
  canvas.className = 'backdrop backdrop--space';
  canvas.setAttribute('aria-hidden', 'true');
  still.after(canvas);
  const cue = document.createElement('p');
  cue.className = 'space-cue space-cue--reel';
  cue.setAttribute('aria-hidden', 'true');
  cue.innerHTML = '<i></i><span>Scroll · 공간으로 들어가기</span>';
  stage.append(cue);

  let space;
  let loading = false;
  let failed = false;
  let inside = false;

  function load() {
    if (space || loading || failed) return;
    if (window.CLASSROOM_SPACE) return start();
    loading = true;
    const script = document.createElement('script');
    script.src = 'assets/classroom-space-data.js';
    script.fetchPriority = 'low';
    script.addEventListener('load', start, { once: true });
    script.addEventListener('error', () => { failed = true; }, { once: true });
    document.head.append(script);
  }

  function start() {
    loading = false;
    if (space || failed || !window.CLASSROOM_SPACE) return;
    const plate = new Image();
    plate.decoding = 'async';
    plate.addEventListener('load', () => {
      try {
        space = createSpace(window.CLASSROOM_SPACE, canvas, plate, {
          depth: DEPTH, far: 40, fog: 0x0d0d0c, shift: [0.05, 0.028], turn: [0.008, 0.005], depthSize: [1920, 734], debug: '__classroomSpace'
        });
      } catch (error) {
        failed = true;
        console.warn('Classroom space unavailable:', error);
        return;
      }
      sync();
    }, { once: true });
    // The 4K plate only where the GPU can hold it; otherwise the still itself.
    const probe = document.createElement('canvas').getContext('webgl');
    const fits = probe && probe.getParameter(probe.MAX_TEXTURE_SIZE) >= 4096;
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
    plate.src = still.currentSrc || still.src || still.dataset.src;
    if (fits) {
      const upgrade = () => {
        const sharp = new Image();
        sharp.decoding = 'async';
        sharp.addEventListener('load', () => space?.upgrade(sharp), { once: true });
        sharp.src = PLATE;
      };
      if ('requestIdleCallback' in window) requestIdleCallback(upgrade, { timeout: 6000 });
      else setTimeout(upgrade, 3000);
    }
  }

  const active = () => still.classList.contains('is-on') && stage.dataset.cut === CUT;

  function enter() {
    inside = true;
    stage.classList.add('space-inside');
    stage.holdReel?.(true);
    space.setRunning(true);
    space.to(1, 2300);
    canvas.classList.add('is-on');
    sync();
  }
  function hide() {
    canvas.classList.add('is-cut');
    canvas.classList.remove('is-on');
    void canvas.offsetWidth;
    canvas.classList.remove('is-cut');
    space.reset();
    space.setRunning(false);
  }
  function leave(walk) {
    if (!inside) return;
    inside = false;
    stage.classList.remove('space-inside');
    stage.holdReel?.(false);
    if (walk) {
      space.to(0, 1600, () => { if (!inside) hide(); });
      cue.classList.toggle('is-on', active());
    } else if (still.classList.contains('is-on')) {
      // The next cut wipes over this one: the last frame stays put underneath until the still is taken off.
      space.setRunning(false);
    } else {
      hide();
    }
  }

  stage.stepHooks.push(step => {
    if (!space || !active() || document.hidden) return false;
    if (step > 0 && !inside) { enter(); return true; }
    if (step < 0 && inside) { leave(true); return true; }
    return false;
  });

  function sync() {
    // The geometry is only fetched once the reel that shows it is on screen.
    if (still.getAttribute('src') && stage.dataset.cut === CUT) load();
    if (!space) return;
    // Any other way off the card (next cut, another card, a rail button, a hash link) resets the space.
    if (inside && !active()) leave(false);
    if (!inside && !still.classList.contains('is-on') && canvas.classList.contains('is-on')) hide();
    cue.classList.toggle('is-on', active() && !inside);
    if (inside) space.setRunning(!document.hidden);
  }

  new MutationObserver(sync).observe(still, { attributes: true, attributeFilter: ['class', 'src'] });
  new MutationObserver(sync).observe(stage, { attributes: true, attributeFilter: ['data-cut'] });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    if (space) { leave(false); hide(); }
    canvas.remove();
    cue.remove();
    failed = true;
    space = null;
  });
  sync();
}

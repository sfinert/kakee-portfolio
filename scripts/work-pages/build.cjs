// Writes public/work/<key>.html for every work listed in pages.cjs.
//   node scripts/work-pages/build.cjs
// The words come from projectData in public/works-data.js; the layout comes from pages.cjs.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const pub = path.join(root, 'public');
const { order, pages } = require('./pages.cjs');
const SITE = 'https://sfinert.github.io/kakee-portfolio/';
// A stamp from the file's contents, so a browser fetches work.css and work.js again when they change.
const stamp = file => '?v=' + require('crypto').createHash('md5').update(fs.readFileSync(path.join(pub, 'work', file))).digest('hex').slice(0, 8);

// ---- Reading what the site already knows ----
function readProjectData() {
  const source = fs.readFileSync(path.join(pub, 'works-data.js'), 'utf8');
  const start = source.indexOf('{', source.indexOf('const projectData ='));
  let depth = 0;
  let quote = null;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (char === '\\') index++;
      else if (char === quote) quote = null;
    } else if (char === '\'' || char === '"' || char === '`') {
      quote = char;
    } else if (char === '{') {
      depth++;
    } else if (char === '}' && --depth === 0) {
      return new Function('return ' + source.slice(start, index + 1))();
    }
  }
  throw new Error('projectData not found in public/works-data.js');
}

const bare = file => file.replace(/\?.*$/, '');

function imageSize(file) {
  const bytes = fs.readFileSync(path.join(pub, bare(file)));
  let at = 2;
  while (at < bytes.length) {
    if (bytes[at] !== 0xff) { at++; continue; }
    const marker = bytes[at + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  throw new Error('No size found in ' + file);
}

// ---- Small helpers ----
const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = text => esc(text).replace(/"/g, '&quot;');
const up = file => '../' + file;
const ratio = ([width, height]) => (width / height).toFixed(4);
const two = number => String(number).padStart(2, '0');

const TOOL_NAMES = {
  MAYA: 'Maya', ZBRUSH: 'ZBrush', 'SUBSTANCE PAINTER': 'Substance Painter', PHOTOSHOP: 'Photoshop', 'V-RAY': 'V-Ray',
  'UNREAL ENGINE 5': 'Unreal Engine 5', 'UNREAL ENGINE': 'Unreal Engine', BLENDER: 'Blender', TOUCHDESIGNER: 'TouchDesigner',
  'ADOBE FIREFLY': 'Adobe Firefly', 'NOMAD SCULPT': 'Nomad Sculpt', IPAD: 'iPad', '3D SCULPTURE': '3D sculpture'
};
const toolName = tool => TOOL_NAMES[tool] || tool.charAt(0) + tool.slice(1).toLowerCase();

function check(file) {
  if (!fs.existsSync(path.join(pub, bare(file)))) throw new Error('Missing file: public/' + bare(file));
  return file;
}

// ---- Sections ----
function hero(key, page, data) {
  const { kind, video, poster, image, position } = page.hero;
  const title = page.title || [page.name];
  const long = Math.max(...title.map(line => line.length)) >= 13;
  const place = position ? ` style="object-position:${position}"` : '';
  const still = image && (data.stills || []).find(item => item.src === bare(image));
  const media = video
    ? `<video class="wk-hero__media" src="${up(check(video))}" poster="${up(check(poster))}" muted loop playsinline autoplay preload="auto" aria-hidden="true"${place}></video>`
    : `<img class="wk-hero__media" src="${up(check(image))}" alt="${kind === 'cover' ? '' : attr(still ? still.alt : page.name)}" fetchpriority="high" decoding="async"${place}>`;
  const band = kind === 'cover' ? '' : ` style="--ar:${ratio(page.hero.ratio || imageSize(image))}"`;
  const facts = (data.specs || []).slice(0, 4).map(([name, value]) => `        <div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('\n');
  return `    <section class="wk-hero wk-hero--${kind}"${band} aria-labelledby="wk-title">
      ${media}
      <div class="wk-hero__shade" aria-hidden="true"></div>
      <div class="wk-hero__text">
        <p class="wk-eyebrow"><span>${esc(page.group)}</span> · ${esc(data.eyebrow)}</p>
        <h1 class="wk-title${long ? ' wk-title--long' : ''}${page.clearTitle ? ' wk-title--clear' : ''}" id="wk-title">${title.map(line => `<span class="wk-line"><span>${esc(line)}</span></span>`).join('')}</h1>
      </div>
${facts ? `      <dl class="wk-facts">\n${facts}\n      </dl>\n` : ''}      <a class="wk-cue" href="#brief"><span>Scroll</span><i aria-hidden="true"></i></a>
    </section>`;
}

// The finished renders, small, beside the brief. A click opens one across the whole screen (work.js).
// pages.cjs lists them as `finals`: a path, or { image, full, label, alt } when the full-screen file is a larger one.
// whole: true shows the picture uncropped, for an object on plain black.
function finals(page, data) {
  const items = (page.finals || []).map(item => (typeof item === 'string' ? { image: item } : item));
  if (!items.length) return '';
  const buttons = items.map(item => {
    const still = (data.stills || []).find(entry => entry.src === bare(item.image)) || {};
    const label = item.label || still.label || 'Final render';
    const [width, height] = imageSize(check(item.image));
    return `        <button class="wk-final${item.whole ? ' wk-final--whole' : ''}" type="button" data-full="${up(check(item.full || item.image))}" data-label="${attr(label)}" style="--ar:${(width / height).toFixed(4)}" aria-label="${attr(label)} 전체 화면으로 보기">
          <img src="${up(item.image)}" width="${width}" height="${height}" alt="${attr(still.alt || item.alt || label)}" loading="lazy" decoding="async">
          <span class="wk-final__cap"><span>${esc(label)}</span><span aria-hidden="true">Full screen ↗</span></span>
        </button>`;
  });
  return `      <div class="wk-finals" data-reveal data-count="${items.length}">
${buttons.join('\n')}
      </div>
`;
}

function brief(page, data) {
  const cut = page.breakAfter ? data.copy.indexOf(page.breakAfter) : -1;
  const paragraphs = cut < 0 ? [data.copy] : [data.copy.slice(0, cut + page.breakAfter.length), data.copy.slice(cut + page.breakAfter.length)].map(text => text.trim()).filter(Boolean);
  const tools = page.tools || data.tools.filter(tool => !tool.startsWith('CREDIT:')).map(toolName);
  return `    <section class="wk-brief" id="brief" aria-label="작업 소개">
      <p class="wk-eyebrow"><span>01</span> · Brief</p>
      <p class="wk-lead" data-reveal>${esc(page.name)}</p>
${page.sub ? `      <p class="wk-sub" data-reveal>${esc(page.sub)}</p>\n` : ''}${finals(page, data)}      <div class="wk-brief__body" data-reveal>
${paragraphs.map(text => `        <p>${esc(text)}</p>`).join('\n')}${page.notice ? `\n        <p class="wk-notice">${esc(page.notice)}</p>` : ''}
        <ul class="wk-tools" aria-label="사용 툴">
          ${tools.map(tool => `<li>${esc(tool)}</li>`).join('')}
        </ul>
      </div>
    </section>`;
}

function build(section, number, page, data) {
  const frames = section.frames;
  if (frames.length < 2 || frames.length > 3) throw new Error('A build needs two or three frames');
  const size = imageSize(check(frames[0].src));
  const stops = frames.length === 3 ? [0.02, 0.44, 0.9] : [0.02, 0.9];
  const stillOf = frame => (data.stills || []).find(item => item.src === bare(frame.from || frame.src));
  const notes = section.notes === 'highlights' ? (data.highlights || []).map(title => ({ title })) : section.notes || [];
  const mark = index => String.fromCharCode(65 + index);
  const pinned = notes.filter(note => note.x !== undefined);
  return `    <!-- Build: one camera, render after render. Scrolling wipes each over the last, then the notes come in. -->
    <section class="build build--${section.frame}" id="build" data-frames="${frames.length}" data-step="0" style="--ar:${ratio(size)}" aria-labelledby="build-title">
      <div class="build__pin">
        <div class="build__side">
          <p class="wk-eyebrow"><span>${two(number)}</span> · Build</p>
          <h2 class="build__title" id="build-title">${esc(section.heading)}</h2>
          <ol class="build__steps">
${frames.map((frame, index) => `            <li data-step="${index}">
              <button type="button" data-goto="${stops[index]}"><b>${two(index + 1)}</b><span>${esc(frame.label)}</span></button>
              <p>${esc(frame.note)}</p>
            </li>`).join('\n')}
          </ol>
${notes.length ? `          <ol class="build__notes" aria-label="렌더 주석">
${notes.map((note, index) => note.x !== undefined
    ? `            <li data-note="${index + 1}"><b>${mark(index)}</b><p><strong>${esc(note.title)}</strong>${esc(note.text)}</p></li>`
    : `            <li><b aria-hidden="true"></b><p><strong>${esc(note.title)}</strong>${note.text ? esc(note.text) : ''}</p></li>`).join('\n')}
          </ol>
` : ''}        </div>
        <div class="build__stage">
          <div class="build__frame">
${frames.map((frame, index) => `            <img class="build__layer build__layer--${index + 1}" src="${up(check(frame.src))}" width="${size[0]}" height="${size[1]}" alt="${attr(frame.alt || (stillOf(frame) || {}).alt || `${page.name} — ${frame.label}`)}" decoding="async">`).join('\n')}
            <span class="build__scan" aria-hidden="true"></span>
${pinned.length ? `            <div class="build__spots">
${notes.map((note, index) => note.x === undefined ? '' : `              <button class="spot" type="button" data-note="${index + 1}" style="--x:${note.x}%;--y:${note.y}%" aria-label="${mark(index)} — ${attr(note.title)}"><i>${mark(index)}</i></button>`).filter(Boolean).join('\n')}
            </div>
` : ''}          </div>
          <div class="build__meter" aria-hidden="true">
            ${frames.map((frame, index) => `<span data-step="${index}">${esc(frame.short)}</span>`).join('')}
            <i></i>
          </div>
        </div>
      </div>
    </section>`;
}

function head(number, eyebrow, heading, id, note) {
  return `      <header class="wk-head">
        <p class="wk-eyebrow"><span>${two(number)}</span> · ${esc(eyebrow)}</p>
        <h2 id="${id}">${esc(heading)}</h2>${note ? `\n        <p class="wk-head__note">${esc(note)}</p>` : ''}
      </header>`;
}

function stills(section, number, page, data) {
  const id = `stills-${number}`;
  const figures = section.items.map(item => {
    if (item.video) {
      const caption = [].concat(item.caption);
      return `        <figure style="--ar:${ratio(item.ratio)}" data-reveal>
          <video data-inview src="${up(check(item.video))}" poster="${up(check(item.poster))}" muted loop playsinline preload="none" aria-label="${attr(item.label)}"></video>
          <figcaption>${caption.map(text => `<span>${esc(text)}</span>`).join('')}</figcaption>
        </figure>`;
    }
    const still = (data.stills || []).find(entry => entry.src === bare(item.image)) || {};
    const size = imageSize(check(item.image));
    return `        <figure style="--ar:${ratio(size)}" data-reveal>
          <a href="${up(item.image)}" target="_blank" rel="noopener"><img src="${up(item.image)}" width="${size[0]}" height="${size[1]}" alt="${attr(still.alt || page.name)}" loading="lazy" decoding="async"></a>
          <figcaption><span>${esc(item.caption || still.label || '')}</span><span>↗</span></figcaption>
        </figure>`;
  });
  return `    <section class="wk-stills wk-stills--${section.layout}" aria-labelledby="${id}">
${head(number, section.eyebrow, section.heading, id, section.note)}
      <div class="wk-stills__grid">
${figures.join('\n')}
      </div>
    </section>`;
}

function film(section, number, page, data) {
  const id = `film-${number}`;
  const figures = section.videos.map(video => {
    const known = (data.videos || []).find(entry => bare(entry.src) === bare(video.src)) || {};
    const poster = video.poster || known.poster;
    const parts = (known.label || page.name).split(' · ');
    const caption = video.caption || (parts.length > 1 ? [parts.slice(0, -1).join(' · '), parts[parts.length - 1]] : parts);
    const label = video.label || `${page.name} 영상`;
    const player = video.loop
      ? `<video data-inview src="${up(check(video.src))}" poster="${up(check(poster))}" muted loop playsinline${video.controls ? ' controls' : ''} preload="none" aria-label="${attr(label)}"></video>`
      : `<video data-film src="${up(check(video.src))}" poster="${up(check(poster))}" controls playsinline preload="none" aria-label="${attr(label)}"></video>`;
    return `        <figure class="wk-film__frame" style="--ar:${ratio(video.ratio)}" data-reveal>
          ${player}
          <figcaption>${caption.map(text => `<span>${esc(text)}</span>`).join('')}</figcaption>
        </figure>`;
  });
  return `    <section class="wk-film" aria-labelledby="${id}">
${head(number, section.eyebrow, section.heading, id, section.note)}
      <div class="wk-film__list">
${figures.join('\n')}
      </div>
    </section>`;
}

function viewer(section, number, page, data) {
  if (!data.viewport) throw new Error(`${page.name} has no 3D model`);
  // The viewer fetches <name>.kmd beside the .glb address, so the .kmd is the file that must exist.
  check(data.viewport.src.replace(/\.glb$/, '.kmd'));
  const options = { ...data.viewport, src: up(data.viewport.src), poster: up(check(data.viewport.poster)), title: data.title };
  return `    <!-- The shared 3D viewer (project-viewer.js); work-viewer.js loads the model when this comes near the screen. -->
    <section class="wk-viewer" aria-labelledby="viewer-title" data-viewer='${attr(JSON.stringify(options)).replace(/&quot;/g, '"').replace(/'/g, '&#39;')}'>
${head(number, 'Model', 'In the round', 'viewer-title', section.note)}
      <div class="project-viewport" data-reveal>
        <div class="viewport-stage" id="viewportStage"><img id="viewportPoster" alt="" hidden></div>
        <div class="viewport-controls">
          <span>드래그해서 회전 · 휠이나 두 손가락으로 확대</span>
          <div class="viewport-buttons">
            <div class="viewport-modes" role="group" aria-label="3D 표시 방식">
              <button type="button" data-viewport-mode="matcap" aria-pressed="false" disabled hidden>Matcap</button>
              <button type="button" data-viewport-mode="texture" aria-pressed="false" disabled hidden>Texture</button>
              <button type="button" data-viewport-mode="clay" aria-pressed="true" disabled>Clay</button>
              <button type="button" data-viewport-mode="wire" aria-pressed="false" disabled>Wire</button>
            </div>
            <button type="button" id="viewportReset" disabled>시점 초기화</button>
            <button type="button" id="viewportFull">전체 화면</button>
          </div>
        </div>
        <p id="viewportStatus" role="status"></p>
      </div>
    </section>`;
}

function spec(section, number, page, data) {
  const rows = (data.specs || []).map(([name, value]) => [name, esc(value)]);
  const tools = page.tools || data.tools.filter(tool => !tool.startsWith('CREDIT:')).map(toolName);
  rows.push(['Tools', esc(tools.join(' · '))]);
  const credit = data.tools.find(tool => tool.startsWith('CREDIT:'));
  if (credit) rows.push(['Credit', esc(credit.slice(7).trim().toLowerCase())]);
  for (const [name, value] of section.extra || []) rows.push([name, esc(value)]);
  // Third-party assets whose licence asks for attribution: title and author link to the asset's page.
  if (section.assets) rows.push(['Assets', `<ul>${section.assets.map(asset => `<li>${asset.href ? `<a href="${attr(asset.href)}" target="_blank" rel="noopener">${esc(asset.text)}</a>` : esc(asset.text)}</li>`).join('')}</ul>`]);
  if (section.highlights !== false && data.highlights) rows.push(['Notes', `<ul>${data.highlights.map(line => `<li>${esc(line)}</li>`).join('')}</ul>`]);
  if (data.source) rows.push(['Source', `<a class="wk-link" href="${attr(data.source)}" target="_blank" rel="noopener"><span>Instagram</span><span aria-hidden="true">↗</span></a>`]);
  return `    <section class="wk-spec" aria-labelledby="spec-title">
${head(number, 'Spec', 'Sheet', 'spec-title')}
      <dl class="wk-sheet" data-reveal>
${rows.map(([name, value]) => `        <div><dt>${esc(name)}</dt><dd>${value}</dd></div>`).join('\n')}
      </dl>
    </section>`;
}

const SECTIONS = { build, stills, film, viewer, spec };

// ---- The page ----
function render(key, page, data) {
  const next = order[(order.indexOf(key) + 1) % order.length];
  const firstSentence = data.copy.split(/(?<=[다요]\.)\s/)[0];
  const share = bare(page.og || page.hero.poster || page.hero.image || page.thumb);
  const shareSize = imageSize(share);
  const preload = bare(page.hero.poster || page.hero.image) === (page.hero.poster || page.hero.image) ? page.hero.poster || page.hero.image : page.hero.poster;
  const hasViewer = page.sections.some(section => section.type === 'viewer');
  const body = page.sections.map((section, index) => SECTIONS[section.type](section, index + 2, page, data)).join('\n\n');
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
  <meta name="description" content="${attr(`${page.name} — ${firstSentence}`)}">
  <meta name="theme-color" content="#050505">
  <link rel="canonical" href="${SITE}work/${key}.html">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="So Yeon Kim">
  <meta property="og:url" content="${SITE}work/${key}.html">
  <meta property="og:title" content="${attr(page.name)} — So Yeon Kim">
  <meta property="og:description" content="${attr(firstSentence)}">
  <meta property="og:image" content="${SITE}${share}">
  <meta property="og:image:width" content="${shareSize[0]}">
  <meta property="og:image:height" content="${shareSize[1]}">
  <meta name="twitter:card" content="summary_large_image">
  <title>${esc(page.name)} — So Yeon Kim</title>
  <link rel="icon" href="../mark.svg" type="image/svg+xml">
  <link rel="preload" as="image" href="${up(preload)}" fetchpriority="high">
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="work.css${stamp('work.css')}">
  <script>document.documentElement.classList.add('js');</script>${hasViewer ? `
  <script type="importmap">{"imports":{"three":"../vendor/three.module.js"}}</script>` : ''}
</head>
<body class="work-page">
  <!-- Written by scripts/work-pages/build.cjs from public/works-data.js and scripts/work-pages/pages.cjs. Edit those, not this file. -->
  <header class="site-header">
    <a class="brand" href="../index.html" aria-label="So Yeon Kim 홈">
      <svg class="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" stroke-width="1.35"/>
        <path d="M20 6.8 22.4 14.2 29.3 10.7 25.8 17.6 33.2 20 25.8 22.4 29.3 29.3 22.4 25.8 20 33.2 17.6 25.8 10.7 29.3 14.2 22.4 6.8 20 14.2 17.6 10.7 10.7 17.6 14.2Z" fill="currentColor"/>
      </svg>
      <span class="brand-copy"><strong>SOYEON KIM</strong><small>3D &amp; MOVING IMAGE ARTIST</small></span>
    </a>
    <nav class="top-nav" aria-label="주요 메뉴">
      <a href="../index.html" class="nav-home">Home</a>
      <a href="../works.html" class="nav-work">Work</a>
      <a href="../cv.html">CV</a>
      <a href="../index.html#about">About</a>
      <a class="contact-trigger" href="../index.html#contact">Let’s talk</a>
    </nav>
  </header>

  <main>
${hero(key, page, data)}

${brief(page, data)}

${body}

    <nav class="wk-next" aria-label="다른 작업">
      <a class="wk-next__all wk-link" href="../works.html"><span aria-hidden="true">←</span><span>All work</span></a>
      <a class="wk-next__go" href="${next}.html">
        <span class="wk-eyebrow">Next</span>
        <strong>${esc(pages[next].name)}</strong>
        <img src="${up(check(pages[next].thumb))}" alt="" loading="lazy" decoding="async">
      </a>
    </nav>
  </main>

  <footer class="site-footer">
    <a class="footer-brand" href="../index.html">So Yeon Kim<span> / 3D &amp; MOVING IMAGE ARTIST</span></a>
    <p>장면을 만들고, 그 빛을 움직여 봅니다.</p>
    <div class="footer-links"><a href="https://www.instagram.com/kakeekukeko/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="../index.html#contact">CONTACT ↗</a><span>© 2026</span></div>
  </footer>

  <script src="work.js${stamp('work.js')}" defer></script>${hasViewer ? `
  <script type="module" src="work-viewer.js"></script>` : ''}
</body>
</html>
`;
}

const projectData = readProjectData();
for (const key of order) {
  const page = pages[key];
  const data = projectData[key];
  if (!page || !data) throw new Error(`No page or project data for "${key}"`);
  fs.writeFileSync(path.join(pub, 'work', `${key}.html`), render(key, page, data));
  console.log(`work/${key}.html`, page.sections.map(section => section.type).join(' + '));
}

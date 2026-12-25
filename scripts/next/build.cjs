// Writes the redesign preview: public/next/index.html and public/next/work/<key>.html.
//   node scripts/next/build.cjs
// The words and media are the live site's own: projectData in public/works-data.js and the page list in
// scripts/work-pages/pages.cjs. This file only decides how the preview lays them out.
// The preview's style and behaviour are hand-written in public/next/next.css and public/next/next.js.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const pub = path.join(root, 'public');
const out = path.join(pub, 'next');
const { order, pages } = require('../work-pages/pages.cjs');
const V = '1';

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
const data = readProjectData();

// The contact address and Instagram link are read from the live home page, so they are written in one place.
const home = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const MAIL = (home.match(/href="mailto:([^"]+)"/) || [])[1];
const INSTAGRAM = (home.match(/href="(https:\/\/www\.instagram\.com\/[^"]+)"/) || [])[1];
if (!MAIL || !INSTAGRAM) throw new Error('Contact links not found in public/index.html');

const bare = file => file.replace(/\?.*$/, '');
function check(file) {
  if (!fs.existsSync(path.join(pub, bare(file)))) throw new Error('Missing file: ' + file);
  return file;
}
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
const ar = file => { const [w, h] = imageSize(file); return (w / h).toFixed(4); };

const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = text => esc(text).replace(/"/g, '&quot;');
const two = number => String(number).padStart(2, '0');

const TOOL_NAMES = {
  MAYA: 'Maya', ZBRUSH: 'ZBrush', 'SUBSTANCE PAINTER': 'Substance Painter', PHOTOSHOP: 'Photoshop', 'V-RAY': 'V-Ray',
  'UNREAL ENGINE 5': 'Unreal Engine 5', 'UNREAL ENGINE': 'Unreal Engine', BLENDER: 'Blender', TOUCHDESIGNER: 'TouchDesigner',
  'ADOBE FIREFLY': 'Adobe Firefly', 'NOMAD SCULPT': 'Nomad Sculpt', IPAD: 'iPad', '3D SCULPTURE': '3D sculpture'
};
const toolName = tool => TOOL_NAMES[tool] || tool.charAt(0) + tool.slice(1).toLowerCase();
const toolsOf = key => pages[key].tools || data[key].tools.filter(tool => !tool.startsWith('CREDIT:')).map(toolName);
const specOf = (key, name) => (data[key].specs || []).find(([label]) => label === name)?.[1];
const altOf = (key, file) => (data[key].stills || []).find(still => bare(still.src) === bare(file))?.alt || pages[key].name;
const labelOf = (key, file) => (data[key].stills || []).find(still => bare(still.src) === bare(file))?.label;

// ---- What the preview adds: which works have a wireframe shot from the same camera as their render ----
// final and wire must be the same size ratio, pixel for pixel the same framing. The cursor lens and the W key read these.
const PASS = {
  station: { final: 'media/works/shinjuku-final.jpg', wire: 'media/works/shinjuku-wire.jpg' },
  foodtruck: { final: 'media/process/foodtruck/build-final.jpg', wire: 'media/process/foodtruck/build-wire.jpg' },
  lantern: { final: 'media/works/lantern-desert.jpg', wire: 'media/works/lantern-wire-scene.jpg' },
  'game-controller': { final: 'media/works/game-controller.jpg', wire: 'media/works/game-controller-wire.jpg' },
  keychain: { final: 'media/works/keychain-alt.jpg', wire: 'media/works/keychain-wire.jpg' }
};
for (const [key, pass] of Object.entries(PASS)) {
  if (Math.abs(ar(check(pass.final)) - ar(check(pass.wire))) > 0.01) throw new Error(`${key}: the wire and the render are framed differently`);
}

// The home page's shot list. The first work is the opening picture; the rest follow in rows.
// shape: wide (picture left or right of its slate), band (full width), pair (two side by side).
const HERO = 'station';
const ROWS = [
  { shape: 'wide', side: 'left', keys: ['foodtruck'] },
  { shape: 'wide', side: 'right', keys: ['lantern'] },
  { shape: 'pair', keys: ['game-controller', 'keychain'] },
  { shape: 'band', keys: ['classroom'] },
  { shape: 'pair', keys: ['jonglu', 'nyarlathotep'] },
  { shape: 'band', keys: ['ritual'], heading: 'Moving Image' },
  { shape: 'pair', keys: ['revenant', 'heavener'] }
];
const listed = [HERO, ...ROWS.flatMap(row => row.keys)];
for (const key of order) if (!listed.includes(key)) throw new Error(`${key} is in pages.cjs but not on the preview's home page`);
const numberOf = key => two(listed.indexOf(key) + 1);

// ---- Shared parts ----
function head({ title, description, depth, image, three }) {
  const up = '../'.repeat(depth);
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
  <title>${esc(title)}</title>
  <meta name="description" content="${attr(description)}">
  <meta name="theme-color" content="#0b0b0c">
  <link rel="icon" href="${up}../mark.svg" type="image/svg+xml">
  <link rel="preload" href="${up}fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${up}fonts/pretendard.css">
  <link rel="stylesheet" href="${up}next.css?v=${V}">${image ? `\n  <link rel="preload" as="image" href="${attr(image)}">` : ''}
  <script>(function(d){d.classList.add('js');try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('pass')!=='wire'){d.classList.add('boot');setTimeout(function(){if(!window.__booted)d.classList.remove('boot')},4000)}}catch(e){}})(document.documentElement)</script>${three ? `\n  <script type="importmap">{"imports":{"three":"${up}../vendor/three.module.js"}}</script>` : ''}
</head>`;
}

function topbar(depth, current) {
  const up = '../'.repeat(depth);
  const link = (href, label, name) => `<a href="${href}"${current === name ? ' aria-current="page"' : ''}>${label}</a>`;
  return `  <a class="skip" href="#main">본문으로 건너뛰기</a>
  <header class="top">
    <a class="top__name" href="${up}index.html"><span>So Yeon Kim</span><small>3D Environment &amp; Prop · Moving Image</small></a>
    <nav class="top__nav" aria-label="주요 메뉴">
      ${link(`${up}index.html#work`, 'Work', 'work')}
      ${link(`${up}index.html#about`, 'About', 'about')}
      <a href="${up}../cv.html">CV</a>
      ${link(`${up}index.html#contact`, 'Contact', 'contact')}
    </nav>
  </header>`;
}

// The bar at the bottom: the pass switch, a hint, and where you are.
function hud({ hasPass, right }) {
  return `  <aside class="bar" aria-label="표시 방식">
    <div class="bar__pass"${hasPass ? '' : ' hidden'}>
      <span class="bar__label">Pass</span>
      <div class="seg" role="group" aria-label="렌더와 와이어프레임 전환">
        <button type="button" data-pass="final" aria-pressed="true">Final</button>
        <button type="button" data-pass="wire" aria-pressed="false">Wire</button>
      </div>
      <span class="bar__hint"><kbd>W</kbd> 전체 전환 · 커서를 올리면 그 자리만</span>
    </div>
    <div class="bar__right">${right}</div>
  </aside>`;
}

const foot = depth => `  <script type="module" src="${'../'.repeat(depth)}next.js?v=${V}"></script>
</body>
</html>
`;

// A picture that can show its wireframe under the cursor. Without a wire pass it is a plain picture.
function picture({ key, file, depth, eager, position, sizes }) {
  const up = '../'.repeat(depth + 1);
  const pass = PASS[key] && (bare(file) === PASS[key].final || file === 'media/works/shinjuku-final-4k.jpg') ? PASS[key] : null;
  const style = position ? ` style="object-position:${position}"` : '';
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  return {
    pass: Boolean(pass),
    html: `<div class="px__stack">
          <img class="px__final" src="${up}${check(file)}" alt="${attr(altOf(key, file))}"${style}${load}${sizes ? ` sizes="${sizes}"` : ''}>${pass ? `
          <img class="px__wire" src="${up}${pass.wire}" alt="" aria-hidden="true"${style}${eager ? '' : ' loading="lazy" decoding="async"'}>
          <span class="px__ring" aria-hidden="true"><i>Wire</i></span>` : ''}
        </div>`
  };
}

// ---- The home page ----
function slate(key, { large } = {}) {
  const page = pages[key];
  const facts = [specOf(key, 'ROLE'), specOf(key, 'POLY COUNT'), specOf(key, 'YEAR'), specOf(key, 'RUNTIME')].filter(Boolean);
  return `<div class="slate${large ? ' slate--large' : ''}">
          <p class="slate__no"><span>${numberOf(key)}</span><span>${esc(page.group)}</span></p>
          <h3 class="slate__title">${esc(page.name)}</h3>
          <p class="slate__sub">${esc(page.sub)}</p>
          <p class="slate__facts">${[...facts, toolsOf(key).slice(0, 4).join(' · ')].map(esc).join('<br>')}</p>
          <span class="slate__go" aria-hidden="true">프로젝트 보기 <b>→</b></span>
        </div>`;
}

function shot(key, shape) {
  const page = pages[key];
  const film = page.group === 'Moving Image';
  let media;
  let pass = false;
  let ratio;
  if (film) {
    const poster = check(page.hero.poster);
    ratio = page.hero.ratio ? (page.hero.ratio[0] / page.hero.ratio[1]).toFixed(4) : '1.7778';
    media = `<div class="px__stack">
          <video class="px__final" muted loop playsinline preload="none" poster="../${poster}" data-src="../${check(page.hero.video)}" aria-label="${attr(page.name)} 미리보기"></video>
        </div>`;
  } else {
    const file = PASS[key] ? PASS[key].final : page.thumb;
    const made = picture({ key, file, depth: 0 });
    media = made.html;
    pass = made.pass;
    ratio = ar(file);
  }
  const tris = specOf(key, 'POLY COUNT');
  return `      <a class="shot shot--${shape}${pass ? ' px' : ''}" href="work/${key}.html" data-key="${key}" style="--ar:${ratio}"${pass ? ' data-px' : ''}>
        <div class="shot__frame" style="view-transition-name:vt-${key}">
        ${media}
          <span class="tick tick--tl"></span><span class="tick tick--tr"></span><span class="tick tick--bl"></span><span class="tick tick--br"></span>
          <span class="read read--tl">${pass ? '<b data-pass-label>Final</b>' : film ? 'Loop' : 'Final'}</span>
          ${tris ? `<span class="read read--tr">${esc(tris)}</span>` : film && specOf(key, 'RUNTIME') ? `<span class="read read--tr">${esc(specOf(key, 'RUNTIME'))}</span>` : ''}
        </div>
        ${slate(key)}
      </a>`;
}

function homePage() {
  const page = pages[HERO];
  const hero = picture({ key: HERO, file: PASS[HERO].final, depth: 0, eager: true });
  const rows = ROWS.map(row => `${row.heading ? `    <div class="rowhead" id="moving-image"><h2>${esc(row.heading)}</h2><p>오디오비주얼 · 실시간 영상</p></div>\n` : ''}    <div class="row row--${row.shape}${row.side ? ' row--' + row.side : ''}">
${row.keys.map(key => shot(key, row.shape)).join('\n')}
    </div>`).join('\n');

  return `${head({ title: 'So Yeon Kim — 3D Environment & Prop · Moving Image', description: 'So Yeon Kim의 3D 환경·프롭과 영상 작업. 커서를 올리면 렌더 아래의 와이어프레임이 보입니다.', depth: 0, image: '../' + PASS[HERO].final })}
<body data-page="home">
${topbar(0)}
  <main id="main">
    <a class="hero px" href="work/${HERO}.html" data-px data-bucket data-key="${HERO}">
      <div class="hero__frame" style="view-transition-name:vt-${HERO}">
        ${hero.html}
      </div>
      <div class="hero__shade" aria-hidden="true"></div>
      <span class="tick tick--tl"></span><span class="tick tick--tr"></span><span class="tick tick--bl"></span><span class="tick tick--br"></span>
      <p class="read read--tl hero__read"><b data-pass-label>Final</b><span>${esc(specOf(HERO, 'POLY COUNT'))}</span><span>${toolsOf(HERO).map(esc).join(' · ')}</span></p>
      <div class="hero__copy">
        <h1 class="hero__title"><span>Worlds with</span> <span><em>a pulse.</em></span></h1>
        <p class="hero__sub">공간을 만들고, 그 안의 빛과 움직임까지 설계합니다.<br>렌더 위에 커서를 올리면 그 아래의 구조가 보입니다.</p>
      </div>
      <div class="hero__slate">
        <p class="slate__no"><span>${numberOf(HERO)}</span><span>${esc(page.group)}</span></p>
        <p class="hero__work">${esc(page.name)}</p>
        <p class="slate__sub">${esc(page.sub)}</p>
        <span class="slate__go" aria-hidden="true">프로젝트 보기 <b>→</b></span>
      </div>
    </a>

    <section class="work" id="work" aria-labelledby="work-title">
      <div class="rowhead"><h2 id="work-title">Worlds &amp; Objects</h2><p>3D 환경 · 프롭 · 조형</p></div>
${rows}
    </section>

    <section class="about" id="about" aria-labelledby="about-title">
      <p class="eyebrow">About</p>
      <h2 class="about__title" id="about-title">상상한 세계가<br>감각되는 순간을 만듭니다.</h2>
      <div class="about__body">
        <p>회화에서 출발한 시각적 감각과 심리학에 대한 관심을 바탕으로, 이미지와 공간이 사람에게 남기는 경험을 탐구합니다.</p>
        <p>그 경험을 만들기 위해 3D로 공간과 캐릭터를 구축하고, 빛과 움직임, 사운드로 세계마다 고유한 분위기와 리듬을 입힙니다. 게임 시네마틱과 실시간 비주얼, 인터랙티브 미디어, AI 기반 영상까지 매체를 바꿔가며 같은 탐구를 이어갑니다.</p>
        <p class="about__links"><a class="link" href="../cv.html">CV 보기 <b>→</b></a></p>
      </div>
      <dl class="about__tools">
        <div><dt>Tools</dt><dd>Maya · ZBrush · Blender · Substance Painter · Unreal Engine 5 · V-Ray · Photoshop · Premiere Pro</dd></div>
        <div><dt>AI</dt><dd>Higgsfield · Midjourney · Adobe Firefly · ChatGPT · Claude</dd></div>
        <div><dt>Learning</dt><dd>TouchDesigner · After Effects · ComfyUI</dd></div>
      </dl>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-title">
      <p class="eyebrow">Open to full-time roles</p>
      <h2 class="contact__title" id="contact-title">함께 만들어 <em>볼까요?</em></h2>
      <p class="contact__mail"><a href="mailto:${attr(MAIL)}">${esc(MAIL)} <b>↗</b></a></p>
      <p class="contact__links"><a class="link" href="${attr(INSTAGRAM)}" target="_blank" rel="noopener">Instagram <b>↗</b></a><a class="link" href="../cv.html">CV <b>→</b></a></p>
      <p class="contact__foot"><span>So Yeon Kim</span><span>장면을 만들고, 그 빛을 움직여 봅니다.</span><span>© 2026</span></p>
    </section>
  </main>
${hud({ hasPass: true, right: `<span class="bar__count"><b data-count>${numberOf(HERO)}</b> / ${two(listed.length)}</span><span class="bar__name" data-count-name>${esc(page.name)}</span>` })}
${foot(0)}`;
}

// ---- A work page ----
const sectionHead = (number, eyebrow, heading, note) => `      <div class="sec__head">
        <p class="eyebrow"><span>${two(number)}</span>${esc(eyebrow)}</p>
        <h2>${esc(heading)}</h2>${note ? `\n        <p class="sec__note">${esc(note)}</p>` : ''}
      </div>`;

function build(section, number, key) {
  const frames = section.frames.map(frame => ({ ...frame, src: check(frame.src) }));
  const last = frames[frames.length - 1];
  const lefts = frames.slice(0, -1);
  const notes = Array.isArray(section.notes) ? section.notes : [];
  return `    <section class="sec passes" id="passes">
${sectionHead(number, 'Build', section.heading)}
      <div class="cmp${ar(last.src) < 1.2 ? ' cmp--tall' : ''}" data-cmp style="--ar:${ar(last.src)}">
        <div class="cmp__stage">
          <img class="cmp__base" src="../../${last.src}" alt="${attr(last.alt || altOf(key, last.src))}" loading="lazy" decoding="async">
          <div class="cmp__over">
${lefts.map((frame, index) => `            <img src="../../${frame.src}" alt="${attr(frame.alt || `${pages[key].name} ${frame.label}`)}" data-frame="${index}"${index ? ' hidden' : ''} loading="lazy" decoding="async">`).join('\n')}
          </div>
          <span class="cmp__tag cmp__tag--l" data-cmp-left>${esc(lefts[0].label)}</span>
          <span class="cmp__tag cmp__tag--r">${esc(last.label)}</span>${notes.length ? `
          <ol class="cmp__pins" aria-hidden="true">
${notes.map((note, index) => `            <li style="left:${note.x}%;top:${note.y}%">${String.fromCharCode(65 + index)}</li>`).join('\n')}
          </ol>` : ''}
          <button class="cmp__handle" type="button" role="slider" aria-label="${attr(lefts[0].label)}과 ${attr(last.label)} 사이의 경계" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span></span></button>
        </div>
        <div class="cmp__side">
          <ol class="cmp__steps">
${frames.map((frame, index) => `            <li${index === 0 ? ' class="is-on"' : ''}${index < lefts.length ? ` data-step="${index}"` : ' class="is-last"'}>
              ${index < lefts.length && lefts.length > 1 ? `<button type="button" data-cmp-pick="${index}" aria-pressed="${index === 0}">${esc(frame.label)}</button>` : `<strong>${esc(frame.label)}</strong>`}
              <p>${esc(frame.note)}</p>
            </li>`).join('\n')}
          </ol>${notes.length ? `
          <ul class="cmp__notes">
${notes.map((note, index) => `            <li><b>${String.fromCharCode(65 + index)}</b><span><strong>${esc(note.title)}</strong>${esc(note.text)}</span></li>`).join('\n')}
          </ul>` : ''}
          <p class="cmp__help">경계를 끌어서 비교합니다.</p>
        </div>
      </div>
    </section>`;
}

function captionOf(item, key) {
  if (Array.isArray(item.caption)) return item.caption.join(' · ');
  if (item.caption) return item.caption;
  const label = item.image && labelOf(key, item.image);
  return label ? label.charAt(0) + label.slice(1).toLowerCase() : '';
}

function stills(section, number, key) {
  const items = section.items.map(item => {
    const caption = captionOf(item, key);
    if (item.video) {
      const ratio = item.ratio ? (item.ratio[0] / item.ratio[1]).toFixed(4) : '1.7778';
      return `        <figure class="still still--video" style="--ar:${ratio}">
          <video muted loop playsinline preload="none" poster="../../${check(item.poster)}" data-src="../../${check(item.video)}" aria-label="${attr(item.label || caption)}"></video>
          ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
        </figure>`;
    }
    return `        <figure class="still" style="--ar:${ar(check(item.image))}">
          <button type="button" data-full="../../${item.image}" data-caption="${attr(caption)}" aria-label="${attr(caption || pages[key].name)} 전체 화면으로 보기">
            <img src="../../${item.image}" alt="${attr(altOf(key, item.image))}" loading="lazy" decoding="async">
          </button>
          ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
        </figure>`;
  });
  return `    <section class="sec">
${sectionHead(number, section.eyebrow, section.heading)}
      <div class="stills stills--${section.layout} stills--n${Math.min(items.length, 5)}">
${items.join('\n')}
      </div>
    </section>`;
}

function film(section, number, key) {
  const page = pages[key];
  const figures = section.videos.map(video => {
    const poster = video.poster || page.thumb;
    const caption = Array.isArray(video.caption) ? video.caption.join(' · ') : '';
    return `        <figure class="film" style="--ar:${(video.ratio[0] / video.ratio[1]).toFixed(4)}">
          <video controls playsinline preload="metadata" poster="../../${check(poster)}"${video.loop ? ' loop' : ''} aria-label="${attr(video.label || page.name)}"><source src="../../${check(video.src)}" type="video/mp4"></video>
          ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
        </figure>`;
  });
  return `    <section class="sec">
${sectionHead(number, section.eyebrow, section.heading, section.note)}
      <div class="films films--n${figures.length}">
${figures.join('\n')}
      </div>
    </section>`;
}

// The 3D viewer is the live site's own (project-viewer.js through work/work-viewer.js), so this keeps its markup.
function viewer(section, number, key) {
  const view = data[key].viewport;
  if (!view) throw new Error(`${key} has no 3D model`);
  check(view.src.replace(/\.glb$/, '.kmd'));
  const options = { ...view, src: '../../' + view.src, poster: '../../' + check(view.poster), title: data[key].title };
  return `    <section class="sec wk-viewer" data-viewer='${attr(JSON.stringify(options)).replace(/&quot;/g, '"').replace(/'/g, '&#39;')}'>
${sectionHead(number, 'Model', 'In the round', section.note)}
      <div class="project-viewport">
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

function spec(section, number, key) {
  const rows = (data[key].specs || []).map(([name, value]) => [name, esc(value)]);
  rows.push(['Tools', esc(toolsOf(key).join(' · '))]);
  const credit = data[key].tools.find(tool => tool.startsWith('CREDIT:'));
  if (credit) rows.push(['Credit', esc(credit.slice(7).trim().toLowerCase())]);
  for (const [name, value] of section.extra || []) rows.push([name, esc(value)]);
  if (section.highlights !== false && data[key].highlights) rows.push(['Notes', data[key].highlights.map(esc).join('<br>')]);
  if (data[key].source) rows.push(['Source', `<a class="link" href="${attr(data[key].source)}" target="_blank" rel="noopener">Instagram <b>↗</b></a>`]);
  return `    <section class="sec">
${sectionHead(number, 'Spec', 'Sheet')}
      <dl class="sheet">
${rows.map(([name, value]) => `        <div><dt>${esc(name)}</dt><dd>${value}</dd></div>`).join('\n')}
      </dl>
    </section>`;
}

const SECTIONS = { build, stills, film, viewer, spec };

function workPage(key) {
  const page = pages[key];
  const info = data[key];
  const next = order[(order.indexOf(key) + 1) % order.length];
  const kind = page.hero.kind;
  let media;
  let pass = false;
  let ratio = '';
  if (page.hero.video) {
    media = `<div class="px__stack">
          <video class="px__final" muted loop playsinline autoplay preload="auto" poster="../../${check(page.hero.poster)}" aria-label="${attr(page.name)}"><source src="../../${check(page.hero.video)}" type="video/mp4"></video>
        </div>`;
    if (page.hero.ratio) ratio = (page.hero.ratio[0] / page.hero.ratio[1]).toFixed(4);
  } else {
    const made = picture({ key, file: page.hero.image, depth: 1, eager: true, position: page.hero.position });
    media = made.html;
    pass = made.pass;
    ratio = ar(page.hero.image);
  }
  const contained = kind === 'band' || kind === 'figure';
  const facts = (info.specs || []).slice(0, 4);
  const copy = page.breakAfter && info.copy.includes(page.breakAfter)
    ? [info.copy.slice(0, info.copy.indexOf(page.breakAfter) + page.breakAfter.length), info.copy.slice(info.copy.indexOf(page.breakAfter) + page.breakAfter.length).trim()].filter(Boolean)
    : [info.copy];
  const finals = (page.finals || []).map(item => typeof item === 'string' ? { image: item } : item);
  const hasBuild = page.sections.some(section => section.type === 'build');
  const hasViewer = page.sections.some(section => section.type === 'viewer');
  const title = (page.title || [page.name]).map(line => `<span>${esc(line)}</span>`).join(' ');
  let number = 1;
  const sections = page.sections.map(section => SECTIONS[section.type](section, ++number, key)).join('\n\n');

  return `${head({ title: `${page.name} — So Yeon Kim`, description: page.sub, depth: 1, three: hasViewer })}
<body data-page="work" data-key="${key}">
${topbar(1, 'work')}
  <main id="main">
    <header class="whero whero--${contained ? 'contained' : 'cover'} whero--${kind}${pass ? ' px' : ''}"${pass ? ' data-px data-bucket' : ''}${ratio ? ` style="--ar:${ratio}"` : ''}>
      <div class="whero__frame" style="view-transition-name:vt-${key}">
        ${media}
        <span class="tick tick--tl"></span><span class="tick tick--tr"></span><span class="tick tick--bl"></span><span class="tick tick--br"></span>
      </div>
      <div class="whero__shade" aria-hidden="true"></div>
      <div class="whero__copy">
        <p class="eyebrow"><span>${numberOf(key)}</span>${esc(page.group)}${pass ? ' <b class="whero__pass" data-pass-label>Final</b>' : ''}</p>
        <h1 class="whero__title">${title}</h1>
        <p class="whero__sub">${esc(page.sub)}</p>
      </div>
      <dl class="whero__facts">
${facts.map(([name, value]) => `        <div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('\n')}
      </dl>
    </header>

    <section class="sec brief">
      <div class="sec__head">
        <p class="eyebrow"><span>01</span>Brief</p>${finals.length ? `
        <div class="brief__finals">
${finals.map(item => {
    const label = item.label || captionOf({ image: item.image }, key) || 'Final render';
    return `          <button type="button" data-full="../../${check(item.full || item.image)}" data-caption="${attr(label)}" aria-label="${attr(label)} 전체 화면으로 보기"><img src="../../${check(item.image)}" alt="${attr(altOf(key, item.image))}" loading="lazy" decoding="async"><span>${esc(label)}</span></button>`;
  }).join('\n')}
        </div>` : ''}
      </div>
      <div class="brief__body">
${copy.map(text => `        <p>${esc(text)}</p>`).join('\n')}${page.notice ? `\n        <p class="brief__notice">${esc(page.notice)}</p>` : ''}
        <ul class="chips">${toolsOf(key).map(tool => `<li>${esc(tool)}</li>`).join('')}</ul>
      </div>
    </section>

${sections}

    <a class="next" href="${next}.html">
      <p class="eyebrow"><span>${numberOf(next)}</span>Next</p>
      <p class="next__title">${esc(pages[next].name)} <b>→</b></p>
      <img src="../../${check(pages[next].thumb)}" alt="" loading="lazy" decoding="async" style="view-transition-name:vt-${next}">
    </a>
  </main>
  <dialog class="full" aria-label="전체 화면 보기">
    <img alt="">
    <p class="full__caption"></p>
    <button type="button" class="full__close" aria-label="닫기">Close <kbd>Esc</kbd></button>
    <button type="button" class="full__prev" aria-label="이전">←</button>
    <button type="button" class="full__next" aria-label="다음">→</button>
  </dialog>
${hud({ hasPass: pass || hasBuild, right: `<a class="bar__back" href="../index.html#work">← All work</a><span class="bar__count"><b>${numberOf(key)}</b> / ${two(listed.length)}</span>` })}${hasViewer ? `
  <script type="module" src="../../work/work-viewer.js"></script>` : ''}
${foot(1)}`;
}

// ---- Writing ----
fs.mkdirSync(path.join(out, 'work'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), homePage());
for (const key of order) fs.writeFileSync(path.join(out, 'work', key + '.html'), workPage(key));
console.log(`next/index.html and ${order.length} work pages written`);

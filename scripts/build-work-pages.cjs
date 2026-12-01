// Writes public/work/<key>.html for every work in public/works-data.js, except the ones marked
// custom (Food Truck, whose page is hand-written). Change a work's text or pictures in works-data.js,
// then run `npm run build` (it calls this first) instead of editing the generated pages.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const publicRoot = path.join(root, 'public');
const workRoot = path.join(publicRoot, 'work');
const SITE = 'https://sfinert.github.io/kakee-portfolio/';

// works-data.js is a browser module; read it as plain JavaScript without the export keyword.
function loadWorks() {
  const source = fs.readFileSync(path.join(publicRoot, 'works-data.js'), 'utf8').replace(/^export\s+/m, '');
  return new Function(source + '\nreturn projectData;')();
}

// The order of the cards on the Work page decides "Next".
function workOrder(works) {
  const html = fs.readFileSync(path.join(publicRoot, 'works.html'), 'utf8');
  const keys = [...html.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]).filter(key => works[key]);
  return [...new Set(keys)];
}

// Width and height of a JPEG or PNG, so the page keeps its layout while pictures load.
function imageSize(file) {
  const bytes = fs.readFileSync(path.join(publicRoot, file.replace(/\?.*$/, '')));
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  for (let at = 2; at < bytes.length;) {
    if (bytes[at] !== 0xff) { at++; continue; }
    const marker = bytes[at + 1];
    const length = bytes.readUInt16BE(at + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
    }
    at += 2 + length;
  }
  throw new Error('Could not read the size of ' + file);
}

const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const up = file => '../' + file;
// Tool and label names are stored in capitals; the page shows them in their usual spelling.
const spelling = { Zbrush: 'ZBrush', Touchdesigner: 'TouchDesigner', Ipad: 'iPad', Td: 'TD', Ai: 'AI', Udim: 'UDIM', Pbr: 'PBR', Vhs: 'VHS', Id: 'ID', '3d': '3D' };
const caps = text => text.toLowerCase().replace(/(^|[\s/·(-])([a-z0-9])/g, (all, lead, letter) => lead + letter.toUpperCase())
  .replace(/\b[A-Z0-9][a-z0-9]*\b/g, word => spelling[word] || word);
const label = text => text.charAt(0) + text.slice(1).toLowerCase();

// The first sentence becomes the large lead line; the rest stays as body text. A sentence ends
// with a Korean ending (…다. …요.), so initials such as "H. P. Lovecraft" do not cut it.
function splitCopy(copy) {
  const match = copy.match(/^(.+?[다요][.!?])\s+(.+)$/s);
  return match ? [match[1], match[2]] : [copy, ''];
}

function shelfOf(key) {
  const html = fs.readFileSync(path.join(publicRoot, 'works.html'), 'utf8');
  const categories = html.match(new RegExp(`data-categories="([^"]+)"[^>]*data-project="${key}"`))?.[1] || '';
  return categories.split(/\s+/).some(name => name === 'touchdesigner' || name === 'ai') ? 'Audiovisual' : 'Worlds &amp; Objects';
}

function hero(key, work) {
  const { layout = 'cover', image, video } = work.hero;
  const [width, height] = imageSize(image);
  const media = video
    ? `<video class="wk-hero__media" src="${up(video)}" poster="${up(image)}" width="${width}" height="${height}" muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>`
    : `<img class="wk-hero__media" src="${up(image)}" width="${width}" height="${height}" alt="${esc(heroAlt(work))}" fetchpriority="high" decoding="async">`;
  const facts = (work.specs || []).slice(0, 4).map(([name, value]) => `        <div><dt>${esc(label(name))}</dt><dd>${esc(value)}</dd></div>`).join('\n');
  const title = work.name.map(line => `<span class="wk-line"><span>${esc(line)}</span></span>`).join('');
  return `    <section class="wk-hero wk-hero--${layout}" aria-labelledby="wk-title">
      ${layout === 'cover' ? media + '\n      <div class="wk-hero__shade" aria-hidden="true"></div>' : `<figure class="wk-hero__frame">${media}</figure>`}
      <div class="wk-hero__text">
        <p class="wk-eyebrow"><span>${shelfOf(key)}</span> · ${esc(caps(work.eyebrow.split(' / ').slice(1).join(' / ') || work.eyebrow))}</p>
        <h1 class="wk-title${work.name.some(line => line.length > 11) ? ' wk-title--long' : ''}" id="wk-title">${title}</h1>
      </div>
${facts ? `      <dl class="wk-facts">\n${facts}\n      </dl>\n` : ''}      <a class="wk-cue" href="#brief"><span>Scroll</span><i aria-hidden="true"></i></a>
    </section>`;
}

function heroAlt(work) {
  return work.stills?.find(still => still.src === work.hero.image)?.alt || work.name.join(' ') + ' 대표 이미지';
}

function brief(work, number) {
  const [lead, rest] = splitCopy(work.copy);
  const highlights = (work.highlights || []).map(item => `<li>${esc(item)}</li>`).join('');
  const tools = work.tools.filter(tool => !/^CREDIT/i.test(tool)).map(tool => `<li>${esc(caps(tool))}</li>`).join('');
  return `    <section class="wk-brief" id="brief" aria-label="작업 소개">
      <p class="wk-eyebrow"><span>${number}</span> · Brief</p>
      <p class="wk-lead" data-reveal>${esc(lead)}</p>
      <div class="wk-brief__body" data-reveal>
${rest ? `        <p>${esc(rest)}</p>\n` : ''}${highlights ? `        <ul class="wk-points" aria-label="작업 포인트">${highlights}</ul>\n` : ''}        <ul class="wk-tools" aria-label="사용 툴">${tools}</ul>
      </div>
    </section>`;
}

function viewer(work, number) {
  const { src, poster, matcap } = work.viewport;
  return `    <section class="wk-viewer" aria-labelledby="viewer-title">
      <header class="wk-head">
        <p class="wk-eyebrow"><span>${number}</span> · Interactive 3D</p>
        <h2 id="viewer-title">Turn it around</h2>
        <p class="wk-head__note">드래그해서 돌려보고, 휠이나 두 손가락으로 확대해 보세요.</p>
      </header>
      <div class="project-viewport" id="projectViewport" data-viewer data-src="${up(src)}" data-poster="${up(poster)}" data-title="${esc(work.name.join(' '))}"${matcap ? ` data-matcap="${matcap}"` : ''}>
        <p class="viewport-heading">INTERACTIVE 3D <span>Texture · Clay · Wire</span></p>
        <div class="viewport-stage" id="viewportStage"><img id="viewportPoster" alt="" hidden></div>
        <div class="viewport-controls">
          <span>드래그해서 회전 · 휠이나 두 손가락으로 확대</span>
          <div class="viewport-modes" role="group" aria-label="3D 표시 방식">
            <button type="button" data-viewport-mode="matcap" aria-pressed="false" disabled hidden>Matcap</button>
            <button type="button" data-viewport-mode="texture" aria-pressed="false" disabled hidden>Texture</button>
            <button type="button" data-viewport-mode="clay" aria-pressed="true" disabled>Clay</button>
            <button type="button" data-viewport-mode="wire" aria-pressed="false" disabled>Wire</button>
          </div>
          <button type="button" id="viewportReset" disabled>시점 초기화</button>
        </div>
        <p id="viewportStatus" role="status"></p>
      </div>
    </section>`;
}

function films(work, number) {
  const items = work.videos.map(video => {
    const [width, height] = imageSize(video.poster);
    const [name, time] = video.label.split(' · ');
    return `      <figure class="wk-film${height >= width ? ' wk-film--square' : ''}" data-reveal>
        <video src="${up(video.src)}" poster="${up(video.poster)}" width="${width}" height="${height}" controls playsinline preload="none" aria-label="${esc(caps(name))} 영상"></video>
        <figcaption><span>${esc(caps(name))}</span><span>${esc(time || '')}</span></figcaption>
      </figure>`;
  }).join('\n');
  return `    <section class="wk-films" aria-labelledby="film-title">
      <header class="wk-head">
        <p class="wk-eyebrow"><span>${number}</span> · Film</p>
        <h2 id="film-title">${work.videos.length > 1 ? 'Films' : 'Film'}</h2>
        <p class="wk-head__note">소리를 켜고 보세요.</p>
      </header>
${items}
    </section>`;
}

function gallery(work, number) {
  const stills = (work.stills || []).filter(still => still.src !== work.hero.image);
  if (!stills.length) return '';
  const items = stills.map(still => {
    const [width, height] = imageSize(still.src);
    const wide = width / height >= 1.5;
    return `        <figure class="${wide ? 'is-wide' : ''}" data-reveal>
          <a href="${up(still.src)}" target="_blank" rel="noopener"><img src="${up(still.src)}" width="${width}" height="${height}" alt="${esc(still.alt)}" loading="lazy" decoding="async"></a>
          <figcaption><span>${esc(caps(still.label))}</span><span>↗</span></figcaption>
        </figure>`;
  }).join('\n');
  return `    <section class="wk-gallery" aria-labelledby="gallery-title">
      <header class="wk-head">
        <p class="wk-eyebrow"><span>${number}</span> · Renders</p>
        <h2 id="gallery-title">${stills.length > 1 ? 'Stills' : 'Still'}</h2>
      </header>
      <div class="wk-gallery__grid">
${items}
      </div>
    </section>`;
}

function sheet(work, number) {
  const rows = (work.specs || []).map(([name, value]) => [label(name), esc(value)]);
  rows.push(['Tools', work.tools.filter(tool => !/^CREDIT/i.test(tool)).map(caps).map(esc).join(' · ')]);
  const credit = work.tools.find(tool => /^CREDIT/i.test(tool));
  if (credit) rows.push(['Credit', esc(credit.replace(/^CREDIT:\s*/i, '').toLowerCase())]);
  if (work.source) rows.push(['Source', `<a class="wk-link" href="${esc(work.source)}" target="_blank" rel="noopener"><span>Instagram</span><span aria-hidden="true">↗</span></a>`]);
  return `    <section class="wk-spec" aria-labelledby="spec-title">
      <header class="wk-head">
        <p class="wk-eyebrow"><span>${number}</span> · Spec</p>
        <h2 id="spec-title">Sheet</h2>
      </header>
      <dl class="wk-sheet" data-reveal>
${rows.map(([name, value]) => `        <div><dt>${esc(name)}</dt><dd>${value}</dd></div>`).join('\n')}
      </dl>
    </section>`;
}

function next(works, key, order) {
  const target = order[(order.indexOf(key) + 1) % order.length];
  const work = works[target];
  return `    <nav class="wk-next" aria-label="다른 작업">
      <a class="wk-next__all wk-link" href="../works.html"><span aria-hidden="true">←</span><span>All work</span></a>
      <a class="wk-next__go" href="${target}.html">
        <span class="wk-eyebrow">Next</span>
        <strong>${esc(work.name.join(' '))}</strong>
        <img src="${up(work.hero.image)}" alt="" loading="lazy" decoding="async">
      </a>
    </nav>`;
}

function page(works, key, order) {
  const work = works[key];
  const title = work.name.join(' ');
  const [lead] = splitCopy(work.copy);
  let count = 1;
  const n = () => String(count++).padStart(2, '0');
  const sections = [brief(work, n())];
  if (work.viewport) sections.push(viewer(work, n()));
  if (work.videos?.length) sections.push(films(work, n()));
  const shots = gallery(work, String(count).padStart(2, '0'));
  if (shots) { sections.push(shots); count++; }
  sections.push(sheet(work, n()));
  const [ogWidth, ogHeight] = imageSize(work.hero.image);
  const url = SITE + 'work/' + key + '.html';
  return `<!doctype html>
<!-- Written by scripts/build-work-pages.cjs from public/works-data.js. Edit those, not this file. -->
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="description" content="${esc(title)} — ${esc(lead)}">
  <meta name="theme-color" content="#050505">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Kakee">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)} — Kakee">
  <meta property="og:description" content="${esc(lead)}">
  <meta property="og:image" content="${SITE + work.hero.image}">
  <meta property="og:image:width" content="${ogWidth}">
  <meta property="og:image:height" content="${ogHeight}">
  <meta name="twitter:card" content="summary_large_image">
  <title>${esc(title)} — Kakee</title>
  <link rel="icon" href="../mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="work.css">
  <script>document.documentElement.classList.add('js');</script>
${work.viewport ? `  <script type="importmap">{"imports":{"three":"../vendor/three.module.js"}}</script>\n` : ''}</head>
<body class="work-page">
  <header class="site-header">
    <a class="brand" href="../index.html" aria-label="Kakee 홈">
      <svg class="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" stroke-width="1.35"/>
        <path d="M20 6.8 22.4 14.2 29.3 10.7 25.8 17.6 33.2 20 25.8 22.4 29.3 29.3 22.4 25.8 20 33.2 17.6 25.8 10.7 29.3 14.2 22.4 6.8 20 14.2 17.6 10.7 10.7 17.6 14.2Z" fill="currentColor"/>
      </svg>
      <span class="brand-copy"><strong>Kakee</strong><small>3D / MOTION / INTERACTIVE</small></span>
    </a>
    <nav class="top-nav" aria-label="주요 메뉴">
      <a href="../works.html" class="nav-work">Work</a>
      <a href="../index.html#about">About</a>
      <a class="contact-trigger" href="../index.html#contact">Let’s talk</a>
    </nav>
  </header>

  <main>
${hero(key, work)}

${sections.join('\n\n')}

${next(works, key, order)}
  </main>

  <footer class="site-footer">
    <a class="footer-brand" href="../index.html">Kakee<span> / 3D &amp; MOVING IMAGE ARTIST</span></a>
    <p>장면을 만들고, 그 빛을 움직여 봅니다.</p>
    <div class="footer-links"><a href="https://www.instagram.com/kakeekukeko/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="../index.html#contact">CONTACT ↗</a><span>© 2026</span></div>
  </footer>

  <script src="work.js" defer></script>
${work.viewport ? '  <script type="module" src="viewer.js"></script>\n' : ''}</body>
</html>
`;
}

const works = loadWorks();
const order = workOrder(works);
const written = [];
for (const key of order) {
  if (works[key].custom) continue;
  fs.writeFileSync(path.join(workRoot, key + '.html'), page(works, key, order));
  written.push(key);
}
console.log('Wrote work pages: ' + written.join(', '));

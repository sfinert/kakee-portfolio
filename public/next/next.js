// The redesign preview's behaviour. No library: the lens is a CSS mask this file steers, the rest is observers.
//   1. pass: Final / Wire for the whole page, and the lens that shows the other pass under the cursor
//   2. bucket: the opening picture renders in from its wireframe, tile by tile, the way a renderer does
//   3. compare: the draggable wire-to-render comparison on a work page
//   4. small things: reveal on scroll, clips that play in view, the counter, full screen for stills

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const ease = t => 1 - Math.pow(1 - t, 3);
const store = {
  get() { try { return sessionStorage.getItem('pass'); } catch { return null; } },
  set(value) { try { sessionStorage.setItem('pass', value); } catch { /* private mode */ } }
};

// ---- 1. Pass and lens ----
let mode = 'final';
const lenses = [];
let ticking = false;

class Lens {
  constructor(el) {
    this.el = el;
    this.wire = el.querySelector('.px__wire');
    this.label = el.querySelector('.px__ring i');
    this.x = this.tx = 0;
    this.y = this.ty = 0;
    this.r = 0;
    this.hover = false;
    this.placed = false;
    this.sweep = null; // { from, to, start, wire } while the whole picture changes pass
    el.addEventListener('pointerenter', event => this.enter(event));
    el.addEventListener('pointermove', event => this.move(event));
    el.addEventListener('pointerleave', () => { this.hover = false; el.classList.remove('is-lens'); run(); });
  }
  box() { return this.wire.getBoundingClientRect(); }
  point(event) {
    const box = this.box();
    this.tx = event.clientX - box.left;
    this.ty = event.clientY - box.top;
  }
  enter(event) {
    if (event.pointerType === 'touch') return;
    this.point(event);
    if (this.r < 1 && !this.sweep) { this.x = this.tx; this.y = this.ty; }
    this.placed = true;
    this.hover = true;
    this.el.classList.add('is-lens');
    run();
  }
  move(event) {
    if (event.pointerType === 'touch') return;
    if (!this.hover) return this.enter(event);
    this.point(event);
    run();
  }
  rest() {
    if (!this.hover) return 0;
    const box = this.box();
    return clamp(Math.min(box.width, box.height) * 0.24, 80, 210);
  }
  // Change the whole picture's pass by growing the lens until it covers the frame, then turning the mask inside out.
  switchTo(wire) {
    const box = this.box();
    const seen = box.bottom > -200 && box.top < innerHeight + 200 && box.width > 0;
    if (reduce || !seen) {
      this.sweep = null;
      this.el.classList.toggle('is-wire', wire);
      this.r = 0;
      this.write();
      return;
    }
    if (!this.placed || (!this.hover && this.r < 1)) {
      this.x = this.tx = box.width / 2;
      this.y = this.ty = box.height / 2;
      this.placed = true;
    }
    const far = Math.hypot(Math.max(this.x, box.width - this.x), Math.max(this.y, box.height - this.y)) + 4;
    this.sweep = { from: this.r, to: far, start: performance.now(), wire };
    run();
  }
  step(now) {
    this.x += (this.tx - this.x) * 0.2;
    this.y += (this.ty - this.y) * 0.2;
    if (this.sweep) {
      const t = clamp((now - this.sweep.start) / 720, 0, 1);
      this.r = this.sweep.from + (this.sweep.to - this.sweep.from) * ease(t);
      if (t === 1) {
        this.el.classList.toggle('is-wire', this.sweep.wire);
        this.sweep = null;
        this.r = 0;
      }
    } else {
      this.r += (this.rest() - this.r) * 0.14;
    }
    this.write();
    return Boolean(this.sweep) || this.hover || this.r > 0.5 || Math.abs(this.tx - this.x) > 0.5 || Math.abs(this.ty - this.y) > 0.5;
  }
  write() {
    const style = this.el.style;
    style.setProperty('--mx', this.x.toFixed(1) + 'px');
    style.setProperty('--my', this.y.toFixed(1) + 'px');
    style.setProperty('--r', (this.r < 0.5 ? 0 : this.r).toFixed(1) + 'px');
  }
}

function run() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(function frame(now) {
    let busy = false;
    for (const lens of lenses) busy = lens.step(now) || busy;
    if (busy) requestAnimationFrame(frame);
    else ticking = false;
  });
}

const compares = [];
function setMode(next, { instant = false } = {}) {
  if (next === mode && !instant) return;
  mode = next;
  store.set(mode);
  document.body.dataset.pass = mode;
  for (const button of document.querySelectorAll('[data-pass]')) button.setAttribute('aria-pressed', String(button.dataset.pass === mode));
  for (const label of document.querySelectorAll('[data-pass-label]')) label.textContent = mode === 'wire' ? 'Wire' : 'Final';
  for (const lens of lenses) {
    if (lens.label) lens.label.textContent = mode === 'wire' ? 'Final' : 'Wire';
    if (instant) { lens.el.classList.toggle('is-wire', mode === 'wire'); lens.r = 0; lens.write(); } else lens.switchTo(mode === 'wire');
  }
  if (!instant) for (const compare of compares) compare.glide(mode === 'wire' ? 100 : 0);
}

for (const el of document.querySelectorAll('[data-px]')) lenses.push(new Lens(el));
for (const button of document.querySelectorAll('[data-pass]')) button.addEventListener('click', () => setMode(button.dataset.pass));
addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.target.closest('input, textarea, [contenteditable]')) return;
  if (document.querySelector('dialog[open]') || document.fullscreenElement) return;
  if (event.key === 'w' || event.key === 'W' || event.key === 'ㅈ') setMode(mode === 'wire' ? 'final' : 'wire');
  else if (event.key === '1') setMode('final');
  else if (event.key === '2') setMode('wire');
});

// ---- 2. Bucket render ----
// The wire shot is drawn on a canvas over the render and cleared tile by tile from the centre outward,
// with corner brackets on the tiles about to finish.
function coverFit(image, width, height, position) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  const [px, py] = position.split(' ').map(part => parseFloat(part) / 100);
  return [(width - w) * (Number.isFinite(px) ? px : 0.5), (height - h) * (Number.isFinite(py) ? py : 0.5), w, h];
}

function spiral(cols, rows) {
  const cx = (cols - 1) / 2;
  const cy = (rows - 1) / 2;
  const cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const ring = Math.max(Math.abs(x - cx), Math.abs(y - cy) * (cols / rows));
    cells.push({ x, y, ring, angle: Math.atan2(y - cy, x - cx) });
  }
  return cells.sort((a, b) => Math.round(a.ring) - Math.round(b.ring) || a.angle - b.angle);
}

async function bucket(el) {
  const stack = el.querySelector('.px__stack');
  const wire = el.querySelector('.px__wire');
  const done = () => { root.classList.remove('boot'); window.__booted = true; };
  if (!wire || reduce || mode === 'wire') return done();
  const ready = await Promise.race([
    wire.decode().then(() => true, () => false),
    new Promise(resolve => setTimeout(() => resolve(false), 2600))
  ]);
  if (!ready) return done();

  const box = stack.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(box.width * dpr);
  canvas.height = Math.round(box.height * dpr);
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.drawImage(wire, ...coverFit(wire, box.width, box.height, getComputedStyle(wire).objectPosition));
  stack.append(canvas);
  done();

  const size = clamp(Math.round(box.width / 15), 56, 128);
  const cols = Math.ceil(box.width / size);
  const rows = Math.ceil(box.height / size);
  const cells = spiral(cols, rows);
  const batch = Math.max(3, Math.round(cells.length / 26));
  const mark = cell => {
    const x = cell.x * size + 3.5;
    const y = cell.y * size + 3.5;
    const s = size - 7;
    const k = Math.min(10, s / 4);
    ctx.beginPath();
    for (const [ax, ay, dx, dy] of [[x, y, 1, 1], [x + s, y, -1, 1], [x, y + s, 1, -1], [x + s, y + s, -1, -1]]) {
      ctx.moveTo(ax + dx * k, ay); ctx.lineTo(ax, ay); ctx.lineTo(ax, ay + dy * k);
    }
    ctx.stroke();
  };
  ctx.strokeStyle = '#ff9d3c';
  ctx.lineWidth = 1.5;
  let at = 0;
  for (const cell of cells.slice(0, batch)) mark(cell);
  await new Promise(resolve => setTimeout(resolve, 380));
  await new Promise(resolve => {
    const timer = setInterval(() => {
      for (const cell of cells.slice(at, at + batch)) ctx.clearRect(cell.x * size - 0.5, cell.y * size - 0.5, size + 1, size + 1);
      at += batch;
      for (const cell of cells.slice(at, at + batch)) mark(cell);
      if (at >= cells.length) { clearInterval(timer); resolve(); }
    }, 72);
  });
  canvas.remove();
}

// ---- 3. Compare ----
class Compare {
  constructor(el) {
    this.el = el;
    this.stage = el.querySelector('.cmp__stage');
    this.handle = el.querySelector('.cmp__handle');
    this.p = 50;
    this.timer = 0;
    this.stage.addEventListener('pointerdown', event => {
      if (event.button) return;
      this.stage.setPointerCapture(event.pointerId);
      this.drag = true;
      this.to(event);
    });
    this.stage.addEventListener('pointermove', event => { if (this.drag) this.to(event); });
    const end = () => { this.drag = false; };
    this.stage.addEventListener('pointerup', end);
    this.stage.addEventListener('pointercancel', end);
    this.handle.addEventListener('keydown', event => {
      const step = { ArrowLeft: -4, ArrowRight: 4, Home: -100, End: 100 }[event.key];
      if (!step) return;
      event.preventDefault();
      this.set(this.p + step);
    });
    for (const button of el.querySelectorAll('[data-cmp-pick]')) button.addEventListener('click', () => this.pick(Number(button.dataset.cmpPick)));
  }
  to(event) {
    const box = this.stage.getBoundingClientRect();
    cancelAnimationFrame(this.timer);
    this.set((event.clientX - box.left) / box.width * 100);
  }
  set(value) {
    this.p = clamp(value, 0, 100);
    this.el.style.setProperty('--p', this.p.toFixed(2) + '%');
    this.handle.setAttribute('aria-valuenow', String(Math.round(this.p)));
  }
  glide(target, duration = 900) {
    if (reduce) return this.set(target);
    const from = this.p;
    const start = performance.now();
    cancelAnimationFrame(this.timer);
    const frame = now => {
      const t = clamp((now - start) / duration, 0, 1);
      this.set(from + (target - from) * ease(t));
      if (t < 1) this.timer = requestAnimationFrame(frame);
    };
    this.timer = requestAnimationFrame(frame);
  }
  pick(index) {
    for (const image of this.el.querySelectorAll('.cmp__over img')) image.hidden = Number(image.dataset.frame) !== index;
    for (const item of this.el.querySelectorAll('[data-step]')) item.classList.toggle('is-on', Number(item.dataset.step) === index);
    for (const button of this.el.querySelectorAll('[data-cmp-pick]')) {
      const on = Number(button.dataset.cmpPick) === index;
      button.setAttribute('aria-pressed', String(on));
      if (on) this.el.querySelector('[data-cmp-left]').textContent = button.textContent;
    }
    if (this.p < 12) this.glide(50, 600);
  }
}
for (const el of document.querySelectorAll('[data-cmp]')) compares.push(new Compare(el));

// ---- 4. Small things ----
// Reveal on scroll. The marks are added here, so the page is whole without this file.
const reveal = '.shot__frame, .slate, .rowhead, .about > *, .contact > *, .sec__head, .sec > :not(.sec__head), .next';
if ('IntersectionObserver' in window && !reduce) {
  // A picture's frame opens with a clip, and a clipped element does not count as on screen, so its shot is watched for it.
  const marks = new Map();
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const el of marks.get(entry.target)) el.classList.add('is-in');
      seen.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -7% 0px' });
  for (const el of document.querySelectorAll(reveal)) {
    el.setAttribute('data-rv', '');
    if (el.classList.contains('slate')) el.style.setProperty('--d', '.12s');
    const watched = el.classList.contains('shot__frame') ? el.parentElement : el;
    marks.set(watched, [...(marks.get(watched) || []), el]);
    seen.observe(watched);
  }
}

// Clips load when they come near and play only while on screen.
if ('IntersectionObserver' in window) {
  const clips = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!target.src && target.dataset.src) target.src = target.dataset.src;
        if (!reduce) target.play().catch(() => {});
      } else if (!target.paused) {
        target.pause();
      }
    }
  }, { rootMargin: '10% 0px' });
  for (const video of document.querySelectorAll('video[data-src]')) clips.observe(video);

  // The counter in the bottom bar follows the work in the middle of the screen.
  const count = document.querySelector('[data-count]');
  const name = document.querySelector('[data-count-name]');
  if (count) {
    const keys = [...document.querySelectorAll('[data-key]')];
    const middle = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        count.textContent = String(keys.indexOf(entry.target) + 1).padStart(2, '0');
        name.textContent = entry.target.querySelector('.slate__title, .hero__work').textContent;
      }
    }, { rootMargin: '-49% 0px -49% 0px' });
    for (const el of keys) middle.observe(el);
  }

  // A comparison sweeps open the first time it is seen, so it reads as something to drag.
  const firstLook = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      firstLook.unobserve(entry.target);
      const compare = compares.find(item => item.el === entry.target);
      if (mode === 'wire') { compare.set(100); continue; }
      compare.set(100);
      compare.glide(50, 1400);
    }
  }, { threshold: 0.35 });
  for (const compare of compares) firstLook.observe(compare.el);
}

// Full screen for stills.
const full = document.querySelector('dialog.full');
if (full && full.showModal) {
  const image = full.querySelector('img');
  const caption = full.querySelector('.full__caption');
  const items = [...document.querySelectorAll('[data-full]')];
  let at = 0;
  const show = index => {
    at = (index + items.length) % items.length;
    image.src = items[at].dataset.full;
    image.alt = items[at].querySelector('img')?.alt || '';
    caption.textContent = [items[at].dataset.caption, `${at + 1} / ${items.length}`].filter(Boolean).join('  ·  ');
  };
  for (const [index, item] of items.entries()) item.addEventListener('click', () => { show(index); full.showModal(); });
  full.querySelector('.full__close').addEventListener('click', () => full.close());
  full.querySelector('.full__prev').addEventListener('click', () => show(at - 1));
  full.querySelector('.full__next').addEventListener('click', () => show(at + 1));
  full.addEventListener('click', event => { if (event.target === full || event.target === image) full.close(); });
  full.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(at - 1);
    if (event.key === 'ArrowRight') show(at + 1);
  });
  const many = items.length > 1;
  full.querySelector('.full__prev').hidden = !many;
  full.querySelector('.full__next').hidden = !many;
}

// ---- Start ----
// A pass chosen on another page carries over; the opening picture renders in only when starting from Final.
setMode(store.get() === 'wire' ? 'wire' : 'final', { instant: true });
const opening = document.querySelector('[data-bucket]');
if (opening) bucket(opening);
else { root.classList.remove('boot'); window.__booted = true; }

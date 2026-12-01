import { openProjectViewport, closeProjectViewport } from './project-viewer.js';
import { projectData } from './works-data.js';

// Works marked data-private stay off the page unless it is opened with ?private.
// This only hides them from the listing: the files are still in the public repository.
if (!new URLSearchParams(location.search).has('private')) {
  document.querySelectorAll('.work-card[data-private]').forEach(card => card.remove());
}

const projectDialog = document.querySelector('#projectDialog');
const contactDialog = document.querySelector('#contactDialog');
const projectEyebrow = document.querySelector('#projectEyebrow');
const projectTitle = document.querySelector('#projectTitle');
const projectCopy = document.querySelector('#projectCopy');
const projectTools = document.querySelector('#projectTools');
const projectSource = document.querySelector('#projectSource');
const projectSpecs = document.querySelector('#projectSpecs');
const projectHighlights = document.querySelector('#projectHighlights');
const projectMedia = document.querySelector('#projectMedia');
const projectFiles = document.querySelector('#projectFiles');
const projectViewport = document.querySelector('#projectViewport');

const projectNav = document.querySelector('#projectNav');
const projectShare = document.querySelector('#projectShare');

function clearProject() {
  closeProjectViewport();
  projectViewport.hidden = true;
  projectMedia.querySelectorAll('video').forEach(video => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
  projectMedia.replaceChildren();
}

// Each work has its own address (works.html?work=revenant) so it can be linked from the home
// page or shared. Opening from a card adds a history entry, so Back closes the sheet.
let currentProject = null;
let pushedEntry = false;
function projectUrl(key) {
  const url = new URL(location.href);
  if (key) url.searchParams.set('work', key);
  else url.searchParams.delete('work');
  return url;
}
function visibleProjects() {
  return [...document.querySelectorAll('.work-card[data-project]:not([hidden])')].map(card => card.dataset.project);
}

projectDialog?.addEventListener('close', () => {
  clearProject();
  currentProject = null;
  if (pushedEntry && new URLSearchParams(location.search).has('work')) {
    pushedEntry = false;
    history.back();
  } else {
    pushedEntry = false;
    history.replaceState(null, '', projectUrl(null));
  }
});
window.addEventListener('popstate', () => {
  const key = new URLSearchParams(location.search).get('work');
  if (key && projectData[key]) showProject(key, null, { history: 'none' });
  else if (projectDialog?.open) {
    pushedEntry = false;
    projectDialog.close();
  }
});
projectNav?.querySelectorAll('[data-project-step]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.target) showProject(button.dataset.target, null, { history: 'replace' });
  });
});
projectShare?.addEventListener('click', async () => {
  const link = projectUrl(currentProject);
  link.hash = '';
  try {
    await navigator.clipboard.writeText(link.href);
    projectShare.textContent = '복사됨 ✓';
  } catch {
    projectShare.textContent = link.href;
  }
  setTimeout(() => { projectShare.textContent = '이 작품 링크 복사'; }, 1800);
});

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
}
function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
}

document.querySelectorAll('[data-open-contact]').forEach(button => {
  button.addEventListener('click', () => openDialog(contactDialog));
});
document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => closeDialog(button.closest('dialog')));
});
[projectDialog, contactDialog].forEach(dialog => {
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) closeDialog(dialog);
  });
});

// Full-screen view for render stills: fit to the screen, click for actual pixels, arrows to step.
let lightbox;
function openLightbox(list, start) {
  if (!lightbox) {
    lightbox = document.createElement('dialog');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('aria-label', '렌더 이미지 전체 화면');
    lightbox.innerHTML = `
      <div class="lightbox-stage"><img alt=""></div>
      <div class="lightbox-bar">
        <span class="lightbox-label"></span>
        <span class="lightbox-hint">이미지 클릭: 원본 크기 · ← → 이동 · Esc 닫기</span>
        <button type="button" class="lightbox-close" aria-label="전체 화면 닫기">×</button>
      </div>
      <button type="button" class="lightbox-step" data-step="-1" aria-label="이전 이미지">←</button>
      <button type="button" class="lightbox-step" data-step="1" aria-label="다음 이미지">→</button>`;
    document.body.append(lightbox);
    const stage = lightbox.querySelector('.lightbox-stage');
    const image = stage.querySelector('img');
    image.addEventListener('click', event => {
      const bounds = image.getBoundingClientRect();
      const fx = (event.clientX - bounds.left) / bounds.width;
      const fy = (event.clientY - bounds.top) / bounds.height;
      const actual = lightbox.classList.toggle('is-actual');
      if (actual) stage.scrollTo(fx * image.naturalWidth - stage.clientWidth / 2, fy * image.naturalHeight - stage.clientHeight / 2);
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.querySelectorAll('.lightbox-step').forEach(button => {
      button.addEventListener('click', () => lightbox.step(Number(button.dataset.step)));
    });
    lightbox.addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (step) {
        event.preventDefault();
        lightbox.step(step);
      }
    });
    lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  }
  const image = lightbox.querySelector('img');
  let index = start;
  const show = () => {
    const still = list[index];
    lightbox.classList.remove('is-actual');
    image.src = still.src;
    image.alt = still.alt;
    lightbox.querySelector('.lightbox-label').textContent = `${still.label}${list.length > 1 ? `  ${index + 1} / ${list.length}` : ''}`;
  };
  lightbox.step = step => {
    index = (index + step + list.length) % list.length;
    show();
  };
  lightbox.classList.toggle('is-single', list.length < 2);
  show();
  if (!lightbox.open) lightbox.showModal();
}

// Renders and films sit side by side in one strip: swipe, drag the scrollbar, use the arrow
// buttons or the keyboard, or pick a thumbnail. Leaving a film pauses it.
function buildCarousel(slides) {
  const carousel = document.createElement('div');
  carousel.className = 'media-carousel';
  carousel.setAttribute('role', 'region');
  carousel.setAttribute('aria-roledescription', '캐러셀');
  carousel.setAttribute('aria-label', '작품 이미지와 영상');
  carousel.tabIndex = 0;
  const track = document.createElement('div');
  track.className = 'media-track';
  slides.forEach((slide, index) => {
    slide.classList.add('media-slide');
    slide.setAttribute('aria-label', `${index + 1} / ${slides.length}`);
    track.append(slide);
  });
  const bar = document.createElement('div');
  bar.className = 'media-bar';
  const label = document.createElement('span');
  label.className = 'media-label';
  const thumbs = document.createElement('div');
  thumbs.className = 'media-thumbs';
  const step = direction => {
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'media-step';
    prev.dataset.step = direction;
    prev.setAttribute('aria-label', direction < 0 ? '이전 이미지' : '다음 이미지');
    prev.textContent = direction < 0 ? '←' : '→';
    return prev;
  };
  const back = step(-1);
  const next = step(1);
  const thumbButtons = slides.map((slide, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `${index + 1}번째 보기: ${slide.querySelector('figcaption').textContent}`);
    const source = slide.querySelector('img')?.src || slide.querySelector('video')?.poster;
    if (source) button.append(Object.assign(document.createElement('img'), { src: source, alt: '', loading: 'lazy' }));
    else button.textContent = index + 1;
    if (slide.querySelector('video')) button.classList.add('is-film');
    button.addEventListener('click', () => go(index));
    thumbs.append(button);
    return button;
  });
  bar.append(back, label, next);
  carousel.append(track, bar);
  if (slides.length > 1) carousel.append(thumbs);
  else carousel.classList.add('is-single');

  let current = 0;
  function go(index, smooth = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    const target = slides[current].offsetLeft;
    track.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' });
    // A smooth scroll can be cut short while the dialog is still animating open.
    setTimeout(() => { if (Math.abs(track.scrollLeft - target) > 2) track.scrollLeft = target; }, 700);
    sync();
  }
  function sync() {
    label.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}  ${slides[current].querySelector('figcaption').textContent}`;
    back.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    thumbButtons.forEach((button, index) => button.setAttribute('aria-current', String(index === current)));
    slides.forEach((slide, index) => {
      const video = slide.querySelector('video');
      if (video && index !== current && !video.paused) video.pause();
    });
  }
  back.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  carousel.addEventListener('keydown', event => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction || event.target.closest('video')) return;
    event.preventDefault();
    go(current + direction);
  });
  let settle;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const nearest = slides.reduce((best, slide, index) =>
        Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(slides[best].offsetLeft - track.scrollLeft) ? index : best, 0);
      if (nearest !== current) {
        current = nearest;
        sync();
      }
    }, 90);
  }, { passive: true });
  sync();
  return carousel;
}

// The detail sheet grows out of the card that opened it, then its lines rise into place.
function revealFrom(dialog, origin) {
  if (!origin || matchMedia('(prefers-reduced-motion: reduce)').matches || !dialog.animate) return;
  const from = origin.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const easing = 'cubic-bezier(.2,.8,.2,1)';
  dialog.animate([
    { clipPath: `inset(${from.top - to.top}px ${to.right - from.right}px ${to.bottom - from.bottom}px ${from.left - to.left}px round 10px)` },
    { clipPath: 'inset(0 0 0 0 round 0px)' }
  ], { duration: 620, easing });
  [...dialog.querySelector('.dialog-frame').children].filter(child => !child.hidden).forEach((child, index) => {
    child.animate([
      { transform: 'translateY(18px)', opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], { duration: 520, delay: 160 + index * 45, easing, fill: 'backwards' });
  });
}

// The direct-open build (OPEN-WORKS.html) links to its own OPEN- copy of each work page.
function workPageUrl(page) {
  return /\/OPEN-[^/]*$/.test(location.pathname) ? page.replace(/[^/]+$/, name => 'OPEN-' + name) : page;
}

export function showProject(key, origin, { history: mode = 'push' } = {}) {
  const item = projectData[key];
  if (!item) return;
  // Every work has its own page now (work/<key>.html, written by scripts/build-work-pages.cjs).
  // Opening from a card adds a history entry, so Back returns here. An old shared
  // works.html?work= link is replaced, so Back does not bounce into the page again.
  const page = workPageUrl('work/' + key + '.html');
  if (mode === 'none') location.replace(page);
  else location.assign(page);
  return;
  if (!projectDialog) return;
  const switching = projectDialog.open;
  if (switching) clearProject();
  currentProject = key;
  if (mode === 'push' && !switching) {
    history.pushState({ work: key }, '', projectUrl(key));
    pushedEntry = true;
  } else if (mode !== 'none') {
    history.replaceState(history.state, '', projectUrl(key));
  }
  if (projectNav) {
    const keys = visibleProjects();
    const order = keys.includes(key) ? keys : Object.keys(projectData);
    const at = order.indexOf(key);
    projectNav.hidden = order.length < 2;
    projectNav.querySelectorAll('[data-project-step]').forEach(button => {
      const target = order[(at + Number(button.dataset.projectStep) + order.length) % order.length];
      button.dataset.target = target;
      button.querySelector('b').textContent = projectData[target].title;
    });
  }
  projectEyebrow.textContent = item.eyebrow;
  projectTitle.textContent = item.title;
  projectCopy.textContent = item.copy;
  projectTools.replaceChildren(...item.tools.map(tool => {
    const tag = document.createElement('span');
    tag.textContent = tool;
    return tag;
  }));
  projectFiles.replaceChildren(...(item.files || []).map(file => {
    const block = document.createElement('div');
    const link = document.createElement('a');
    link.href = file.href;
    link.download = '';
    link.textContent = `${file.label} ↓`;
    block.append(link);
    if (file.note) {
      const note = document.createElement('p');
      note.textContent = file.note;
      block.append(note);
    }
    return block;
  }));
  const stills = (item.stills || []).map((still, index, list) => {
    const figure = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = still.label;
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'still-open';
    open.setAttribute('aria-label', `${still.label} 전체 화면으로 보기`);
    const image = document.createElement('img');
    image.src = still.src;
    image.alt = still.alt;
    image.loading = 'lazy';
    open.append(image, Object.assign(document.createElement('span'), { className: 'still-hint', textContent: '전체 화면 ↗' }));
    open.addEventListener('click', () => openLightbox(list, index));
    figure.append(label, open);
    return figure;
  });
  projectDialog.classList.toggle('is-wide', Boolean(item.wide));
  projectSpecs.replaceChildren(...(item.specs || []).map(([term, value]) => {
    const row = document.createElement('div');
    row.append(Object.assign(document.createElement('dt'), { textContent: term }), Object.assign(document.createElement('dd'), { textContent: value }));
    return row;
  }));
  projectHighlights.replaceChildren(...(item.highlights || []).map(text => Object.assign(document.createElement('li'), { textContent: text })));
  const films = (item.videos || []).map(media => {
    const figure = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = media.label;
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.src = media.src;
    if (media.poster) video.poster = media.poster;
    video.setAttribute('aria-label', media.label);
    const fallback = document.createElement('a');
    fallback.href = media.src;
    fallback.textContent = '영상 파일 열기';
    video.append(fallback);
    figure.append(label, video);
    return figure;
  });
  const slides = item.videosFirst ? [...films, ...stills] : [...stills, ...films];
  projectMedia.replaceChildren(...(slides.length ? [buildCarousel(slides)] : []));
  projectSource.hidden = !item.source;
  if (item.source) projectSource.href = item.source;
  projectViewport.hidden = !item.viewport;
  openDialog(projectDialog);
  if (switching) projectDialog.scrollTop = 0;
  revealFrom(projectDialog, origin);
  if (item.viewport) openProjectViewport({ ...item.viewport, title: item.title });
}

document.querySelectorAll('.work-card__button[data-project], .work-card[data-project] .work-card__button').forEach(button => {
  button.addEventListener('click', () => showProject(button.closest('.work-card').dataset.project, button));
});

// Number every card in order, so the sequence has no gaps.
document.querySelectorAll('.work-card[data-project]').forEach((card, index) => {
  const overlay = card.querySelector('.work-card__overlay');
  if (!overlay) return;
  let number = overlay.querySelector('.work-card__number');
  if (!number) overlay.append(number = Object.assign(document.createElement('span'), { className: 'work-card__number' }));
  number.textContent = String(index + 1).padStart(2, '0');
});

const categoryLinks = [...document.querySelectorAll('.work-category-link[data-filter]')];
if (categoryLinks.length) {
  const workCards = [...document.querySelectorAll('.work-card[data-categories]')];
  const workTitle = document.querySelector('#work-title');
  const workCount = document.querySelector('.work-count');
  const cardsByCategory = new Map();

  categoryLinks.forEach(link => {
    const filter = link.dataset.filter;
    const matches = workCards.filter(card => filter === 'all' || card.dataset.categories.split(/\s+/).includes(filter));
    cardsByCategory.set(link, new Set(matches));
    link.querySelector('.work-category-count').textContent = String(matches.length).padStart(2, '0');
  });

  function showCategoryFromLocation() {
    const active = categoryLinks.find(link => link.hash === window.location.hash) || categoryLinks[0];
    const matches = cardsByCategory.get(active);
    categoryLinks.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    workCards.forEach(card => { card.hidden = !matches.has(card); });
    workTitle.textContent = active.dataset.categoryTitle;
    workCount.textContent = `${String(matches.size).padStart(2, '0')} PROJECTS`;
  }

  window.addEventListener('hashchange', showCategoryFromLocation);
  showCategoryFromLocation();
}

// A direct link to a work skips the reel, lands on its card and opens it.
const linkedProject = new URLSearchParams(location.search).get('work');
if (linkedProject && projectData[linkedProject]) {
  showProject(linkedProject, null, { history: 'none' });
} else if (linkedProject && projectData[linkedProject] && projectDialog) {
  const card = document.querySelector(`.work-card[data-project="${CSS.escape(linkedProject)}"]`);
  const open = () => {
    card?.scrollIntoView({ block: 'center', behavior: 'instant' });
    showProject(linkedProject, null, { history: 'none' });
  };
  if (document.readyState === 'complete') open();
  else window.addEventListener('load', open, { once: true });
}

// Home: the film previews play only while they are on screen.
const previews = [...document.querySelectorAll('video[data-preview]')];
if (previews.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const previewObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().then(() => target.classList.add('is-playing')).catch(() => {});
      else target.pause();
    });
  }, { threshold: .35 });
  previews.forEach(video => previewObserver.observe(video));
}

const selected = document.querySelector('.selected');
if (selected) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('is-past-hero', entry.isIntersecting || entry.boundingClientRect.top < 0);
  }, { rootMargin: '0px 0px -100% 0px' }).observe(selected);
}

const copyButton = document.querySelector('#copyEmail');
const copyFeedback = document.querySelector('#copyFeedback');
copyButton?.addEventListener('click', async () => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText('sfinert@gmail.com');
    } else {
      const field = document.createElement('textarea');
      field.value = 'sfinert@gmail.com';
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    copyFeedback.textContent = 'COPIED — sfinert@gmail.com';
  } catch {
    copyFeedback.textContent = 'PLEASE EMAIL sfinert@gmail.com';
  }
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.work-card').forEach(card => revealObserver.observe(card));

const lineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    lineObserver.unobserve(entry.target);
  });
}, { threshold: .25 });
document.querySelectorAll('[data-reveal]').forEach(element => lineObserver.observe(element));

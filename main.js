import { projectData } from './works-data.js';

// Works marked data-private stay off the page unless it is opened with ?private.
// This only hides them from the listing: the files are still in the public repository.
if (!new URLSearchParams(location.search).has('private')) {
  document.querySelectorAll('.work-card[data-private]').forEach(card => card.remove());
}

const contactDialog = document.querySelector('#contactDialog');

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
contactDialog?.addEventListener('click', event => {
  if (event.target === contactDialog) closeDialog(contactDialog);
});

// The direct-open build (OPEN-WORKS.html) links to its own OPEN- copy of each work page.
function workPageUrl(page) {
  return /\/OPEN-[^/]*$/.test(location.pathname) ? page.replace(/[^/]+$/, name => 'OPEN-' + name) : page;
}

// Every work has its own page (work/<key>.html, written by scripts/build-work-pages.cjs).
// Opening from a card adds a history entry, so Back returns here. An old shared
// works.html?work= link is replaced, so Back does not bounce into the page again.
export function showProject(key, origin, { history: mode = 'push' } = {}) {
  if (!projectData[key]) return;
  const page = workPageUrl('work/' + key + '.html');
  if (mode === 'none') location.replace(page);
  else location.assign(page);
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

// Old shared links (works.html?work=revenant) go straight to that work's page.
const linkedProject = new URLSearchParams(location.search).get('work');
if (linkedProject && projectData[linkedProject]) showProject(linkedProject, null, { history: 'none' });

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

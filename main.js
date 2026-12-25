import { projectData } from './works-data.js';

// Works marked data-private stay off the page unless it is opened with ?private.
// This only hides them from the listing: the files are still in the public repository.
if (!new URLSearchParams(location.search).has('private')) {
  document.querySelectorAll('.work-item[data-private]').forEach(card => card.remove());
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

const categoryLinks = [...document.querySelectorAll('.work-filter[data-filter]')];
if (categoryLinks.length) {
  const grid = document.querySelector('#workGrid');
  const items = [...grid.querySelectorAll('.work-item')];
  const title = document.querySelector('#work-title');
  const count = document.querySelector('.work-count');
  const matching = filter => items.filter(item => filter === 'all' || item.dataset.categories.split(/\s+/).includes(filter));

  categoryLinks.forEach(link => { link.querySelector('sup').textContent = matching(link.dataset.filter).length; });

  function showCategory() {
    const active = categoryLinks.find(link => link.hash === location.hash) || categoryLinks[0];
    const shown = matching(active.dataset.filter);
    categoryLinks.forEach(link => link.toggleAttribute('aria-current', link === active));
    active.setAttribute('aria-current', 'true');
    // The composed rows only fit the full list; a filtered list falls back to an even grid.
    grid.classList.toggle('is-filtered', active.dataset.filter !== 'all');
    grid.querySelectorAll('.work-group').forEach(heading => { heading.hidden = active.dataset.filter !== 'all'; });
    items.forEach(item => { item.hidden = !shown.includes(item); });
    title.textContent = active.dataset.categoryTitle;
    count.textContent = `${shown.length}개 작품`;
  }

  window.addEventListener('hashchange', () => {
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(showCategory);
    else showCategory();
  });
  showCategory();
}

// Film cards: the loop is fetched and played only while a mouse rests on the card.
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.work-item video[data-src]').forEach(video => {
    const card = video.closest('a');
    let wait;
    card.addEventListener('pointerenter', () => {
      wait = setTimeout(() => {
        if (!video.src) video.src = video.dataset.src;
        video.play().then(() => video.classList.add('is-playing')).catch(() => {});
      }, 140);
    });
    card.addEventListener('pointerleave', () => {
      clearTimeout(wait);
      video.classList.remove('is-playing');
      video.pause();
    });
  });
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

const lineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    lineObserver.unobserve(entry.target);
  });
}, { threshold: .25 });
document.querySelectorAll('[data-reveal]').forEach(element => lineObserver.observe(element));

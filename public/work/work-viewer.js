// The 3D model on a work page. It uses the shared viewer (project-viewer.js) and loads the model only when
// the section comes near the screen, since a model is several megabytes.
import { openProjectViewport } from '../project-viewer.js';

const host = document.querySelector('[data-viewer]');
if (host) {
  const options = JSON.parse(host.dataset.viewer);
  const frame = host.querySelector('.project-viewport');
  const full = host.querySelector('#viewportFull');
  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    openProjectViewport(options);
  };
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      watch.disconnect();
      open();
    }, { rootMargin: '300px 0px' });
    watch.observe(host);
  } else {
    open();
  }

  // Full screen takes the stage and its controls together. Phones without it lose only the button.
  if (!frame.requestFullscreen) {
    full.hidden = true;
  } else {
    full.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else frame.requestFullscreen().catch(() => { full.hidden = true; });
    });
    document.addEventListener('fullscreenchange', () => {
      full.textContent = document.fullscreenElement === frame ? '전체 화면 닫기' : '전체 화면';
    });
  }
}

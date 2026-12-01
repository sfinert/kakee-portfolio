// The 3D viewer on a work page. The model loads once the viewer is close to the screen,
// so a visitor who only reads the top of the page does not download it.
import { openProjectViewport } from '../project-viewer.js';

const box = document.querySelector('[data-viewer]');
if (box) {
  const { src, poster, title, matcap } = box.dataset;
  const open = () => openProjectViewport({ src, poster, title, matcap: matcap || undefined });
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      near.disconnect();
      open();
    }, { rootMargin: '600px 0px' });
    near.observe(box);
  } else {
    open();
  }
}

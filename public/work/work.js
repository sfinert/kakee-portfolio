// Behaviour shared by the pages under work/: the pinned build sequence, its notes, in-view video and reveals.
(() => {
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  const span = (value, from, to) => clamp((value - from) / (to - from));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Build: scroll position inside the section drives two wipes, then the notes. ----
  const build = document.querySelector('.build');
  if (build) {
    // Where each state sits along the section, 0 to 1: hold wire, wipe to clay, hold, wipe to final, hold, notes.
    const CLAY = [0.1, 0.38];
    const FINAL = [0.48, 0.76];
    const NOTES = 0.8;
    let target = 0;
    let shown = null;
    let frame = 0;

    const measure = () => {
      const rect = build.getBoundingClientRect();
      const travel = rect.height - innerHeight;
      return travel > 0 ? clamp(-rect.top / travel) : 0;
    };

    const paint = p => {
      const clay = span(p, ...CLAY);
      const final = span(p, ...FINAL);
      const wipe = clay > 0 && clay < 1 ? clay : final > 0 && final < 1 ? final : null;
      build.style.setProperty('--clay', clay.toFixed(4));
      build.style.setProperty('--final', final.toFixed(4));
      build.style.setProperty('--p', p.toFixed(4));
      build.style.setProperty('--scan-on', wipe === null ? 0 : 1);
      if (wipe !== null) build.style.setProperty('--scan', wipe.toFixed(4));
      build.dataset.step = final >= 0.5 ? 'final' : clay >= 0.5 ? 'clay' : 'wire';
      build.dataset.notes = p >= NOTES ? 'on' : 'off';
    };

    // The wipe trails the scroll slightly so a wheel tick reads as one move, not a jump.
    const tick = () => {
      frame = 0;
      const gap = target - shown;
      shown = calm || Math.abs(gap) < 0.0006 ? target : shown + gap * 0.16;
      paint(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
    };
    const follow = () => {
      target = measure();
      if (shown === null) shown = target;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    addEventListener('scroll', follow, { passive: true });
    addEventListener('resize', follow);
    follow();

    build.querySelectorAll('[data-goto]').forEach(button => {
      button.addEventListener('click', () => {
        const rect = build.getBoundingClientRect();
        const top = scrollY + rect.top + (rect.height - innerHeight) * Number(button.dataset.goto);
        scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
      });
    });

    // A dot on the render and its line in the list light up together; a click keeps one lit.
    const marked = [...build.querySelectorAll('[data-note]')];
    let kept = null;
    const light = id => marked.forEach(node => node.classList.toggle('is-on', node.dataset.note === id));
    marked.forEach(node => {
      const id = node.dataset.note;
      node.addEventListener('pointerenter', () => light(id));
      node.addEventListener('pointerleave', () => light(kept));
      node.addEventListener('focus', () => light(id));
      node.addEventListener('blur', () => light(kept));
      node.addEventListener('click', () => {
        kept = kept === id ? null : id;
        light(kept);
      });
    });
  }

  // ---- Film plays only while it is on screen. ----
  const films = [...document.querySelectorAll('video[data-inview]')];
  if (calm) {
    films.forEach(video => { video.controls = true; });
    document.querySelectorAll('video[autoplay]').forEach(video => { video.removeAttribute('autoplay'); video.pause(); });
  } else if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) video.play().catch(() => { video.controls = true; });
        else video.pause();
      });
    }, { threshold: 0.35 });
    films.forEach(video => watch.observe(video));
  }

  // ---- Blocks rise in once. ----
  const blocks = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window && !calm) {
    const rise = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        rise.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    blocks.forEach(block => rise.observe(block));
  } else {
    blocks.forEach(block => block.classList.add('is-in'));
  }
})();

// Behaviour shared by the pages under work/: the pinned build sequence, its notes, in-view video and reveals.
(() => {
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  const span = (value, from, to) => clamp((value - from) / (to - from));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Build: scroll position inside the section drives the wipes, then the notes. ----
  const build = document.querySelector('.build');
  if (build) {
    // Where each wipe sits along the section, 0 to 1, and where the notes come in.
    // Two renders: hold, wipe, hold. Three: hold, wipe, hold, wipe, hold.
    const PLAN = {
      2: { wipes: [[0.16, 0.6]], notes: 0.72 },
      3: { wipes: [[0.1, 0.38], [0.48, 0.76]], notes: 0.8 }
    };
    const plan = PLAN[build.querySelectorAll('.build__layer').length] || PLAN[3];
    let target = 0;
    let shown = null;
    let frame = 0;

    const measure = () => {
      const rect = build.getBoundingClientRect();
      const travel = rect.height - innerHeight;
      return travel > 0 ? clamp(-rect.top / travel) : 0;
    };

    const paint = p => {
      let step = 0;
      let wipe = null;
      plan.wipes.forEach(([from, to], index) => {
        const done = span(p, from, to);
        build.style.setProperty(`--w${index + 1}`, done.toFixed(4));
        if (done >= 0.5) step = index + 1;
        if (done > 0 && done < 1) wipe = done;
      });
      build.style.setProperty('--p', p.toFixed(4));
      build.style.setProperty('--scan-on', wipe === null ? 0 : 1);
      if (wipe !== null) build.style.setProperty('--scan', wipe.toFixed(4));
      build.dataset.step = step;
      build.dataset.notes = p >= plan.notes ? 'on' : 'off';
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

  // ---- Silent loops play only while they are on screen. Films with sound wait for the visitor. ----
  const loops = [...document.querySelectorAll('video[data-inview]')];
  if (calm) {
    loops.forEach(video => { video.controls = true; });
    document.querySelectorAll('video[autoplay]').forEach(video => { video.removeAttribute('autoplay'); video.pause(); });
  } else if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) video.play().catch(() => { video.controls = true; });
        else video.pause();
      });
    }, { threshold: 0.35 });
    loops.forEach(video => watch.observe(video));
  }
  // One film at a time.
  const films = [...document.querySelectorAll('video[data-film]')];
  films.forEach(film => film.addEventListener('play', () => films.forEach(other => { if (other !== film) other.pause(); })));

  // ---- The small final renders beside the brief open across the whole screen. ----
  const finals = [...document.querySelectorAll('.wk-final')];
  if (finals.length && 'showModal' in HTMLDialogElement.prototype) {
    const view = document.createElement('dialog');
    view.className = 'wk-full';
    view.setAttribute('aria-label', '최종 렌더 전체 화면');
    view.innerHTML = '<img class="wk-full__img" alt=""><button class="wk-full__close" type="button">Close ✕</button>'
      + '<div class="wk-full__bar"><span class="wk-full__label"></span><div class="wk-full__nav"><button type="button" data-step="-1" aria-label="이전 이미지">←</button><button type="button" data-step="1" aria-label="다음 이미지">→</button></div></div>';
    document.body.appendChild(view);
    const picture = view.querySelector('.wk-full__img');
    const label = view.querySelector('.wk-full__label');
    const nav = view.querySelector('.wk-full__nav');
    let at = 0;
    const show = index => {
      at = (index + finals.length) % finals.length;
      const from = finals[at];
      picture.src = from.dataset.full;
      picture.alt = from.querySelector('img').alt;
      label.textContent = finals.length > 1 ? `${from.dataset.label} · ${at + 1} / ${finals.length}` : from.dataset.label;
    };
    nav.hidden = finals.length < 2;
    finals.forEach((button, index) => button.addEventListener('click', () => { show(index); view.showModal(); }));
    picture.addEventListener('click', () => view.close());
    view.querySelector('.wk-full__close').addEventListener('click', () => view.close());
    nav.addEventListener('click', event => {
      const step = event.target.closest('[data-step]');
      if (step) show(at + Number(step.dataset.step));
    });
    view.addEventListener('keydown', event => {
      if (finals.length < 2) return;
      if (event.key === 'ArrowRight') show(at + 1);
      if (event.key === 'ArrowLeft') show(at - 1);
    });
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

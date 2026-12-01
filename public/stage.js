// The home page is one fixed stage with five cuts (the first in two variants). A wheel tick, swipe or key moves exactly one
// cut, and each move is a fixed piece of choreography rather than something tied to scroll position.
const stage = document.querySelector('#stage');
if (stage) startStage(stage);

function startStage(stage) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const QOUT = 'cubic-bezier(.25,1,.5,1)';
  const COUT = 'cubic-bezier(.33,1,.68,1)';
  const CIN = 'cubic-bezier(.32,0,.67,0)';
  const INOUT = 'cubic-bezier(.65,0,.35,1)';
  const GLIDE = 1200;
  const LOCK = 1700;
  const CYCLE = 6500;
  const IRIS = ['circle(0% at 50% 48%)', 'circle(76% at 50% 48%)'];

  const cuts = [...stage.querySelectorAll('.cut')];
  // The first screen has two variants, chosen at random per page load (or by ?hero= / #shinjuku);
  // the other one is parked outside the cut order until the switch brings it in.
  const heroes = { revenant: stage.querySelector('[data-cut="film"]'), shinjuku: stage.querySelector('[data-cut="shinjuku"]') };
  // Normally already picked by the inline script in the head; the same rules apply if it did not run.
  const asked = new URLSearchParams(location.search).get('hero');
  const early = document.documentElement.dataset.hero;
  let hero = early in heroes ? early : asked in heroes ? asked : location.hash === '#shinjuku' ? 'shinjuku' : Math.random() < .5 ? 'revenant' : 'shinjuku';
  const parkedHero = () => heroes[hero === 'revenant' ? 'shinjuku' : 'revenant'];
  if (heroes.shinjuku) {
    cuts.splice(cuts.indexOf(parkedHero()), 1);
    cuts.splice(cuts.indexOf(heroes[hero]), 1);
    cuts.unshift(heroes[hero]);
    parkedHero().hidden = true;
  }
  const ids = cuts.map(cut => cut.dataset.cut);
  // Cuts set in the corridor, and how far the camera has dollied in for each.
  const POSE = { film: 0, about: 1, contact: .72 };
  // In the Shinjuku variant these cuts are set inside the station rather than the corridor: its still
  // stays on and the station space (station-space.js) carries the camera between them.
  const STATION = ['about', 'contact'];
  const inStation = index => hero === 'shinjuku' && (ids[index] === 'shinjuku' || STATION.includes(ids[index]));
  const reelKey = index => inStation(index) ? 'shinjuku' : ids[index];
  const isMedia = index => inStation(index) || !(ids[index] in POSE);
  const driver = stage.stageDriver = { progress: 0, push: 0, active: true };
  // A module can take a wheel/key step for itself (the station space enters on the first step down).
  const stepHooks = stage.stepHooks = [];
  const intercept = step => stepHooks.some(hook => hook(step));
  const backdrops = stage.querySelector('.backdrops');
  const light = stage.querySelector('.light');
  const word = stage.querySelector('.word');
  const letters = [...word.querySelectorAll('i')];
  const railButtons = [...stage.querySelectorAll('.rail > button')];
  const count = stage.querySelector('.rail__count b');
  const video = stage.querySelector('#heroVideo');

  let current = 0;
  let locked = true;
  let unlockedAt = 0;
  function unlock() {
    locked = false;
    unlockedAt = performance.now();
  }
  const live = new Set();
  const pending = new Set();

  function run(element, frames, options) {
    if (reduce.matches || !element) return;
    live.add(element.animate(frames, { fill: 'both', ...options }));
  }
  // Every move starts from rest, so the previous move's animations can simply be dropped.
  function settle() {
    live.forEach(animation => animation.cancel());
    live.clear();
    pending.forEach(clearTimeout);
    pending.clear();
  }
  function later(callback, delay) {
    const id = setTimeout(() => {
      pending.delete(id);
      callback();
    }, reduce.matches ? 0 : delay);
    pending.add(id);
  }

  const tweens = new Map();
  function tween(key, to, { delay = 0, duration = 1200, ease = x => 1 - (1 - x) ** 3 } = {}) {
    const state = {};
    tweens.set(key, state);
    if (reduce.matches) {
      driver[key] = to;
      return;
    }
    const begin = performance.now() + delay;
    let from;
    const tick = now => {
      if (tweens.get(key) !== state) return;
      if (now >= begin) {
        from ??= driver[key];
        const x = Math.min(1, (now - begin) / duration);
        driver[key] = from + (to - from) * ease(x);
        if (x === 1) return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // The reel's glide: a steady rise, then an exponential settle (0.232 s time constant).
  function glide(direction, leaving) {
    const frames = [];
    const height = innerHeight;
    for (let k = 0; k <= 54; k++) {
      const t = k / 54 * 1.8;
      const left = k === 54 ? 0 : t < .47 ? 1 - 1.506 * t : .293 * Math.exp(-(t - .47) / .232);
      const y = leaving ? (1 - left) * -direction * height : left * direction * height;
      frames.push({ transform: `translateY(${y.toFixed(1)}px)`, offset: k / 54 });
    }
    return frames;
  }

  function enterCut(cut, direction, base) {
    cut.querySelectorAll('[data-g]').forEach(element => {
      run(element, glide(direction, false), { duration: GLIDE, delay: base + Number(element.dataset.g), easing: 'linear' });
    });
    cut.querySelectorAll('[data-in]').forEach((element, index) => {
      const delay = base + 160 + index * 70;
      if (element.dataset.in === 'fade') {
        run(element, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: delay + 120, easing: 'linear' });
      } else {
        const from = element.dataset.in === 'down' ? -104 : 104;
        run(element.firstElementChild, [{ transform: `translateY(${from}%)` }, { transform: 'none' }], { duration: 900, delay, easing: COUT });
      }
    });
  }
  function exitCut(cut, direction) {
    cut.querySelectorAll('[data-g]').forEach(element => {
      run(element, glide(direction, true), { duration: GLIDE, delay: Number(element.dataset.g) * .4, easing: 'linear' });
    });
    cut.querySelectorAll('[data-in]').forEach((element, index) => {
      if (element.dataset.in === 'fade') {
        run(element, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'linear' });
      } else {
        const to = element.dataset.in === 'down' ? -104 : 104;
        run(element.firstElementChild, [{ transform: 'none' }, { transform: `translateY(${to}%)` }], { duration: 280, delay: index * 20, easing: CIN });
      }
    });
  }

  // The name rises out of the floor line letter by letter, and drops back through it.
  function moveWord(show, delay) {
    const drop = `translateY(${Math.ceil(word.getBoundingClientRect().height) + 8}px)`;
    letters.forEach((letter, index) => {
      if (show) run(letter, [{ transform: drop }, { transform: 'none' }], { duration: 950, delay: delay + index * 75, easing: QOUT });
      else run(letter, [{ transform: 'none' }, { transform: drop }], { duration: 450, delay: delay + index * 65, easing: CIN });
    });
  }

  // Shows or hides a backdrop. A hard cut skips its fade; the reflow keeps the two class
  // changes from being read as one, which would bring the fade back.
  function setLayer(layer, on, hard) {
    if (hard) layer.classList.add('is-cut');
    layer.classList.toggle('is-on', on);
    if (hard) {
      void layer.offsetWidth;
      layer.classList.remove('is-cut');
    }
  }

  // ---- Reels: three works per cut. The active one fills the stage behind the text. ----
  const reels = new Map();
  stage.querySelectorAll('.cut--reel').forEach(cut => {
    const cards = [...cut.querySelectorAll('.card')];
    const field = name => cut.querySelector(`[data-f="${name}"]`);
    const fields = { eyebrow: field('eyebrow'), title: field('title'), desc: field('desc'), meta: field('meta') };
    const open = cut.querySelector('.reel__open');
    const layerOf = card => backdrops.querySelector(`[data-work="${card.dataset.work}"]`);
    let index = 0;
    let running = false;
    let hovering = false;
    let held = false;
    let timer = 0;
    let swapTimer = 0;
    let bar;

    function load(layer) {
      if (!layer.dataset.src) return;
      // The station still is a whole hero on its own: it stays hidden until decoded rather than painting
      // line by line on a slow connection, then fades in over the dark stage.
      if (layer.dataset.work === 'station') {
        layer.classList.add('is-loading');
        layer.src = layer.dataset.src;
        (layer.decode ? layer.decode() : Promise.resolve()).catch(() => {}).then(() => layer.classList.remove('is-loading'));
      } else {
        layer.src = layer.dataset.src;
      }
      layer.removeAttribute('data-src');
    }
    function play(layer) {
      load(layer);
      if (layer.tagName !== 'VIDEO' || reduce.matches) return;
      layer.currentTime = 0;
      layer.play().catch(() => {});
    }
    function schedule() {
      clearTimeout(timer);
      bar?.cancel();
      if (!running || hovering || held || reduce.matches || document.hidden) return;
      bar = cards[index].querySelector('.card__bar').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: CYCLE, easing: 'linear' });
      timer = setTimeout(() => show((index + 1) % cards.length), CYCLE);
    }
    function write(card) {
      fields.eyebrow.textContent = card.dataset.eyebrow;
      fields.title.textContent = card.querySelector('strong').textContent;
      fields.desc.textContent = card.dataset.desc;
      fields.meta.textContent = card.dataset.meta;
      open.href = card.href;
    }
    function show(next, { swap = true, cut: hard = false } = {}) {
      const previous = cards[index];
      const card = cards[next];
      const layer = layerOf(card);
      const changed = next !== index;
      index = next;
      cards.forEach(other => {
        other.classList.toggle('is-on', other === card);
        if (other === card) other.setAttribute('aria-current', 'true');
        else other.removeAttribute('aria-current');
      });
      cards.forEach(other => {
        const otherLayer = layerOf(other);
        if (other === card) return;
        otherLayer.classList.remove('is-on');
        if (otherLayer.tagName === 'VIDEO' && !otherLayer.paused) setTimeout(() => { if (!otherLayer.classList.contains('is-on')) otherLayer.pause(); }, 900);
      });
      setLayer(layer, true, hard);
      play(layer);

      if (changed && swap && !reduce.matches) {
        const lines = [fields.eyebrow, fields.desc, fields.meta, open];
        const out = lines.map(line => line.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 170, easing: 'ease-in', fill: 'forwards' }));
        out.push(fields.title.animate([{ transform: 'none' }, { transform: 'translateY(-104%)' }], { duration: 200, easing: CIN, fill: 'forwards' }));
        clearTimeout(swapTimer);
        swapTimer = setTimeout(() => {
          out.forEach(animation => animation.cancel());
          write(cards[index]);
          lines.forEach((line, order) => line.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 60 + order * 45, easing: COUT, fill: 'backwards' }));
          fields.title.animate([{ transform: 'translateY(104%)' }, { transform: 'none' }], { duration: 620, easing: COUT, fill: 'backwards' });
        }, 200);
      } else if (previous !== card || !swap) {
        write(card);
      }
      schedule();
    }

    cards.forEach((card, order) => {
      card.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || !running) return;
        hovering = true;
        if (order !== index) show(order);
        else schedule();
      });
      card.addEventListener('pointerleave', event => {
        if (event.pointerType !== 'mouse') return;
        hovering = false;
        schedule();
      });
      card.addEventListener('focus', () => {
        if (running && order !== index) show(order);
      });
    });
    document.addEventListener('visibilitychange', schedule);

    reels.set(cut.dataset.cut, {
      preload() { cards.forEach(card => { const layer = layerOf(card); if (layer.tagName === 'IMG') load(layer); }); },
      layer: () => layerOf(cards[index]),
      hold(on) {
        held = on;
        schedule();
      },
      start(options) {
        running = true;
        hovering = false;
        held = false;
        show(0, { swap: false, ...options });
      },
      stop() {
        running = false;
        clearTimeout(timer);
        bar?.cancel();
        cards.forEach(card => {
          const layer = layerOf(card);
          layer.classList.remove('is-on');
          if (layer.tagName === 'VIDEO') layer.pause();
        });
      }
    });
  });

  const reelOf = index => reels.get(reelKey(index));
  stage.holdReel = on => reelOf(current)?.hold(on);

  // ---- First screen switch ----
  const switchButtons = [...stage.querySelectorAll('.hero-switch [data-hero]')];
  // The name stands in the corridor under the figure's points; in the station it sits over the picture.
  const [wordHome, wordNext] = [word.parentElement, word.nextElementSibling];
  function markHero() {
    stage.dataset.hero = hero;
    document.documentElement.dataset.hero = hero;
    if (hero === 'shinjuku') stage.querySelector('.shade--contact').after(word);
    else wordHome.insertBefore(word, wordNext);
    switchButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.hero === hero)));
    railButtons[0].dataset.go = ids[0];
  }
  // The incoming variant is never shown half loaded: the switch waits (the outgoing picture stays as the
  // cover) until its scene can draw, up to SWITCH_WAIT. Past that the Revenant hero shows its video
  // without the corridor, and the corridor cuts stay shut until it is ready.
  const SWITCH_WAIT = 6000;
  let corridorPending = false;
  function prepare(next) {
    if (next === 'revenant') {
      wakeCorridor();
      return stage.heroApi?.whenReady?.() ?? Promise.resolve();
    }
    reels.get('shinjuku').preload();
    const still = backdrops.querySelector('[data-work="station"]');
    return still.decode ? still.decode().catch(() => {}) : Promise.resolve();
  }
  function switchHero(next) {
    if (next === hero || !(next in heroes) || locked || current !== 0 || stage.classList.contains('space-inside')) return;
    locked = true;
    const button = switchButtons.find(item => item.dataset.hero === next);
    button?.setAttribute('aria-busy', 'true');
    let ready = false;
    const preparing = prepare(next).then(() => { ready = true; });
    Promise.race([preparing, new Promise(resolve => setTimeout(resolve, SWITCH_WAIT))]).then(() => {
      if (!ready && next === 'shinjuku') {
        // The station still is the whole Shinjuku hero, so there is nothing to show in its place: the page
        // stays usable on Revenant and the switch completes once the still is in, if the visitor is still here.
        unlock();
        preparing.then(() => {
          button?.removeAttribute('aria-busy');
          if (hero !== next && !locked && current === 0) {
            locked = true;
            swapHero(next);
          }
        });
        return;
      }
      button?.removeAttribute('aria-busy');
      if (next === 'revenant' && !ready) {
        corridorPending = true;
        stage.classList.add('corridor-pending');
        preparing.then(() => {
          corridorPending = false;
          stage.classList.remove('corridor-pending');
        });
      }
      swapHero(next);
    });
  }
  function swapHero(next) {
    const old = cuts[0];
    const incoming = heroes[next];
    settle();
    hero = next;
    // The outgoing variant rides along as a temporary extra index so the usual world move applies.
    cuts.push(old);
    ids.push(ids[0]);
    cuts[0] = incoming;
    ids[0] = incoming.dataset.cut;
    incoming.hidden = false;
    old.classList.replace('is-active', 'is-leaving');
    old.inert = true;
    incoming.classList.add('is-active');
    incoming.inert = false;
    chrome(0);
    markHero();
    if (reduce.matches) {
      snapWorld(0);
    } else {
      exitCut(old, 1);
      moveWorld(cuts.length - 1, 0, 1);
      enterCut(incoming, 1, isMedia(0) ? 620 : 520);
    }
    later(() => {
      cuts.pop();
      ids.pop();
      old.classList.remove('is-leaving');
      old.hidden = true;
      unlock();
    }, reduce.matches ? 0 : LOCK);
  }
  switchButtons.forEach(button => {
    button.addEventListener('click', () => switchHero(button.dataset.hero));
    // The other variant's media loads when the switch is approached.
    for (const event of ['pointerenter', 'focus']) button.addEventListener(event, () => {
      reels.forEach(reel => reel.preload());
      if (button.dataset.hero === 'revenant') wakeCorridor();
    }, { once: true });
  });

  // ---- The world behind the text: corridor camera, the iris onto a work, the wipe between reels. ----
  function corridor(on) {
    driver.active = on;
    stage.heroApi?.sync();
  }
  function moveWorld(from, to, direction) {
    const fromMedia = isMedia(from);
    const toMedia = isMedia(to);
    stage.classList.toggle('is-media', toMedia);
    if (inStation(from) && inStation(to)) {
      // Within the station: the backdrop stays, the station space moves its camera.
    } else if (!fromMedia && !toMedia) {
      tween('progress', POSE[ids[to]], { delay: direction > 0 ? 150 : 60, duration: 1500 });
      tween('push', 0, { duration: 600 });
    } else if (!fromMedia && toMedia) {
      // Push on towards the light at the end of the corridor; the work opens out of it.
      tween('progress', 1, { duration: 700 });
      tween('push', 2.6, { delay: 80, duration: 1150, ease: x => x * x * x });
      // The dark station opens out of a dim, tinted glow rather than the corridor's white light.
      const dim = inStation(to);
      light.classList.toggle('light--dim', dim);
      run(light, [{ opacity: 0 }, { opacity: dim ? .5 : .92, offset: .5 }, { opacity: 0 }], { delay: 260, duration: dim ? 1500 : 1250, easing: 'linear' });
      run(backdrops, [{ clipPath: IRIS[0] }, { clipPath: IRIS[1] }], { delay: 560, duration: 900, easing: QOUT });
      later(() => reelOf(to).start({ cut: true }), 520);
      later(() => corridor(false), 1500);
    } else if (fromMedia && !toMedia) {
      corridor(true);
      driver.progress = POSE[ids[to]];
      driver.push = 2.2;
      tween('push', 0, { delay: 250, duration: 1350 });
      const dim = inStation(from);
      light.classList.toggle('light--dim', dim);
      run(light, [{ opacity: 0 }, { opacity: dim ? .45 : .8, offset: .55 }, { opacity: 0 }], { delay: 60, duration: dim ? 1500 : 1100, easing: 'linear' });
      run(backdrops, [{ clipPath: IRIS[1] }, { clipPath: IRIS[0] }], { delay: 120, duration: 760, easing: INOUT });
      later(() => reelOf(from).stop(), 900);
    } else {
      // Reel to reel: the next work is pulled up over the last like the next frame of a strip.
      const incoming = reelOf(to);
      const outgoing = reelOf(from);
      const old = outgoing.layer();
      outgoing.stop();
      setLayer(old, true, true);
      incoming.start({ cut: true });
      const layer = incoming.layer();
      // Coming back into the station, its space canvas rides in with the still it sits on.
      const space = inStation(to) ? backdrops.querySelector('.backdrop--space') : null;
      const wiped = space ? [layer, space] : [layer];
      wiped.forEach((element, order) => {
        element.style.zIndex = 2 + order;
        run(element, [{ clipPath: direction > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { delay: 140, duration: 1100, easing: INOUT });
      });
      later(() => {
        setLayer(old, false, true);
        wiped.forEach(element => { element.style.zIndex = ''; });
      }, 1300);
    }
    if (ids[to] === 'about') moveWord(true, fromMedia ? 700 : 620);
    if (ids[from] === 'about') moveWord(false, 0);
  }

  function chrome(index) {
    stage.dataset.cut = ids[index];
    count.textContent = String(index + 1).padStart(2, '0');
    railButtons.forEach(button => {
      if (button.dataset.go === ids[index]) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    // Embedded viewers may refuse history writes; the cut still changes without the address.
    try {
      const url = new URL(location.href);
      url.hash = index ? cuts[index].id : '';
      history.replaceState(history.state, '', url);
    } catch {}
  }

  function go(to) {
    if (locked || to === current || to < 0 || to >= cuts.length) return;
    if (corridorPending && !isMedia(to)) return;
    const from = current;
    const direction = to > from ? 1 : -1;
    const leaving = cuts[from];
    const arriving = cuts[to];
    locked = true;
    current = to;
    settle();
    cuts.forEach(cut => cut.classList.remove('is-leaving'));
    leaving.classList.replace('is-active', 'is-leaving');
    leaving.inert = true;
    arriving.classList.add('is-active');
    arriving.inert = false;
    chrome(to);
    if (reduce.matches) {
      snapWorld(to);
      leaving.classList.remove('is-leaving');
      unlock();
      return;
    }
    exitCut(leaving, direction);
    moveWorld(from, to, direction);
    // Into the station's Kakee cut the copy waits for the camera to near the end of its walk in.
    const walkIn = inStation(from) && inStation(to) && direction > 0;
    enterCut(arriving, direction, walkIn ? 650 : isMedia(to) && !isMedia(from) ? 620 : isMedia(from) && !isMedia(to) ? 520 : 300);
    later(() => leaving.classList.remove('is-leaving'), 1300);
    later(unlock, LOCK);
    if (ids[to] === 'about' || isMedia(to)) reels.forEach(reel => reel.preload());
  }

  // Lands on a cut with no motion: the first paint from a #hash link, and every move under reduced motion.
  function snapWorld(index) {
    const media = isMedia(index);
    stage.classList.toggle('is-media', media);
    driver.progress = media ? 1 : POSE[ids[index]];
    driver.push = 0;
    // Stop the others first: two reels may share a backdrop layer.
    reels.forEach((reel, id) => id !== reelKey(index) && reel.stop());
    reelOf(index)?.start({ cut: true });
    corridor(!media);
    if (media) reels.forEach(reel => reel.preload());
  }

  // ---- Input ----
  // A wheel gesture moves one cut. Steps are added up, so a slow trackpad swipe counts as much
  // as a mouse click of the wheel; after the move the rest of that gesture is ignored. A gesture
  // ends with a pause, or when its fading tail turns into a fresh push: three growing steps, but
  // only once the steps have fallen well below their peak, so the gesture's own build-up never counts.
  const WHEEL_TRAVEL = 50;
  let wheelSum = 0;
  let wheelAt = 0;
  let wheelSize = 0;
  let wheelRise = 0;
  let wheelPeak = 0;
  let wheelFading = false;
  let wheelSpent = false;
  addEventListener('wheel', event => {
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    // The event's own time is used, so steps that queued up behind a busy frame keep their real spacing.
    const now = event.timeStamp || performance.now();
    const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? innerHeight : 1;
    const delta = (sideways ? event.deltaX : event.deltaY) * unit;
    const size = Math.abs(delta);
    if (now - wheelAt > 200) {
      wheelSum = 0;
      wheelRise = 0;
      wheelSpent = false;
    } else if (wheelSpent) {
      wheelPeak = Math.max(wheelPeak, size);
      if (size < wheelPeak * .6) wheelFading = true;
      wheelRise = wheelFading && size > wheelSize + .5 ? wheelRise + 1 : 0;
      if (wheelRise >= 3) {
        wheelSum = 0;
        wheelRise = 0;
        wheelSpent = false;
      }
    }
    wheelAt = now;
    wheelSize = size;
    if (locked || now < unlockedAt || wheelSpent) return;
    if (delta * wheelSum < 0) wheelSum = 0;
    wheelSum += delta;
    if (Math.abs(wheelSum) < WHEEL_TRAVEL) return;
    const step = wheelSum > 0 ? 1 : -1;
    wheelSum = 0;
    wheelPeak = size;
    wheelFading = false;
    wheelSpent = true;
    if (!intercept(step)) go(current + step);
  }, { passive: false });

  let touchY = null;
  addEventListener('touchstart', event => {
    touchY = document.querySelector('dialog[open]') ? null : event.touches[0].clientY;
  }, { passive: true });
  addEventListener('touchmove', event => {
    if (touchY !== null && event.cancelable) event.preventDefault();
  }, { passive: false });
  addEventListener('touchend', event => {
    if (touchY === null) return;
    const moved = touchY - event.changedTouches[0].clientY;
    touchY = null;
    if (Math.abs(moved) > 30) go(current + (moved > 0 ? 1 : -1));
  });

  addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey) return;
    const interactive = event.target.closest?.('a, button, input, textarea, video');
    const step = {
      ArrowDown: 1, PageDown: 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1,
      ' ': interactive ? 0 : event.shiftKey ? -1 : 1
    }[event.key];
    if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(cuts.length - 1);
    else if (step) { if (locked || !intercept(step)) go(current + step); }
    else return;
    event.preventDefault();
  });

  stage.addEventListener('click', event => {
    const target = event.target.closest('[data-go]');
    if (!target) return;
    // After a mouse click the button would keep focus, and the next key press would pin its label open.
    if (event.detail) target.blur();
    go(ids.indexOf(target.dataset.go));
  });
  const indexOfHash = () => cuts.findIndex(cut => cut.id === location.hash.slice(1));
  addEventListener('hashchange', () => {
    const index = indexOfHash();
    if (index >= 0) go(index);
  });
  document.querySelector('.brand')?.addEventListener('click', event => {
    event.preventDefault();
    go(0);
  });

  // ---- First paint ----
  function intro() {
    stage.classList.remove('pre');
    const film = cuts[0];
    run(video, [{ transform: 'scale(1.3)' }, { transform: 'none' }], { duration: 1350, easing: QOUT });
    document.querySelectorAll('.top-nav > *').forEach((item, index) => {
      run(item, [{ opacity: 0, transform: 'translateY(-110%)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 100 + index * 100, easing: COUT });
    });
    run(stage.querySelector('.rail'), [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 600, easing: COUT });
    const [kicker, title] = film.querySelectorAll('.film__col .mi');
    run(kicker, [{ transform: 'translateY(-104%)' }, { transform: 'none' }], { duration: 700, delay: 330, easing: COUT });
    run(title, [{ transform: 'translateY(-104%)' }, { transform: 'none' }], { duration: 950, delay: 390, easing: COUT });
    run(film.querySelector('.film__body .mi'), [{ transform: 'translateY(104%)' }, { transform: 'none' }], { duration: 900, delay: 450, easing: COUT });
    run(film.querySelector('.film__now'), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 570, easing: 'linear' });
    run(film.querySelector('.film__cue'), [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 1200, easing: 'linear' });
    film.querySelectorAll('.cap .mi').forEach((row, index) => {
      run(row, [{ transform: 'translateY(104%)' }, { transform: 'none' }], { duration: 220, delay: [730, 870, 970, 1000][index], easing: COUT });
    });
    later(unlock, 1450);
    later(() => reels.forEach(reel => reel.preload()), 4000);
  }

  const first = Math.max(0, indexOfHash());
  markHero();
  // The Revenant video and corridor load only when this page can reach them.
  const wakeCorridor = () => stage.heroApi?.wake?.();
  if (hero === 'revenant' || ids.some((_, index) => !isMedia(index))) wakeCorridor();
  // Otherwise the corridor is fetched quietly once the Shinjuku hero has settled, so a later switch rarely waits.
  else setTimeout(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(wakeCorridor, { timeout: 4000 });
    else wakeCorridor();
  }, 5000);
  if (first || reduce.matches || hero !== 'revenant') {
    cuts.forEach((cut, index) => {
      cut.classList.toggle('is-active', index === first);
      cut.inert = index !== first;
    });
    current = first;
    chrome(first);
    snapWorld(first);
    stage.classList.remove('pre');
    unlock();
  } else {
    let started = false;
    const begin = () => {
      if (started) return;
      started = true;
      requestAnimationFrame(() => requestAnimationFrame(intro));
    };
    Promise.all([document.fonts.ready, video.readyState >= 2 ? 0 : new Promise(resolve => video.addEventListener('loadeddata', resolve, { once: true }))]).then(begin);
    setTimeout(begin, 2500);
  }
}

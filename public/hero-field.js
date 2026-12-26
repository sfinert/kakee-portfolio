import * as THREE from 'three';
import { loadPlates, createRoom } from './revenant-room.js';

const hero = document.querySelector('.hero');
if (hero) setupHero(hero);

function setupHero(hero) {
  const stage = hero.querySelector('.hero__stage');
  const frame = hero.querySelector('.hero__frame');
  const canvas = hero.querySelector('#heroField');
  const video = hero.querySelector('#heroVideo');
  // On the stage home the points are drawn on a canvas of their own, so the name can sit
  // between the room and the figure.
  const cloudCanvas = hero.querySelector('#heroCloud');
  const play = hero.querySelector('.hero__play');
  const sound = hero.querySelector('.hero__sound');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  let visible = stage.getBoundingClientRect().bottom > 0;
  let pageActive = true;
  let manualPlay;
  let playbackRevision = 0;
  // Behind the About copy the film rests on a dark frame, so its flashes never wash out the white text.
  // Pressing play there lets it run again until the next visit.
  const ABOUT_FRAME = 20;
  let holding = false;
  let holdReleased = false;
  let field;
  let loadingField = false;
  // The stage home may not need the corridor at all (the Shinjuku variant); the video then waits in
  // data-src until stage.js asks for it with heroApi.wake().
  let awake = !video.dataset.src;
  // Ready to be seen: the video has a frame and the corridor is built (or will not be: reduced motion, failure).
  let fieldFailed = false;
  // Phones and data-saver browsers get smaller files.
  const useSmall = () => matchMedia('(max-width: 620px)').matches || !!navigator.connection?.saveData;
  const waiters = [];
  const isReady = () => awake && video.readyState >= 2 && (motion.matches || !!field || fieldFailed);
  const checkReady = () => { if (isReady()) waiters.splice(0).forEach(resolve => resolve()); };
  video.addEventListener('loadeddata', checkReady);

  // Volume. The slider runs 0 to 1 and is squared, which sounds even to the ear; the song starts at .15.
  const slider = hero.querySelector('.hero__volume input');
  const LEVEL = .39;
  let level = LEVEL;
  try { level = Number(sessionStorage.getItem('film-level')) || LEVEL; } catch {}
  // iPhone and iPad ignore video.volume, so there the sound goes through a gain node, made on the first tap.
  const fixedVolume = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let audio;
  let gain;
  function routeAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!fixedVolume || !Context) return;
    audio ??= new Context();
    // The video is only handed over once the context really runs; before that it would fall silent.
    audio.resume().then(() => {
      if (gain || audio.state !== 'running') return;
      gain = audio.createGain();
      gain.gain.value = level ** 2;
      audio.createMediaElementSource(video).connect(gain).connect(audio.destination);
    }).catch(() => {});
  }
  function setLevel(value) {
    level = value;
    video.volume = level ** 2;
    if (gain) gain.gain.value = level ** 2;
    try { sessionStorage.setItem('film-level', String(level)); } catch {}
  }
  video.volume = level ** 2;

  function syncControls() {
    const playLabel = video.paused ? '재생' : '일시정지';
    const soundLabel = video.muted ? '소리 켜기' : '소리 끄기';
    hero.toggleAttribute('data-playing', !video.paused);
    hero.toggleAttribute('data-audible', !video.muted);
    play.title = playLabel;
    play.setAttribute('aria-label', playLabel);
    sound.title = soundLabel;
    sound.setAttribute('aria-label', soundLabel);
    if (slider) {
      const shown = video.muted ? 0 : Math.round(level * 100);
      slider.value = shown;
      slider.style.setProperty('--level', `${shown}%`);
    }
  }

  function syncPlayback(allowSilentFallback = true) {
    if (!awake) return;
    const revision = ++playbackRevision;
    const onAbout = hero.dataset.cut === 'about' && hero.stageDriver?.active !== false;
    if (!onAbout) holdReleased = false;
    const hold = onAbout && !holdReleased;
    if (hold && !holding) video.currentTime = ABOUT_FRAME;
    holding = hold;
    if (hold) {
      if (!video.paused) video.pause();
      syncControls();
      return;
    }
    if (!visible || !pageActive || document.hidden || hero.stageDriver?.active === false || !(manualPlay ?? !motion.matches)) {
      if (!video.paused) video.pause();
      syncControls();
      return;
    }
    video.play().catch(error => {
      if (revision !== playbackRevision) return;
      if (allowSilentFallback && error.name === 'NotAllowedError' && !video.muted) {
        video.muted = true;
        syncControls();
        video.play().catch(syncControls);
      } else {
        syncControls();
      }
    });
  }

  play.addEventListener('click', () => {
    manualPlay = video.paused;
    if (holding) holdReleased = true;
    syncPlayback(false);
  });
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted) {
      routeAudio();
      manualPlay = true;
      if (holding) holdReleased = true;
      syncPlayback(false);
    }
    syncControls();
  });
  if (slider) {
    const box = slider.parentElement;
    let closing = 0;
    // A touch screen has no hover: the slider opens with the sound button and closes by itself.
    const linger = () => {
      box.classList.add('is-open');
      clearTimeout(closing);
      closing = setTimeout(() => box.classList.remove('is-open'), 3500);
    };
    sound.addEventListener('click', () => { if (!video.muted) linger(); });
    slider.addEventListener('input', () => {
      const value = slider.value / 100;
      const wasMuted = video.muted;
      video.muted = value === 0;
      if (value) setLevel(value);
      if (value && wasMuted) {
        routeAudio();
        manualPlay = true;
        if (holding) holdReleased = true;
        syncPlayback(false);
      }
      linger();
      syncControls();
    });
    // Dragging or arrowing the slider must not turn the page to the next cut.
    for (const event of ['keydown', 'touchstart', 'touchmove', 'touchend']) {
      slider.addEventListener(event, item => { if (item.key !== 'Tab') item.stopPropagation(); }, { passive: true });
    }
  }
  for (const event of ['play', 'pause', 'volumechange']) {
    video.addEventListener(event, syncControls);
  }
  document.addEventListener('visibilitychange', () => {
    syncPlayback();
    field?.requestDraw();
  });
  window.addEventListener('pagehide', () => {
    pageActive = false;
    syncPlayback();
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    pageActive = true;
    syncPlayback();
    field?.requestDraw();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .12;
    syncPlayback();
    field?.requestDraw();
  }, { threshold: .12 }).observe(stage);

  function showField() {
    if (!awake) return;
    if (motion.matches) {
      canvas.hidden = true;
      if (cloudCanvas) cloudCanvas.hidden = true;
      hero.removeAttribute('data-scene');
      checkReady();
      return;
    }
    if (field) {
      canvas.hidden = false;
      if (cloudCanvas) cloudCanvas.hidden = false;
      field.requestDraw();
    } else if (window.REVENANT_CORRIDOR) {
      try {
        field = startField(window.REVENANT_CORRIDOR, {
          hero, stage, frame, canvas, cloudCanvas, video, compact: useSmall(),
          isVisible: () => visible && pageActive && !motion.matches && hero.stageDriver?.active !== false
        });
        canvas.hidden = false;
        if (cloudCanvas) cloudCanvas.hidden = false;
        field.requestDraw();
      } catch (error) {
        console.warn('Revenant 3D scene unavailable:', error);
        fieldFailed = true;
      }
      checkReady();
    } else if (!loadingField) {
      loadingField = true;
      const script = document.createElement('script');
      script.src = 'assets/revenant-corridor-data.js';
      script.fetchPriority = 'low';
      script.addEventListener('load', showField, { once: true });
      script.addEventListener('error', () => { fieldFailed = true; checkReady(); }, { once: true });
      document.head.append(script);
    }
  }

  // The stage home covers the frame with its own layers, so the pointer is read from the whole stage.
  const surface = cloudCanvas ? hero : frame;
  surface.addEventListener('pointermove', event => field?.move(event), { passive: true });
  surface.addEventListener('pointerdown', event => field?.move(event), { passive: true });
  for (const event of ['pointerleave', 'pointercancel', 'pointerup']) {
    surface.addEventListener(event, () => field?.release(), { passive: true });
  }
  motion.addEventListener('change', () => {
    syncPlayback();
    showField();
  });
  hero.heroApi = {
    sync() {
      syncPlayback();
      field?.requestDraw();
    },
    ready: isReady,
    whenReady: () => isReady() ? Promise.resolve() : new Promise(resolve => waiters.push(resolve)),
    wake() {
      if (awake) return;
      awake = true;
      // Phones and data-saver browsers get the 720p cut of the same film: same length and sound,
      // so the points still follow REVENANT_HERO.bands, at about a third of the download.
      video.src = (useSmall() && video.dataset.srcSmall) || video.dataset.src;
      video.removeAttribute('data-src');
      syncPlayback();
      showField();
    }
  };
  syncControls();
  syncPlayback();
  showField();
}

function buildPoints({ subject, corridor }) {
  const positions = subject.points.slice();
  const states = [];
  let seed = 617;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let index = 0; index < positions.length; index += 3) {
    states.push(1, .25 + random() * .75, random());
  }

  const floor = corridor.floorBounds[0][1];
  for (let index = 0; index < subject.points.length; index += 12) {
    const [x, y, z] = subject.points.slice(index, index + 3);
    positions.push(x, floor * 2 - y, z);
    states.push(2, .3 + random() * .7, random());
  }

  const { min, max } = corridor.walkBounds;
  for (let index = 0; index < 2650; index++) {
    const side = index % 2 ? min[0] : max[0];
    const x = index % 3 ? THREE.MathUtils.lerp(side, subject.center[0], random() ** 2 * .6)
      : THREE.MathUtils.lerp(min[0], max[0], random());
    const y = THREE.MathUtils.lerp(min[1] + .08, max[1] - .09, random());
    const z = THREE.MathUtils.lerp(min[2], max[2], random());
    positions.push(x, y, z);
    states.push(0, .22 + random() * .78, random());
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('aState', new THREE.Float32BufferAttribute(states, 3));
  return geometry;
}

// How far the first scroll carries the camera into the corridor, in metres. 2.6 m brings the figure
// about 1.35x closer, the same as the Shinjuku station's walk in (station-space.js).
const DEPTH = { wide: 2.6, narrow: 2 };

// The film is a set of still renders that the edit slowly zooms in and out, 1.0x to 1.1x and back
// every 25 s (lowest at 7.76 s in this recording; a new recording starts the zoom elsewhere). The projection and the camera follow it, or the
// film slides over the room's surfaces and door frames end up painted on the walls.
const FILM_ZOOM = { amount: .05, period: 25, lowestAt: 7.76 };
function filmZoom(time) {
  return 1 + FILM_ZOOM.amount * (1 - Math.cos((time - FILM_ZOOM.lowestAt) / FILM_ZOOM.period * Math.PI * 2));
}

function startField(data, { hero, stage, frame, canvas, cloudCanvas, video, compact, isVisible }) {
  THREE.ColorManagement.enabled = true;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.4));
  renderer.autoClear = false;
  const cloudRenderer = cloudCanvas && new THREE.WebGLRenderer({ canvas: cloudCanvas, alpha: false, antialias: false, powerPreference: 'high-performance' });
  cloudRenderer?.setPixelRatio(renderer.getPixelRatio());
  cloudRenderer?.setClearColor(0, 1);

  const { camera: original, subject } = data;
  const camera = new THREE.PerspectiveCamera(original.verticalFov, original.aspect, .075, 80);
  const origin = new THREE.Vector3(...original.position);
  const orientation = new THREE.Quaternion(...original.quaternion).normalize();
  const direction = new THREE.Vector3(0, 0, -1).applyQuaternion(orientation);
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();

  // The room arrives after the points. Until then, or if it cannot load (a file:// page), the film stays
  // on screen and the camera does not move.
  let room;
  let roomReady = 0;
  const pause = () => new Promise(resolve => setTimeout(resolve, 30));
  loadPlates(compact).then(async plates => {
    await pause();
    const made = await createRoom(video, original, origin, orientation, subject, data.corridor.floorBounds[0][1], plates);
    made.upload = texture => renderer.initTexture(texture);
    // One picture at a time, so no light stalls the page the first time it comes on.
    for (const texture of made.textures) { await pause(); renderer.initTexture(texture); }
    room = made;
    requestDraw();
  }).catch(error => console.warn('Revenant corridor unavailable:', error));

  const cloud = new THREE.Scene();
  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: pointer },
    uPointerStrength: { value: 0 },
    uWholeScene: { value: 0 },
    uAspect: { value: 1 },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uAudio: { value: new THREE.Vector3() },
    uSubject: { value: new THREE.Vector3(...subject.center) }
  };
  const pointsMaterial = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aState;
      uniform float uTime, uPointerStrength, uWholeScene, uAspect, uPixelRatio;
      uniform vec2 uPointer;
      uniform vec3 uAudio, uSubject;
      varying vec3 vColor;
      varying float vIntensity;
      void main() {
        float subject = step(.5, aState.x);
        float reflection = step(1.5, aState.x);
        float weight = aState.y;
        float seed = aState.z;
        float phase = uTime * (.4 + seed * .36) + position.z * .27 + seed * 6.28;
        vec3 p = position;
        p.xy += vec2(cos(phase), sin(phase * .81)) * mix(.075, .015, subject);
        p += (p - uSubject) * uAudio.x * .035 * subject;
        vec4 viewPoint = modelViewMatrix * vec4(p, 1.);
        vec4 projected = projectionMatrix * viewPoint;
        vec2 delta = projected.xy / max(projected.w, .01) - uPointer;
        vec2 screenDelta = delta * vec2(uAspect, 1.);
        float proximity = (1. - smoothstep(.012, .32, length(screenDelta))) * uPointerStrength * (1. - reflection);
        projected.xy += projected.w * delta * proximity * (.55 + .55 * subject);
        gl_Position = projected;

        float depth = -viewPoint.z;
        float edge = smoothstep(.35, 1.9, depth) * (1. - smoothstep(18., 33., depth));
        float flicker = .7 + .3 * sin(phase + seed * 16.);
        float pitch = step(.89, seed) * uAudio.z;
        vec3 violet = vec3(.69, .46, .98);
        vec3 teal = vec3(.35, .89, .92);
        float tint = .52 + .46 * sin(position.x * 1.05 + position.y * .78 + uTime * .24);
        vColor = mix(violet, teal, smoothstep(.07, .92, tint + (seed - .5) * .42 + .07 * uAudio.y));
        vColor = mix(vColor, vec3(.88, .95, 1.), proximity * .28 + pitch * .23);
        float presence = mix(.014 + .17 * uWholeScene, .12 + .58 * uWholeScene, subject);
        float reflectance = uWholeScene * .37 * (1. - smoothstep(.2, 2.7, abs(position.y)));
        vIntensity = mix(1., reflectance, reflection) * edge * weight * (.6 + .25 * flicker) *
          (presence + proximity * mix(.16, .7, subject) + pitch * (.15 + .4 * uWholeScene));
        gl_PointSize = uPixelRatio * clamp((4. + 11. * weight) / max(depth, 1.) +
          proximity * 1.4 + pitch * .75, .85, 3.4);
      }`,
    fragmentShader: `
      varying vec3 vColor;
      varying float vIntensity;
      void main() {
        float radius = length(gl_PointCoord - vec2(.5)) * 2.;
        float core = 1. - smoothstep(.07, .62, radius);
        float halo = (1. - smoothstep(.2, 1., radius)) * .24;
        gl_FragColor = vec4(vColor, min(.88, (core + halo) * vIntensity));
      }`
  });
  const cloudPoints = new THREE.Points(buildPoints(data), pointsMaterial);
  cloudPoints.frustumCulled = false;
  cloud.add(cloudPoints);

  let pointerStrength = 0;
  let pointerActive = 0;
  let cameraProgress;
  let frameId = 0;
  let lastFrame = 0;
  let stageHeight = 1;
  let travelHeight = 1;
  const targetAudio = new THREE.Vector3();

  function draw(now) {
    frameId = 0;
    if (canvas.hidden || !isVisible() || document.hidden) {
      lastFrame = 0;
      return;
    }
    const dt = lastFrame ? Math.min(.05, (now - lastFrame) / 1000) : 1 / 60;
    lastFrame = now;
    const ease = 1 - Math.exp(-dt * 8);
    // The stage home drives the dolly itself; the scrolling home reads it from the page position.
    const driver = hero.stageDriver;
    const scroll = driver ? THREE.MathUtils.clamp(driver.progress, 0, 1)
      : THREE.MathUtils.clamp(-hero.getBoundingClientRect().top / travelHeight, 0, 1);
    cameraProgress ??= scroll;
    cameraProgress += (scroll - cameraProgress) * ease;
    const blend = THREE.MathUtils.smoothstep(cameraProgress, .075, .32);
    if (room) roomReady = Math.min(1, roomReady + dt / 1.2);
    const step = THREE.MathUtils.smoothstep(cameraProgress, .072, 1) * THREE.MathUtils.smoothstep(roomReady, 0, 1);
    hero.toggleAttribute('data-entered', scroll > .06);
    hero.toggleAttribute('data-scene', blend > .98);

    pointer.lerp(pointerTarget, ease);
    pointerStrength += (pointerActive - pointerStrength) * ease;
    uniforms.uTime.value += dt;
    uniforms.uPointerStrength.value = pointerStrength;
    uniforms.uWholeScene.value = blend;
    // The camera takes the film's zoom too, so the room starts exactly on the frame it replaces.
    const zoom = room?.update(scroll > 0 || step > 0) || filmZoom(video.currentTime);
    if (camera.zoom !== zoom) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    const bands = !video.paused && window.REVENANT_HERO?.bands[Math.floor(video.currentTime * 30)];
    if (bands) uniforms.uAudio.value.lerp(targetAudio.set(bands[0], bands[1], bands[2]).multiplyScalar(1 / 255), ease);
    else uniforms.uAudio.value.multiplyScalar(1 - ease);

    camera.position.copy(origin).addScaledVector(direction, step * (camera.aspect < .84 ? DEPTH.narrow : DEPTH.wide) + (driver?.push || 0));
    camera.position.x += pointer.x * pointerStrength * blend * .17;
    camera.position.y += pointer.y * pointerStrength * blend * .085;
    camera.quaternion.copy(orientation);
    camera.rotateY(-pointer.x * pointerStrength * blend * .035);
    camera.rotateX(pointer.y * pointerStrength * blend * .022);

    renderer.setRenderTarget(null);
    renderer.setClearColor(0, 0);
    renderer.clear();
    // At rest the room equals the film pixel for pixel, so it needs no cross-fade.
    if (room && step > 0) renderer.render(room.scene, camera);
    (cloudRenderer || renderer).render(cloud, camera);
    requestDraw();
  }

  function requestDraw() {
    if (!frameId && !canvas.hidden && isVisible() && !document.hidden) frameId = requestAnimationFrame(draw);
  }

  function resize() {
    const width = stage.clientWidth;
    stageHeight = Math.max(1, stage.clientHeight);
    travelHeight = Math.max(1, hero.offsetHeight - stageHeight);
    renderer.setSize(width, stageHeight, false);
    cloudRenderer?.setSize(width, stageHeight, false);
    camera.aspect = width / stageHeight;
    const halfFov = THREE.MathUtils.degToRad(original.verticalFov / 2);
    const cover = Math.max(1, camera.aspect / original.aspect);
    camera.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(halfFov) / cover));
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = camera.aspect;
    requestDraw();
  }

  function move(event) {
    if (canvas.hidden) return;
    const bounds = frame.getBoundingClientRect();
    pointerTarget.set((event.clientX - bounds.left) / bounds.width * 2 - 1,
      1 - (event.clientY - bounds.top) / bounds.height * 2);
    if (!pointerActive && pointerStrength < .01) pointer.copy(pointerTarget);
    pointerActive = 1;
    requestDraw();
  }

  canvas.addEventListener('webglcontextlost', () => {
    canvas.hidden = true;
    if (cloudCanvas) cloudCanvas.hidden = true;
    hero.removeAttribute('data-scene');
  }, { once: true });
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  observer.observe(hero);
  resize();
  return { move, release() { pointerActive = 0; }, requestDraw };
}

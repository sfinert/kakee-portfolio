import * as THREE from 'three';

// The Shinjuku reel backdrop as a space: the final still is projected from the original render camera
// onto the rebuilt station geometry. Surfaces the render camera cannot see fall back to a darkened vertex color.
// The plate projected onto the geometry. null = the backdrop still itself (whatever the page shows);
// a path = a separate plate that crossfades in over the still.
const PLATE = 'media/stage/station-space-plate-4k.jpg';
// How far the first scroll carries the camera into the platform, in metres.
const DEPTH = 4;
// The cut that owns the space; elsewhere (the Worlds reel) the same still stays a plain still.
const CUT = 'shinjuku';

const still = document.querySelector('.backdrops [data-work="station"]');
const stage = document.querySelector('#stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const coarse = matchMedia('(pointer: coarse)');
// A file:// page cannot upload its own images to WebGL, so it keeps the still without fetching the data.
const local = location.protocol === 'file:';
// stage.js runs after this module and installs the step hooks, so wait for the document to finish.
const init = () => { if (still && stage?.stepHooks && !local && !reduce.matches && !coarse.matches && innerWidth >= 760) setupStationSpace(still, stage); };
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', init, { once: true });
else setTimeout(init);

// At rest the Shinjuku backdrop is the still. While it is the active work, the first step down (wheel,
// arrow, page down, space) enters the space instead of leaving the cut; the next step down leaves as usual,
// a step up walks back out to the still.
function setupStationSpace(still, stage) {
  const canvas = document.createElement('canvas');
  canvas.className = 'backdrop backdrop--space';
  canvas.setAttribute('aria-hidden', 'true');
  still.after(canvas);
  const cue = document.createElement('p');
  cue.className = 'space-cue';
  cue.setAttribute('aria-hidden', 'true');
  cue.innerHTML = '<i></i><span>Scroll · 공간으로 들어가기</span>';
  stage.append(cue);

  let space;
  let loading = false;
  let failed = false;
  let inside = false;

  function load() {
    if (space || loading || failed) return;
    if (window.STATION_SPACE) return start();
    loading = true;
    const script = document.createElement('script');
    script.src = 'assets/station-space-data.js';
    script.fetchPriority = 'low';
    script.addEventListener('load', start, { once: true });
    script.addEventListener('error', () => { failed = true; }, { once: true });
    document.head.append(script);
  }

  function start() {
    loading = false;
    if (space || failed || !window.STATION_SPACE) return;
    const plate = new Image();
    plate.decoding = 'async';
    plate.addEventListener('load', () => {
      try {
        space = createSpace(window.STATION_SPACE, canvas, plate);
      } catch (error) {
        failed = true;
        console.warn('Station space unavailable:', error);
        return;
      }
      sync();
    }, { once: true });
    // The 4K plate only where the GPU can hold it; otherwise the still itself.
    const probe = document.createElement('canvas').getContext('webgl');
    const fits = probe && probe.getParameter(probe.MAX_TEXTURE_SIZE) >= 4320;
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
    plate.src = still.currentSrc || still.src || still.dataset.src;
    // The 4K plate is not needed for the first paint: it loads when the page is idle and takes over unseen.
    if (fits && PLATE) {
      const upgrade = () => {
        const sharp = new Image();
        sharp.decoding = 'async';
        sharp.addEventListener('load', () => space?.upgrade(sharp), { once: true });
        sharp.src = PLATE;
      };
      if ('requestIdleCallback' in window) requestIdleCallback(upgrade, { timeout: 6000 });
      else setTimeout(upgrade, 3000);
    }
  }

  const active = () => still.classList.contains('is-on') && stage.dataset.cut === CUT;

  function enter() {
    inside = true;
    stage.classList.add('space-inside');
    stage.holdReel?.(true);
    space.setRunning(true);
    space.to(1, 2300);
    canvas.classList.add('is-on');
    sync();
  }
  function leave(walk) {
    if (!inside) return;
    inside = false;
    stage.classList.remove('space-inside');
    stage.holdReel?.(false);
    if (walk) {
      space.to(0, 1600, () => {
        if (!inside) {
          canvas.classList.remove('is-on');
          space.setRunning(false);
        }
      });
    } else {
      canvas.classList.add('is-cut');
      canvas.classList.remove('is-on');
      void canvas.offsetWidth;
      canvas.classList.remove('is-cut');
      space.reset();
      space.setRunning(false);
    }
    sync();
  }

  stage.stepHooks.push(step => {
    if (!space?.ready() || !active() || document.hidden) return false;
    if (step > 0 && !inside) { enter(); return true; }
    if (step < 0 && inside) { leave(true); return true; }
    return false;
  });

  function sync() {
    if (still.getAttribute('src')) load();
    // Any other way off Shinjuku (next cut, another card, a rail button, a hash link) resets the space.
    if (inside && !active()) leave(false);
    cue.classList.toggle('is-on', !!space?.ready() && active() && !inside);
    if (space && inside) space.setRunning(!document.hidden);
  }

  new MutationObserver(sync).observe(still, { attributes: true, attributeFilter: ['class', 'src'] });
  new MutationObserver(sync).observe(stage, { attributes: true, attributeFilter: ['data-cut'] });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    leave(false);
    canvas.remove();
    cue.remove();
    failed = true;
  });
  sync();
}

function decode(base64, Type) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return new Type(bytes.buffer);
}

function rowMajor(values) {
  return new THREE.Matrix4().set(...values);
}

function createSpace(data, canvas, plate) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x0b1214, 1);

  const imageAspect = data.camera.width / data.camera.height;
  const baseWorld = rowMajor(data.camera.world);
  const baseProjection = rowMajor(data.camera.projection);
  const baseView = baseWorld.clone().invert();

  // Render camera = projector: same matrices the still was rendered with.
  const projector = new THREE.Camera();
  projector.matrixAutoUpdate = false;
  projector.matrix.copy(baseWorld);
  projector.updateMatrixWorld(true);
  projector.projectionMatrix.copy(baseProjection);
  projector.projectionMatrixInverse.copy(baseProjection).invert();

  const camera = new THREE.Camera();
  camera.matrixAutoUpdate = false;

  const scene = new THREE.Scene();
  const { min, max } = data.bounds;
  const span = max.map((value, axis) => value - min[axis]);
  const far = 150;
  const projectorPosition = new THREE.Vector3().setFromMatrixPosition(baseWorld);

  const texture = new THREE.Texture(plate);
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  // A mipmapped copy feeds the soft fill for surfaces the render camera never saw.
  // A small copy is enough for a blur, and keeps the 4K plate from being stored twice.
  const small = document.createElement('canvas');
  small.width = 512; small.height = Math.round(512 * plate.naturalHeight / plate.naturalWidth);
  small.getContext('2d').drawImage(plate, 0, 0, small.width, small.height);
  const smearTexture = new THREE.CanvasTexture(small);
  smearTexture.minFilter = THREE.LinearMipmapLinearFilter;
  smearTexture.generateMipmaps = true;
  smearTexture.needsUpdate = true;
  texture.needsUpdate = true;

  const depthTarget = new THREE.WebGLRenderTarget(1440, 956, {
    stencilBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter
  });
  const uniforms = {
    uPlate: { value: texture },
    uSmear: { value: smearTexture },
    uDepth: { value: depthTarget.texture },
    uProj: { value: new THREE.Matrix4().multiplyMatrices(baseProjection, baseView) },
    uProjPos: { value: projectorPosition },
    uFar: { value: far },
    uFog: { value: new THREE.Color(0x0b1214) }
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: `
      attribute vec3 color;
      varying vec3 vWorld;
      varying vec3 vColor;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        vColor = color;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      uniform sampler2D uPlate, uDepth, uSmear;
      uniform mat4 uProj;
      uniform vec3 uProjPos, uFog;
      uniform float uFar;
      varying vec3 vWorld;
      varying vec3 vColor;
      void main() {
        vec4 clip = uProj * vec4(vWorld, 1.);
        vec2 uv = clip.xy / max(clip.w, 1e-4) * .5 + .5;
        vec2 edge = smoothstep(vec2(0.), vec2(.004), uv) * smoothstep(vec2(0.), vec2(.004), 1. - uv);
        float fragDepth = distance(vWorld, uProjPos);
        vec2 packed = texture2D(uDepth, uv).rg;
        float sceneDepth = (packed.r + packed.g / 255.) * uFar;
        float visible = 1. - smoothstep(.02, .09, fragDepth - sceneDepth - fragDepth * .004);
        float weight = step(0., clip.w) * edge.x * edge.y * visible;
        float fog = smoothstep(6., 45., fragDepth);
        // Gaps the still cannot cover: a blurred smear of the same image (same texture feel), toned by the vertex colour.
        vec3 smear = texture2D(uSmear, clamp(uv, 0., 1.), 1.5).rgb;
        vec3 fallback = mix(mix(vColor * .82, smear * .85, .7), uFog, fog * .4);
        gl_FragColor = vec4(mix(fallback, texture2D(uPlate, uv).rgb, weight), 1.);
      }`
  });

  for (const chunk of data.chunks) {
    const quantized = decode(chunk.v, Int16Array);
    const positions = new Float32Array(quantized.length);
    for (let index = 0; index < quantized.length; index++) {
      const axis = index % 3;
      positions[index] = min[axis] + (quantized[index] + 32768) / 65535 * span[axis];
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(decode(chunk.c, Uint8Array), 3, true));
    geometry.setIndex(new THREE.BufferAttribute(decode(chunk.i, Uint16Array), 1));
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  // Distance from the projector, packed into two 8-bit channels, decides which surface owns each plate pixel.
  const occluder = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uProjPos: uniforms.uProjPos, uFar: uniforms.uFar },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      uniform vec3 uProjPos;
      uniform float uFar;
      varying vec3 vWorld;
      void main() {
        float d = clamp(distance(vWorld, uProjPos) / uFar, 0., 1.) * 255.;
        gl_FragColor = vec4(floor(d) / 255., fract(d), 0., 1.);
      }`
  });
  scene.overrideMaterial = occluder;
  renderer.setRenderTarget(depthTarget);
  renderer.setClearColor(0xffffff, 1);
  renderer.clear();
  renderer.render(scene, projector);
  renderer.setRenderTarget(null);
  renderer.setClearColor(0x0b1214, 1);
  scene.overrideMaterial = null;
  occluder.dispose();

  // Where the station has no geometry (the open sky beyond the far platforms), show the still itself,
  // framed like the backdrop; it reads as the distant background while the camera moves.
  const backdrop = new THREE.Scene();
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const coverScale = new THREE.Vector2(1, 1);
  backdrop.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { uPlate: uniforms.uPlate, uScale: { value: coverScale } },
    depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'uniform sampler2D uPlate; uniform vec2 uScale; varying vec2 vNdc; void main() { gl_FragColor = vec4(texture2D(uPlate, vNdc / uScale * .5 + .5).rgb, 1.); }'
  })));
  renderer.autoClear = false;
  function renderFrame() {
    renderer.clear();
    renderer.render(backdrop, flat);
    renderer.clearDepth();
    renderer.render(scene, camera);
  }
  // Motion in the render camera's own frame (metres / radians): an eased dolly into the platform,
  // and pointer parallax that only opens up once inside.
  const SHIFT = new THREE.Vector2(0.14, 0.07);
  const TURN = new THREE.Vector2(0.011, 0.007);
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  let depth = 0;
  let tween = null;
  let running = false;
  let frame = 0;
  let last = 0;
  let width = 0;
  let height = 0;
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  addEventListener('pointermove', event => {
    pointerTarget.set(event.clientX / innerWidth * 2 - 1, event.clientY / innerHeight * 2 - 1);
  }, { passive: true });

  const local = new THREE.Matrix4();
  const rotation = new THREE.Euler();
  const offset = new THREE.Vector3();
  const cover = new THREE.Matrix4();

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    // object-fit: cover at 50% 50%, like the still underneath.
    const aspect = w / h;
    const sx = aspect > imageAspect ? 1 : imageAspect / aspect;
    const sy = aspect > imageAspect ? aspect / imageAspect : 1;
    cover.makeScale(sx, sy, 1);
    coverScale.set(sx, sy);
    camera.projectionMatrix.multiplyMatrices(cover, baseProjection);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }

  function pose() {
    // Parallax grows with depth, so the first frame inside is exactly the still.
    // Parallax opens up with the move but eases back near the deep end, where the still has less to spare.
    const sway = depth * (1 - .35 * depth);
    offset.set(pointer.x * SHIFT.x * sway, -pointer.y * SHIFT.y * sway, -DEPTH * depth);
    rotation.set(pointer.y * TURN.y * sway, -pointer.x * TURN.x * sway, 0);
    local.makeRotationFromEuler(rotation).setPosition(offset);
    camera.matrix.multiplyMatrices(baseWorld, local);
    camera.matrixWorldNeedsUpdate = true;
  }

  function step(now) {
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.duration);
      depth = tween.from + (tween.to - tween.from) * ease(t);
      if (t >= 1) {
        const done = tween.done;
        tween = null;
        done?.();
      }
    }
  }

  function draw(now) {
    frame = 0;
    if (!running) { last = 0; return; }
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60;
    last = now;
    pointer.lerp(pointerTarget, 1 - Math.exp(-dt * 3));
    step(now);
    resize();
    pose();
    renderFrame();
    if (running) frame = requestAnimationFrame(draw);
  }

  // Renders one frame at a given pose (pointer -1..1, depth 0..1); used by the checks.
  function renderPose(px = 0, py = 0, d = 0) {
    pointer.set(px, py);
    pointerTarget.set(px, py);
    tween = null;
    depth = d;
    resize();
    pose();
    renderFrame();
  }
  window.__stationSpace = { renderPose, depth: () => depth };
  resize();
  pose();
  renderFrame();

  return {
    ready: () => true,
    upgrade(image) {
      const sharp = new THREE.Texture(image);
      sharp.minFilter = THREE.LinearFilter;
      sharp.generateMipmaps = false;
      sharp.needsUpdate = true;
      uniforms.uPlate.value = sharp;
    },
    to(target, duration, done) {
      tween = { from: depth, to: target, start: performance.now(), duration, done };
    },
    reset() {
      tween = null;
      depth = 0;
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      if (on && !frame) frame = requestAnimationFrame(draw);
    }
  };
}

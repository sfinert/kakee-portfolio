import * as THREE from 'three';

// The Shinjuku reel backdrop as a space: the final still is projected from the original render camera
// onto the rebuilt station geometry, so at rest it is the still, and a small pointer parallax plus a slow
// dolly reveal depth. Surfaces the render camera cannot see fall back to a darkened vertex color.
const still = document.querySelector('.backdrops [data-work="station"]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const coarse = matchMedia('(pointer: coarse)');
// A file:// page cannot upload its own images to WebGL, so it keeps the still without fetching the data.
const local = location.protocol === 'file:';
if (still && !local && !reduce.matches && !coarse.matches && innerWidth >= 760) setupStationSpace(still);

function setupStationSpace(still) {
  const canvas = document.createElement('canvas');
  canvas.className = 'backdrop backdrop--space';
  canvas.setAttribute('aria-hidden', 'true');
  still.after(canvas);

  let space;
  let loading = false;
  let failed = false;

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
      // A file:// page cannot upload its own images to WebGL; the still stays there.
      try {
        const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        probe.drawImage(plate, 0, 0, 1, 1);
        probe.getImageData(0, 0, 1, 1);
        space = createSpace(window.STATION_SPACE, canvas, plate);
      } catch (error) {
        failed = true;
        console.warn('Station space unavailable:', error);
        return;
      }
      sync();
    }, { once: true });
    plate.src = still.currentSrc || still.src || still.dataset.src;
  }

  function sync() {
    const on = still.classList.contains('is-on');
    if (still.getAttribute('src')) load();
    if (!space) return;
    const wasOn = canvas.classList.contains('is-on');
    if (on && !wasOn) space.activate();
    canvas.classList.toggle('is-cut', still.classList.contains('is-cut'));
    canvas.classList.toggle('is-on', on && space.ready());
    space.setRunning(on && !document.hidden);
  }

  new MutationObserver(sync).observe(still, { attributes: true, attributeFilter: ['class', 'src'] });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    space?.setRunning(false);
    canvas.remove();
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
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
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
  texture.needsUpdate = true;

  const depthTarget = new THREE.WebGLRenderTarget(1440, 956, {
    stencilBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter
  });
  const uniforms = {
    uPlate: { value: texture },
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
      uniform sampler2D uPlate, uDepth;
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
        vec3 fallback = mix(vColor * .82, uFog, fog * .55);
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
  // Motion, in the render camera's own frame (metres / radians).
  const DOLLY = 0.9;
  const DOLLY_TIME = 6.5;
  const SHIFT = new THREE.Vector2(0.14, 0.07);
  const TURN = new THREE.Vector2(0.011, 0.007);
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  let activeAt = performance.now();
  let running = false;
  let frame = 0;
  let last = 0;
  let drawn = false;
  let width = 0;
  let height = 0;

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

  function pose(now) {
    const t = Math.min(1, (now - activeAt) / 1000 / DOLLY_TIME);
    const dolly = DOLLY * (1 - Math.pow(1 - t, 2.2));
    offset.set(pointer.x * SHIFT.x, -pointer.y * SHIFT.y, -dolly);
    rotation.set(pointer.y * TURN.y, -pointer.x * TURN.x, 0);
    local.makeRotationFromEuler(rotation).setPosition(offset);
    camera.matrix.multiplyMatrices(baseWorld, local);
    camera.matrixWorldNeedsUpdate = true;
  }

  function draw(now) {
    frame = 0;
    if (!running) { last = 0; return; }
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60;
    last = now;
    pointer.lerp(pointerTarget, 1 - Math.exp(-dt * 3));
    resize();
    pose(now);
    renderFrame();
    drawn = true;
    frame = requestAnimationFrame(draw);
  }

  // Renders one frame at a given pose (pointer -1..1, dolly progress 0..1); used by the checks.
  function renderPose(px = 0, py = 0, dollyT = 0) {
    pointer.set(px, py);
    pointerTarget.set(px, py);
    resize();
    activeAt = performance.now() - dollyT * DOLLY_TIME * 1000;
    pose(performance.now());
    renderFrame();
    drawn = true;
  }
  window.__stationSpace = { renderPose };

  return {
    ready: () => drawn,
    activate() {
      activeAt = performance.now();
      pointer.copy(pointerTarget);
      renderPose(pointer.x, pointer.y, 0);
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      if (on && !frame) frame = requestAnimationFrame(draw);
    }
  };
}

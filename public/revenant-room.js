// The Revenant corridor for walking into: renders of the empty corridor under each of the film's lights,
// mixed on every frame the way the film's edit mixed them, on the corridor's rendered depth. The figure and
// its afterimages are lifted from the playing film. assets/revenant-room/film.json lists the lights of every
// frame, so it only fits the current cut of media/works/revenant.mp4.
import * as THREE from 'three';

const FW = 128, FH = 72;
const Q = .45 / 65535; // inverse depth is stored as 16-bit integers up to 0.45 / m

const NAMES = [...'ABCDEFGHJKLMNO', 'Basic'];

export async function loadPlates(compact = false, base = 'assets/revenant-room/') {
  const image = src => new Promise((resolve, reject) => {
    const img = new Image(); img.onload = () => img.decode().then(() => resolve(img), reject); // decoded ahead, off the main thread
    img.onerror = () => reject(Error(src)); img.src = base + src;
  });
  const json = async name => { const r = await fetch(base + name); if (!r.ok) throw Error(name + ' ' + r.status); return r.json(); };
  const depths = json('depth.json');
  const bin = async name => new Uint16Array(Uint8Array.from(atob((await depths)[name]), c => c.charCodeAt(0)).buffer);
  const [film, room, figure, mask, floor, ...lights] = await Promise.all([
    json('film.json'), bin('room'), bin('figure'), image('mask.png'), image('floor.png'), ...NAMES.map(n => image((compact ? 'small/' : '') + n + '.jpg'))]);
  return { compact, film, room, figure, mask, floor, lights: Object.fromEntries(NAMES.map((n, i) => [n, lights[i]])) };
}

// Lets the page draw between the heavy steps.
const breathe = () => new Promise(resolve => setTimeout(resolve, 20));

const small = img => {
  const c = document.createElement('canvas'); c.width = FW; c.height = FH;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, FW, FH);
  return x.getImageData(0, 0, FW, FH).data;
};
const texture = img => {
  const t = new THREE.Texture(img); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
};

// A grid whose corners sit at their rendered depth, seen from the film's own camera.
async function depthGrid(q, gw, gh, box, projector, ring) {
  const tan = Math.tan(THREE.MathUtils.degToRad(projector.fov / 2));
  const cols = gw + ring * 2, rows = gh + ring * 2;
  const position = new Float32Array(cols * rows * 3), uv = new Float32Array(cols * rows * 2), index = [];
  const at = (x, y) => q[y * gw + x] * Q;
  const p = new THREE.Vector3();
  const step = 12; // planes are linear in inverse depth, so the outer ring simply continues them
  for (let j = 0; j < rows; j++) { if (j % 60 === 59) await breathe(); for (let i = 0; i < cols; i++) {
    const x = i - ring, y = j - ring, cx = Math.min(gw - 1, Math.max(0, x)), cy = Math.min(gh - 1, Math.max(0, y));
    const ox = (x - cx) * step, oy = (y - cy) * step;
    let inv = at(cx, cy);
    if (ox) inv += (at(cx, cy) - at(cx - Math.sign(ox) * step, cy)) / step * Math.abs(ox);
    if (oy) inv += (at(cx, cy) - at(cx, cy - Math.sign(oy) * step)) / step * Math.abs(oy);
    const u = box[0] + (cx + ox) / (gw - 1) * (box[2] - box[0]), v = 1 - (box[1] + (cy + oy) / (gh - 1) * (box[3] - box[1]));
    const z = 1 / Math.max(.02, inv);
    p.set((u * 2 - 1) * tan * projector.aspect * z, (v * 2 - 1) * tan * z, -z).applyMatrix4(projector.matrixWorld);
    const k = j * cols + i;
    position.set([p.x, p.y, p.z], k * 3); uv.set([u, v], k * 2);
    if (i && j) index.push(k - cols - 1, k - 1, k - cols, k - cols, k - 1, k);
  } }
  let place = position, coord = uv, source = position;
  if (ring) {
    await breathe();
    // Where a near edge hides something further off, what comes into view takes the far side's picture,
    // so the edge stays sharp instead of stretching.
    const P = [], U = [], S = [], kept = [], count = cols * rows, z = k => q[(Math.min(gh - 1, Math.max(0, (k / cols | 0) - ring))) * gw + Math.min(gw - 1, Math.max(0, k % cols - ring))] * Q;
    for (let n = 0; n < index.length; n += 6) {
      const c = index[n], corners = [c, c + 1, c + cols, c + cols + 1], inv = corners.map(z), far = Math.min(...inv), jump = Math.max(...inv) - far;
      if (jump < .008 || 1 / far - 1 / (far + jump) < .6) { for (let m = 0; m < 6; m++) kept.push(index[n + m]); continue; }
      const fresh = corners.map((k, m) => {
        let from = k;
        const low = far + jump / 2, side = m ^ 1, over = m ^ 2, right = m & 1, down = m & 2;
        // Step a little into the far side, clear of the near edge's soft outline.
        if (inv[m] > low) from = inv[side] <= low ? corners[side] + (right ? -3 : 3) : inv[over] <= low ? corners[over] + (down ? -2 : 2) * cols : corners[inv.indexOf(far)];
        else if (inv[side] > low) from = k + (right ? 3 : -3);
        else if (inv[over] > low) from = k + (down ? 2 : -2) * cols;
        for (let a = 0; a < 3; a++) { P.push(position[k * 3 + a]); S.push(position[from * 3 + a]); }
        U.push(uv[from * 2], uv[from * 2 + 1]);
        return count + P.length / 3 - 1;
      });
      kept.push(fresh[0], fresh[2], fresh[1], fresh[1], fresh[2], fresh[3]);
    }
    const join = (a, b) => { const out = new Float32Array(a.length + b.length); out.set(a); out.set(b, a.length); return out; };
    place = join(position, P); coord = join(uv, U); source = join(position, S);
    index.length = 0; for (const k of kept) index.push(k);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(place, 3));
  g.setAttribute('source', new THREE.BufferAttribute(source, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(coord, 2));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(index), 1));
  return g;
}

const COMMON = `
  uniform sampler2D uFilm, uFront, uBack, uBase, uMask, uRest;
  uniform vec4 uLight; // front, back, base brightness and mist, as the edit had them on this frame
  uniform float uZoom;
  vec3 film(vec2 s) { return texture2D(uFilm, (s - .5) * uZoom + .5).rgb; }
  // The same frame without the figure: the edit's own recipe applied to the empty corridor renders.
  vec3 plate(vec2 s) {
    vec3 c = max(max(texture2D(uFront, s).rgb * uLight.x, texture2D(uBack, s).rgb * uLight.y), texture2D(uBase, s).rgb * uLight.z);
    c = 1. - (1. - min(c, 1.)) * (1. - uLight.w);
    return clamp(c + (texture2D(uRest, s).rgb - 128. / 255.) * 2., 0., 1.);
  }`;

export async function createRoom(video, original, origin, orientation, subject, floorY, plates) {
  const { film: data } = plates;
  const projector = new THREE.PerspectiveCamera(original.verticalFov, original.aspect, .3, 60);
  projector.position.copy(origin); projector.quaternion.copy(orientation);
  projector.updateMatrixWorld(); projector.updateProjectionMatrix();

  const filmTexture = new THREE.VideoTexture(video);
  filmTexture.minFilter = filmTexture.magFilter = THREE.LinearFilter; filmTexture.generateMipmaps = false;
  const lights = {};
  for (const [n, img] of Object.entries(plates.lights)) { lights[n] = { texture: texture(img), small: small(img) }; await breathe(); }
  const restData = new Uint8Array(FW * FH * 4).fill(128);
  const rest = new THREE.DataTexture(restData, FW, FH);
  rest.minFilter = rest.magFilter = THREE.LinearFilter; rest.needsUpdate = true;
  const uniforms = {
    uFilm: { value: filmTexture }, uFront: { value: lights.D.texture }, uBack: { value: lights.K.texture }, uBase: { value: lights.Basic.texture },
    uMask: { value: texture(plates.mask) }, uRest: { value: rest }, uLight: { value: new THREE.Vector4(1, 1, 1, 0) }, uZoom: { value: 1 },
    uProj: { value: new THREE.Matrix4().multiplyMatrices(projector.projectionMatrix, projector.matrixWorldInverse) },
    uFloor: { value: floorY }, uPaint: { value: texture(plates.floor) }, uFigureZ: { value: subject.center[2] }
  };

  const scene = new THREE.Scene();
  // Phones take every second corner of the grid.
  let grid = plates.room, gw = 641, gh = 361;
  if (plates.compact) {
    grid = new Uint16Array(321 * 181);
    for (let y = 0; y < 181; y++) for (let x = 0; x < 321; x++) grid[y * 321 + x] = plates.room[y * 2 * 641 + x * 2];
    gw = 321; gh = 181;
  }
  const roomGrid = await depthGrid(grid, gw, gh, [0, 0, 1, 1], projector, 1);
  // Floor and the rest are drawn separately, so each part only carries its own triangles.
  const part = keep => {
    const all = roomGrid.index.array, y = roomGrid.attributes.position.array, own = [];
    for (let n = 0; n < all.length; n += 3) if (keep(Math.min(y[all[n] * 3 + 1], y[all[n + 1] * 3 + 1], y[all[n + 2] * 3 + 1]), Math.max(y[all[n] * 3 + 1], y[all[n + 1] * 3 + 1], y[all[n + 2] * 3 + 1]))) own.push(all[n], all[n + 1], all[n + 2]);
    const g = new THREE.BufferGeometry();
    for (const name in roomGrid.attributes) g.setAttribute(name, roomGrid.attributes[name]);
    return g.setIndex(new THREE.BufferAttribute(new Uint32Array(own), 1));
  };
  await breathe();
  const floorPart = part(low => low < floorY + .04);
  await breathe();
  const upperPart = part((low, high) => high > floorY + .02);
  await breathe();
  const FLOOR = `
    uniform mat4 uProj; uniform float uFloor, uFigureZ; uniform sampler2D uPaint;
    varying vec2 vUv; varying vec3 vWorld, vSource;
    vec2 seen(vec3 p) { vec4 q = uProj * vec4(p, 1.); return q.xy / q.w * .5 + .5; }
    vec3 empty(vec2 s) { return mix(film(s), plate(s), texture2D(uMask, s).g); }
    // The figure's reflection: look through the floor at the upside-down figure standing below it.
    vec3 mirroredFigure() {
      vec3 ray = vWorld - cameraPosition;
      vec2 r = seen(cameraPosition + ray * ((uFigureZ - cameraPosition.z) / ray.z));
      return (film(r) - plate(r)) * texture2D(uMask, r).b;
    }`;
  const surface = (order, vertex, fragment, options) => {
    const mesh = new THREE.Mesh(order === -3 ? floorPart : upperPart, new THREE.ShaderMaterial({
      uniforms, side: THREE.DoubleSide, ...options,
      vertexShader: `attribute vec3 source; uniform float uFloor; varying vec2 vUv; varying vec3 vWorld, vSource;
        void main() { vUv = uv; vWorld = position; vSource = source; ${vertex} gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.); }`,
      fragmentShader: COMMON + FLOOR + `void main() { ${fragment} }`
    }));
    mesh.renderOrder = order; mesh.frustumCulled = false; scene.add(mesh);
  };
  // 1. The floor as a flat picture, only where the mirror below has nothing to show.
  surface(-3, '', `
    if (vWorld.y > uFloor + .04) discard;
    gl_FragColor = vec4(empty(clamp(vUv, vec2(.001), vec2(.999))) + mirroredFigure(), 1.);`, { depthTest: false, depthWrite: false });
  // 2. The corridor upside down below the floor, wearing its reflection as the film's camera saw it.
  //    Reflections then stand under what they reflect, while the floor's own texture stays on the floor.
  surface(-2, 'vWorld.y = 2. * uFloor - position.y; vSource.y = 2. * uFloor - source.y;', `
    if (vWorld.y > uFloor - .02) discard;
    vec2 s = seen(vSource);
    if (s.x < .001 || s.x > .999 || s.y < .001 || s.y > .999 || texture2D(uPaint, s).g < .5) discard;
    vec3 ray = vWorld - cameraPosition;
    vec3 spot = cameraPosition + ray * ((uFloor - cameraPosition.y) / ray.y);
    vec2 here = clamp(seen(spot), vec2(.001), vec2(.999));
    float paint = pow(max(texture2D(uPaint, here).r, .1) / max(texture2D(uPaint, s).r, .1), .6 * (1. - smoothstep(4., 9., distance(spot, cameraPosition)))); // fog hides it further off
    gl_FragColor = vec4(empty(s) * paint + mirroredFigure(), 1.);`);
  // 3. Walls, doors and ceiling.
  surface(-1, '', `
    if (vWorld.y < uFloor + .02) discard;
    gl_FragColor = vec4(empty(clamp(vUv, vec2(.001), vec2(.999))), 1.);`);

  const figure = new THREE.Mesh(await depthGrid(plates.figure, 135, 81, data.figureBox, projector, 0), new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: COMMON + `
      uniform sampler2D uPaint;
      varying vec2 vUv;
      void main() {
        // Everything the edit added around the figure (its afterimages too) comes along with it:
        // darker than the empty corridor becomes opacity, brighter becomes light.
        vec3 f = film(vUv), p = plate(vUv), dark = (p - f) / max(p, vec3(.02));
        float near = texture2D(uPaint, vUv).b;
        float a = max(texture2D(uMask, vUv).r, clamp(max(dark.r, max(dark.g, dark.b)), 0., 1.));
        gl_FragColor = vec4(max(f - (1. - a) * p, 0.) * near, a * near);
      }`
  }));
  figure.renderOrder = 1; figure.frustumCulled = false;
  scene.add(figure);

  // What the recipe misses (bloom, grain, grading) is small and soft: measured around the figure on each
  // frame and carried smoothly across it.
  const reader = document.createElement('canvas'); reader.width = FW; reader.height = FH;
  const context = reader.getContext('2d', { willReadFrequently: true });
  const maskSmall = small(plates.mask);
  const keep = new Float32Array(FW * FH);
  for (let k = 0; k < keep.length; k++) keep[k] = maskSmall[k * 4 + 1] > 6 ? 0 : 1;
  const LEVELS = [[FW, FH]]; while (LEVELS.at(-1)[0] > 1 || LEVELS.at(-1)[1] > 1) LEVELS.push(LEVELS.at(-1).map(n => Math.ceil(n / 2)));
  const pyramid = LEVELS.map(([w, h]) => ({ w, h, c: new Float32Array(w * h * 3), k: new Float32Array(w * h) }));

  let px;
  const recipe = index => ({
    front: lights[NAMES[Math.max(0, data.front[index])]], back: lights[NAMES[Math.max(0, data.back[index])]], w: data.w[index].map(v => v / 200),
    zoom: 1 + .05 * (1 - Math.cos((index / 60 - 7.76) / 25 * 2 * Math.PI)) // the edit's slow push
  });
  // How far a frame's lights are from the picture, on a sprinkling of points.
  function distanceTo({ front, back, w, zoom }) {
    const base = lights.Basic.small; let sum = 0;
    for (let k = 5; k < keep.length; k += 23) {
      if (!keep[k]) continue;
      const x = k % FW, y = (k / FW) | 0;
      const fx = Math.min(FW - 1, Math.max(0, Math.round((x + .5 - FW / 2) * zoom + FW / 2 - .5)));
      const fy = Math.min(FH - 1, Math.max(0, Math.round((y + .5 - FH / 2) * zoom + FH / 2 - .5)));
      const m = Math.min(255, Math.max(front.small[k * 4 + 1] * w[0], back.small[k * 4 + 1] * w[1], base[k * 4 + 1] * w[2]));
      sum += Math.abs(px[(fy * FW + fx) * 4 + 1] - (255 - (255 - m) * (1 - w[3])));
    }
    return sum;
  }

  function refreshRest(front, back, w) {
    const z = uniforms.uZoom.value;
    const base = lights.Basic.small, top = pyramid[0];
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) {
      const k = y * FW + x;
      top.k[k] = keep[k];
      if (!keep[k]) continue;
      const fx = Math.min(FW - 1, Math.max(0, Math.round((x + .5 - FW / 2) * z + FW / 2 - .5)));
      const fy = Math.min(FH - 1, Math.max(0, Math.round((y + .5 - FH / 2) * z + FH / 2 - .5)));
      const f = (fy * FW + fx) * 4;
      for (let c = 0; c < 3; c++) {
        const m = Math.min(255, Math.max(front[k * 4 + c] * w[0], back[k * 4 + c] * w[1], base[k * 4 + c] * w[2]));
        top.c[k * 3 + c] = px[f + c] - (255 - (255 - m) * (1 - w[3]));
      }
    }
    for (let l = 1; l < pyramid.length; l++) {
      const a = pyramid[l - 1], b = pyramid[l];
      b.c.fill(0); b.k.fill(0);
      for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
        const i = y * a.w + x, o = (y >> 1) * b.w + (x >> 1), k = a.k[i];
        if (!k) continue;
        b.k[o] += k; for (let c = 0; c < 3; c++) b.c[o * 3 + c] += a.c[i * 3 + c] * k;
      }
      for (let o = 0; o < b.k.length; o++) if (b.k[o]) { for (let c = 0; c < 3; c++) b.c[o * 3 + c] /= b.k[o]; b.k[o] = Math.min(1, b.k[o]); }
    }
    for (let l = pyramid.length - 2; l >= 0; l--) {
      const a = pyramid[l], b = pyramid[l + 1];
      for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
        const i = y * a.w + x, k = a.k[i];
        if (k >= 1) continue;
        const u = Math.min(b.w - 1, Math.max(0, (x + .5) / 2 - .5)), v = Math.min(b.h - 1, Math.max(0, (y + .5) / 2 - .5));
        const x0 = u | 0, y0 = v | 0, x1 = Math.min(b.w - 1, x0 + 1), y1 = Math.min(b.h - 1, y0 + 1), tx = u - x0, ty = v - y0;
        for (let c = 0; c < 3; c++) {
          const g = (xx, yy) => b.c[(yy * b.w + xx) * 3 + c];
          const value = (g(x0, y0) * (1 - tx) + g(x1, y0) * tx) * (1 - ty) + (g(x0, y1) * (1 - tx) + g(x1, y1) * tx) * ty;
          a.c[i * 3 + c] = a.c[i * 3 + c] * k + value * (1 - k);
        }
      }
    }
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) {
      const i = y * FW + x, o = ((FH - 1 - y) * FW + x) * 4;
      for (let c = 0; c < 3; c++) restData[o + c] = Math.max(0, Math.min(255, Math.round(top.c[i * 3 + c] / 2 + 128)));
      restData[o + 3] = 255;
    }
    rest.needsUpdate = true;
  }

  // Picture and lights are taken together for the exact frame on screen, so a flash never runs ahead of the other.
  function take(time) {
    if (video.readyState < 2) return;
    const index = Math.max(0, Math.min(data.w.length - 1, Math.round(time * 60)));
    filmTexture.needsUpdate = true; api.upload?.(filmTexture); // now, not at the next draw: the player may have moved on by then
    context.drawImage(video, 0, 0, FW, FH); px = context.getImageData(0, 0, FW, FH).data;
    // The player's clock can be a frame or two off the picture it hands over. Trust the picture.
    let best = recipe(index), least = distanceTo(best) * .97;
    for (const step of [-1, 1, -2, 2]) {
      if (!data.w[index + step]) continue;
      const other = recipe(index + step), d = distanceTo(other);
      if (d < least) { least = d; best = other; }
    }
    const { front, back, w } = best;
    uniforms.uFront.value = front.texture; uniforms.uBack.value = back.texture;
    uniforms.uLight.value.fromArray(w);
    uniforms.uZoom.value = best.zoom;
    refreshRest(front.small, back.small, w);
  }
  const api = { active: false };
  let last = -1;
  if ('requestVideoFrameCallback' in video) {
    const tick = (now, frame) => { last = frame.mediaTime; if (api.active) take(last); video.requestVideoFrameCallback(tick); };
    video.requestVideoFrameCallback(tick);
  }
  // A jump in the song does not always report its frame, so take that one by hand.
  video.addEventListener('seeked', () => { last = video.currentTime; if (api.active) take(last); });
  take(video.currentTime);
  return Object.assign(api, {
    scene, uniforms, textures: [...Object.values(lights).map(l => l.texture), uniforms.uMask.value, uniforms.uPaint.value],
    // Only works while the corridor is in view: on the first screen the film plays by itself.
    update(active) {
      const woke = active && !api.active;
      api.active = active;
      if (active && (woke || (!('requestVideoFrameCallback' in video) && video.currentTime !== last))) take(last = video.currentTime);
      return active ? uniforms.uZoom.value : 0;
    }
  });
}

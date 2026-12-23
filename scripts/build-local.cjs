const fs = require('node:fs');
const path = require('node:path');
const esbuild = process.platform === 'win32' && process.arch === 'x64'
  ? require('./vendor/esbuild')
  : require('esbuild');
// Work pages first, so the direct-open copies below are made from the fresh ones.
require('./work-pages/build.cjs');
const root = path.resolve(__dirname, '..');
const publicRoot = path.join(root, 'public');
for (const [source, output] of [['index.html', 'OPEN-PORTFOLIO.html'], ['works.html', 'OPEN-WORKS.html'], ['cv.html', 'OPEN-CV.html']]) {
  const html = fs.readFileSync(path.join(publicRoot, source), 'utf8');
  const portable = html
    .replace(/\s*<script type="importmap">.*?<\/script>/, '')
    .replace(/\s*<script type="module" src="main.js"><\/script>/, '\n  <script defer src="app-local.js"></script>')
    .replace(/\s*<script type="module" src="(?:hero-field|station-space|classroom-space|stage).js"><\/script>/g, '')
    .replaceAll('href="index.html', 'href="OPEN-PORTFOLIO.html')
    .replaceAll('href="works.html', 'href="OPEN-WORKS.html')
    .replaceAll('href="cv.html', 'href="OPEN-CV.html')
    .replace(/href="work\/([\w-]+\.html)/g, 'href="work/OPEN-$1');
  fs.writeFileSync(path.join(publicRoot, output), portable);
}
// Work pages are plain scripts, so they open from disk as they are; only their links back
// to the module-based home and Work pages are pointed at the direct-open copies.
const workRoot = path.join(publicRoot, 'work');
for (const name of fs.readdirSync(workRoot).filter(name => name.endsWith('.html') && !name.startsWith('OPEN-'))) {
  const html = fs.readFileSync(path.join(workRoot, name), 'utf8')
    .replace(/\s*<script type="importmap">.*?<\/script>/, '')
    .replace('<script type="module" src="work-viewer.js"></script>', '<script defer src="work-viewer-local.js"></script>')
    .replace(/href="(?!https?:|\.\.\/|#)([\w-]+\.html)/g, 'href="OPEN-$1')
    .replaceAll('href="../index.html', 'href="../OPEN-PORTFOLIO.html')
    .replaceAll('href="../works.html', 'href="../OPEN-WORKS.html')
    .replaceAll('href="../cv.html', 'href="../OPEN-CV.html');
  fs.writeFileSync(path.join(workRoot, 'OPEN-' + name), html);
}
fs.writeFileSync(path.join(root, 'OPEN-PORTFOLIO.html'), '<!doctype html><html lang="ko"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=public/OPEN-PORTFOLIO.html"><title>Kakee 포트폴리오 열기</title><a href="public/OPEN-PORTFOLIO.html">포트폴리오 열기</a></html>');
const modelRoot = path.join(root, 'models');
// Without models/ (a fresh clone), the published scrambled copies are left as they are.
const models = fs.existsSync(modelRoot) ? fs.readdirSync(modelRoot).filter(name => name.endsWith('.glb')).sort() : [];
// Raw GLBs stay in the git-ignored models/ folder; only scrambled copies are published.
function scramble(bytes, name) {
  let seed = 0x811c9dc5;
  for (const char of 'kakee:' + name) seed = Math.imul(seed ^ char.charCodeAt(0), 0x01000193) >>> 0;
  let state = seed || 1;
  for (let index = 0; index < bytes.length; index++) {
    if ((index & 3) === 0) {
      state ^= state << 13; state >>>= 0;
      state ^= state >>> 17;
      state ^= state << 5; state >>>= 0;
    }
    bytes[index] ^= (state >>> ((index & 3) * 8)) & 255;
  }
  return bytes;
}
for (const name of models) {
  const url = 'assets/' + name;
  const base = name.replace(/\.glb$/, '');
  const bytes = scramble(fs.readFileSync(path.join(modelRoot, name)), base);
  fs.writeFileSync(path.join(publicRoot, 'assets', base + '.kmd'), bytes);
  const wrapper = 'window.KAKEE_VIEWPORT_ASSETS ??= {};\nwindow.KAKEE_VIEWPORT_ASSETS[' + JSON.stringify(url) + '] = ' + JSON.stringify(bytes.toString('base64')) + ';\n';
  fs.writeFileSync(path.join(publicRoot, 'assets', base + '-pack.js'), wrapper);
}
esbuild.buildSync({
  stdin: { contents: "import './main.js'; import './hero-field.js'; import './station-space.js'; import './classroom-space.js'; import './stage.js';", resolveDir: publicRoot },
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: true,
  alias: { three: path.join(publicRoot, 'vendor/three.module.js') },
  outfile: path.join(publicRoot, 'app-local.js')
});
// The work pages' 3D viewer as one classic script for the direct-open copies.
esbuild.buildSync({
  entryPoints: [path.join(workRoot, 'work-viewer.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  minify: true,
  alias: { three: path.join(publicRoot, 'vendor/three.module.js') },
  outfile: path.join(workRoot, 'work-viewer-local.js')
});
console.log('Built direct-open HTML, classic JavaScript bundle, and local viewport assets.');

import { existsSync, lstatSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Public output is deliberately assembled from this allowlist. Repository
// history, internal review notes and legacy website files must not be served.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist');
const marker = '<!-- GLOBAL_MAP -->';
const requiredAssets = [
  'assets/global.css',
  'assets/global.js',
  'assets/global-map.css',
  'assets/global-map.js',
  'assets/shipment-planner.css',
  'assets/shipment-planner.js',
  'assets/precision.css',
  'assets/precision.js',
  'assets/visuals/road-freight-v2.webp',
  'assets/visuals/port-freight-v2.webp',
  'assets/world-countries.json',
  'assets/fonts/LICENSES.txt',
  'assets/flex-official-logo.svg',
  'favicon.svg',
  'assets/photo-sources/wh36-panorama.jpg',
  'assets/photo-sources/wh36-high-racking.jpg',
  'assets/photo-sources/wh36-general.jpg',
];

function requireRegularFile(path) {
  const absolute = join(root, path);
  if (!existsSync(absolute) || !lstatSync(absolute).isFile()) {
    throw new Error(`Required regular source file is missing: ${path}`);
  }
  return absolute;
}

function fontAssets(directory = join(root, 'assets/fonts')) {
  if (!existsSync(directory)) return [];
  if (!lstatSync(directory).isDirectory()) throw new Error('assets/fonts must be a real directory.');
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Symbolic links are not allowed in public font assets.');
    if (entry.isDirectory()) return fontAssets(absolute);
    if (!entry.isFile()) return [];
    if (!['.woff2', '.woff'].includes(extname(entry.name).toLowerCase())) return [];
    return [relative(root, absolute)];
  });
}

let html = readFileSync(requireRegularFile('index.html'), 'utf8');
if (html.split(marker).length !== 2) throw new Error('index.html must contain exactly one GLOBAL_MAP marker.');
const map = readFileSync(requireRegularFile('partials/global-map.html'), 'utf8');
if (!map.trim()) throw new Error('The global map partial is empty.');
html = html.replace(marker, () => map);
const plannerMarker = '<!-- SHIPMENT_PLANNER -->';
if (html.split(plannerMarker).length !== 2) throw new Error('index.html must contain exactly one SHIPMENT_PLANNER marker.');
const planner = readFileSync(requireRegularFile('partials/shipment-planner.html'), 'utf8');
if (!planner.trim()) throw new Error('The shipment planner partial is empty.');
html = html.replace(plannerMarker, () => planner);
if (!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
  throw new Error('The concept homepage must explicitly declare noindex.');
}
const assets = [...requiredAssets, ...fontAssets()];
assets.forEach(requireRegularFile);
const review = existsSync(join(root, 'review.html'))
  ? readFileSync(requireRegularFile('review.html'), 'utf8')
  : null;

// Build in a temporary directory so a missing source leaves the last good
// output intact. Only a successful build replaces dist.
const staging = mkdtempSync(join(root, '.global-build-'));
try {
  writeFileSync(join(staging, 'index.html'), html);
  if (review !== null) writeFileSync(join(staging, 'review.html'), review);
  writeFileSync(join(staging, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  for (const asset of assets) {
    const target = join(staging, asset);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, asset), target);
  }
  if (existsSync(output)) {
    if (!lstatSync(output).isDirectory()) throw new Error('dist must be a real build directory.');
    rmSync(output, { recursive: true });
  }
  renameSync(staging, output);
  console.log(`FLEX_GLOBAL_BUILD_OK ${JSON.stringify({ pages: review === null ? 1 : 2, assets: assets.length, output: 'dist', map: 'included', indexing: 'disabled' })}`);
} finally {
  if (existsSync(staging)) rmSync(staging, { recursive: true });
}

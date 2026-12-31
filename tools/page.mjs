// Serves the repo on a free port and opens one page in Chromium on the real GPU. Used by the bench and review scripts.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
export const ROOT = path.resolve(import.meta.dirname, '..');
const { chromium } = createRequire(path.join(ROOT, 'shared/test-harness/package.json'))('playwright');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm', '.bin': 'application/octet-stream' };
export async function serve(root = ROOT, port = 0) {
  const s = http.createServer((q, r) => {
    const p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const f = p.endsWith(path.sep) ? path.join(p, 'index.html') : p;
    if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => s.listen(port, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() };
}
export const GPU = ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--disable-gpu-vsync', '--disable-frame-rate-limit'];
export async function open(url, { width = 1920, height = 1080, dpr = 1, gpu = true, mobile = false, reducedMotion } = {}) {
  const browser = await chromium.launch({ headless: true, channel: gpu ? 'chromium' : undefined, args: gpu ? GPU : [] });
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, hasTouch: mobile, isMobile: mobile, reducedMotion });
  const page = await ctx.newPage(); const logs = [], outside = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall due to ReadPixels/.test(m.text())) logs.push(m.type() + ': ' + m.text().slice(0, 1800)); });
  page.on('pageerror', (e) => logs.push('pageerror: ' + (e.stack || e).toString().slice(0, 1800)));
  page.on('request', (r) => { if (!r.url().startsWith(new URL(url).origin) && !/^(data|blob):/.test(r.url())) outside.push(r.url()); });
  await page.goto(url);
  return { browser, page, logs, outside };
}

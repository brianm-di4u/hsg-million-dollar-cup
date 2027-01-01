// Turns a film clip into time-stamped stills and one contact sheet, so that a reviewer who cannot open the file still sees every moment.
//   node tests/review/frames.mjs <out folder> <clip> [from=0] [to=end] [fps=4] [width=480] [cols=6] [sheet=1] [-- <clip> ...]
// Decoding is done by the installed Edge or Chrome, which know more formats than the test browser.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module';
import { ROOT } from '../../tools/page.mjs';
const { chromium } = createRequire(path.join(ROOT, 'shared/test-harness/package.json'))('playwright');
const [out, ...rest] = process.argv.slice(2), jobs = [[]]; for (const a of rest) a === '--' ? jobs.push([]) : jobs.at(-1).push(a);
const files = jobs.map((j) => path.resolve(j[0])), s = http.createServer((q, r) => { // answers byte ranges, without which a video cannot be searched
  const n = new URL(q.url, 'http://x').pathname.slice(1); if (n === '') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<video muted preload=auto></video><canvas></canvas>'); } const f = files[+n]; if (!f) { r.writeHead(404); return r.end(); }
  const size = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = m ? +m[1] : 0, b = m && m[2] ? +m[2] : size - 1, type = { '.mp4': 'video/mp4', '.webm': 'video/webm', '.ogv': 'video/ogg', '.mov': 'video/quicktime' }[path.extname(f)] || 'application/octet-stream';
  r.writeHead(m ? 206 : 200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': b - a + 1, ...(m && { 'content-range': `bytes ${a}-${b}/${size}` }) }); fs.createReadStream(f, { start: a, end: b }).pipe(r);
}); await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
let browser; for (const channel of ['msedge', 'chrome']) try { browser = await chromium.launch({ headless: true, channel }); break; } catch { /* try the next one */ } if (!browser) throw new Error('neither Edge nor Chrome is installed');
fs.mkdirSync(out, { recursive: true }); const page = await browser.newPage(); await page.goto(`http://127.0.0.1:${s.address().port}/`);
for (const [k, [file, ...opt]] of jobs.entries()) {
  const o = { from: 0, to: 1e9, fps: 4, width: 480, cols: 6, sheet: 1, stills: 0, ...Object.fromEntries(opt.map((x) => { const [a, b] = x.split('='); return [a, +b]; })) }, name = path.basename(file).replace(/\.\w+$/, '');
  try {
    const r = await page.evaluate(async ({ k, o }) => {
      const v = document.querySelector('video'), c = document.querySelector('canvas'), g = c.getContext('2d'), on = (e) => new Promise((ok, no) => { v.addEventListener(e, ok, { once: true }); v.addEventListener('error', () => no(new Error('cannot play: ' + v.error?.message)), { once: true }); setTimeout(() => no(new Error('no answer to ' + e)), 15000); });
      const l = on('loadeddata'); v.src = '/' + k; await l; const end = Math.min(o.to, v.duration - 0.02), n = Math.max(1, Math.floor((end - o.from) * o.fps) + 1), w = o.width, h = Math.round(w * v.videoHeight / v.videoWidth), stills = [];
      c.width = w * Math.min(o.cols, n); c.height = h * Math.ceil(n / o.cols); const one = Object.assign(document.createElement('canvas'), { width: w, height: h }), q = one.getContext('2d');
      for (let i = 0; i < n; i++) { const t = o.from + i / o.fps, d = on('seeked'); v.currentTime = t; await d; q.drawImage(v, 0, 0, w, h); q.font = '600 ' + Math.round(w / 22) + 'px sans-serif'; q.fillStyle = '#000a'; q.fillRect(0, 0, w / 5, w / 16); q.fillStyle = '#fff'; q.fillText(t.toFixed(2) + ' s', w / 60, w / 22); g.drawImage(one, (i % o.cols) * w, Math.floor(i / o.cols) * h); if (o.stills) stills.push([t, one.toDataURL('image/jpeg', 0.9)]); }
      return { size: `${v.videoWidth}x${v.videoHeight}`, length: v.duration, n, sheet: o.sheet ? c.toDataURL('image/jpeg', 0.85) : 0, stills };
    }, { k, o });
    const save = (f, u) => fs.writeFileSync(path.join(out, f), Buffer.from(u.split(',')[1], 'base64')); if (r.sheet) save(name + '.jpg', r.sheet); for (const [t, u] of r.stills) save(`${name}_${t.toFixed(3).padStart(7, '0')}.jpg`, u); console.log(name, r.size, r.length.toFixed(2) + ' s', r.n + ' stills');
  } catch (e) { console.log(name, 'FAILED', e.message.split('\n')[0]); }
}
await browser.close(); s.close();

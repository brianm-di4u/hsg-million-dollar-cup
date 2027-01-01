// Follows one action tick by tick on one quality level: node tests/bench/trace.mjs <quality> <drop|stir|pour> [every]. For each: lowest and highest point of the surface (mm) and where, fastest flow (m/s), mean height on rings of 15, 30, 45 and 50 mm, volume.
import { build } from 'esbuild'; import path from 'node:path'; import { serve, open, ROOT } from '../../tools/page.mjs';
const [, , q = 'medium', what = 'drop', every = '6'] = process.argv, dir = path.join(ROOT, 'tests/bench');
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page, logs } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 480, height: 270 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 90000 }); if (await page.evaluate('window.ready') === 'fail') throw new Error('load failed');
  for (const w of what.split(',')) console.log(w + ' on ' + q + '\n' + await page.evaluate(([w, every]) => {
    const s = () => app.sim, rows = []; const ring = (e, f, r) => { let t = 0, lo = 1e9, hi = -1e9; for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, x = Math.min(f.N - 1, Math.max(0, Math.floor((r * Math.cos(a) / (f.N * f.h) + 0.5) * f.N))), z = Math.min(f.N - 1, Math.max(0, Math.floor((r * Math.sin(a) / (f.N * f.h) + 0.5) * f.N))), h = (e[(z * f.N + x) * 4] - f.E0) * f.h * 1000; t += h / 48; lo = Math.min(lo, h); hi = Math.max(hi, h); } return t.toFixed(2) + ' (' + lo.toFixed(2) + ' to ' + hi.toFixed(2) + ')'; };
    const tell = (n) => { const d = s().drink, f = d.flow, m = d.measure(), g = d.g; g.begin(); const e = g.read(f.surf); g.end(); rows.push(String(n).padStart(4) + `  low ${m.low.toFixed(2)} at ${m.at}  high ${m.high.toFixed(2)}  fast ${m.top.toFixed(2)}  rings ` + [0.015, 0.030, 0.045, 0.050].map((r) => ring(e, f, r)).join(', ') + `  hits ${f.hits.length} calm ${f.calm} vol ${(f.volume || 0).toFixed(1)}`); };
    fresh(); s().rnd = () => 0.3; play(2); tell('rest'); const n = 130; if (w === 'drop') s().tap(0, 0.004);
    for (let i = 0; i < n; i++) { if (w === 'stir' && i < 120) { const a = i / 5, k = 0.030 * Math.min(1, i / 30); s().stirTo(k * Math.cos(a), k * Math.sin(a)); } if (w === 'stir' && i === 120) s().stirEnd(); if (w === 'pour') s().pourAt(0.012, -0.004, i < 100); play(1); if (i % every === 0) tell(i); } return rows.join('\n'); }, [w, Number(every)]));
  console.log(logs.filter((l) => !/404/.test(l)).slice(0, 3).join('\n'));
} catch (e) { console.log('FAILED', e.message.slice(0, 500)); process.exitCode = 1; } finally { await browser.close(); sv.close(); }

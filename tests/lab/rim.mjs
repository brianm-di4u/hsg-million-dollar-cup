// Does the coffee keep its looks while nothing moves? The colour of its edge at the wall, after changing one thing at a time. node tests/lab/rim.mjs [quality]
import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', dir = path.join(ROOT, 'tests/bench'), shots = path.join(ROOT, 'screenshots/rim'); fs.mkdirSync(shots, { recursive: true });
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page, logs } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 1280, height: 720 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 90000 });
  const r = await page.evaluate(async () => {
    const S = app.stage, out = [], c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), V = document.getElementById('c'); app.orbit.drift = 0; app.paused = true; app.stop?.(); app.resize();
    const mean = (a, b, w, h) => { const d = x.getImageData(Math.round(a * c.width), Math.round(b * c.height), Math.round(w * c.width), Math.round(h * c.height)).data, s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k]; return s.map((v) => (v / (d.length / 4)).toFixed(1)).join('/'); };
    const light = () => { const D = S.sim.drink, g = D.g, GN = Math.round(D.glow.w / 8), px = (i, j, l) => [...g.read(D.glow, i + GN * (l & 7), j + GN * (l >> 3), 1, 1)].map((v) => v.toFixed(4)).join(' '); return GN > 0 ? `glow at the wall ${px(Math.round(GN * 0.055), GN >> 1, 1)}, middle ${px(GN >> 1, GN >> 1, 1)}` : ''; };
    const note = (name, keep) => { c.width = V.width; c.height = V.height; S.frame(0, false); x.drawImage(V, 0, 0); let l = ''; try { l = light(); } catch (e) { l = e.message; } S.renderer.resetState(); out.push([`${name}: left ${mean(0.392, 0.365, 0.010, 0.030)}, back ${mean(0.47, 0.322, 0.06, 0.012)}, right ${mean(0.588, 0.365, 0.008, 0.03)}; ${l}`, keep ? c.toDataURL('image/png') : null]); };
    const run = (n, dt = 1 / 60, move = false) => { for (let i = 0; i < n; i++) S.frame(dt, move); };
    run(30); note('start', 1); run(120); note('2 s, only the picture runs'); run(480); note('10 s, only the picture runs', 1);
    { const a = S.liquid.material; S.liquid.material = S.early; run(70); note('the early drink', 1); S.liquid.material = a; run(70); note('the full drink again'); }
    S.sim.drink.fresh = true; run(70); note('light solved afresh'); S.on.wind = false; S.sync(); run(70); note('no breeze'); S.on.steam = false; S.sync(); run(70); note('no steam'); S.on.steam = true; S.on.wind = true; S.sync();
    run(120, 1 / 60, true); note('2 s with the liquid', 1); run(480, 1 / 60, true); note('10 s with the liquid', 1); run(480, 1 / 60, true); note('18 s with the liquid'); S.sim.reset(); run(5, 1 / 60, true); note('fresh cup, 5 pictures'); run(25, 1 / 60, true); note('fresh cup, 30 pictures'); run(60, 1 / 60, true); note('fresh cup, 90 pictures', 1); return out;
  });
  r.forEach(([t, p], i) => { console.log(t); if (p) fs.writeFileSync(path.join(shots, `${i}.png`), Buffer.from(p.split(',')[1], 'base64')); });
} catch (e) { console.log('FAILED', e.message.slice(0, 600)); process.exitCode = 1; } finally { if (logs.length) console.log(logs.slice(0, 3).join('\n').slice(0, 800)); await browser.close(); sv.close(); }

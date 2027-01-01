// How brown does espresso turn the milk? Pours as long as the page's own button does, prints how much coffee there is at each depth, and compares the colour of the
// surface with the same amount stirred in evenly. By calculation (optics-rendering.md) 54 ml of espresso in this cup of whole milk look like #B89D76 beside milk of #F0E8DA.
// node tests/bench/latte.mjs [quality]   Saves screenshots/look/latte-*.png
import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', dir = path.join(ROOT, 'tests/bench'), out = path.join(ROOT, 'screenshots/look'); fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page, logs } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 1280, height: 720 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 60000 }); if (await page.evaluate('window.ready') === 'fail') throw new Error('load failed');
  await page.evaluate(() => {
    window.tint = () => { eye([0.05, 0.29, 0.19], [0, 0.066, 0.002]); app.sim.bubbles.n = 0; draw(16); const c = document.createElement('canvas'); c.width = 64; c.height = 36; draw(1); const x = c.getContext('2d'); x.drawImage(document.getElementById('c'), 560, 380, 200, 90, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data, m = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) m[k] += d[i + k] / (d.length / 4); return '#' + m.map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''); };
    window.depth = () => { const d = app.sim.drink, { n, l } = d.D, a = d.g.read(d.dye.r), r = [], h = (t) => 58 * (Math.exp(2.2 * t) - 1) / (Math.exp(2.2) - 1); for (let j = 0; j < l; j++) { let s = 0, c = 0; for (let z = 0; z < n; z += 4) for (let x = 0; x < n; x += 4) if (Math.hypot(x - n / 2, z - n / 2) < 0.30 * n) { s += a[4 * (((j >> 3) * n + z) * n * 8 + (j & 7) * n + x)]; c++; } r.push([h((j + 0.5) / l), s / c]); } return [1, 3, 6, 12, 20, 30, 40].map((mm) => { const q = r.reduce((p, v) => Math.abs(v[0] - mm) < Math.abs(p[0] - mm) ? v : p); return mm + ' mm ' + (100 * q[1]).toFixed(1) + ' %'; }).join(', '); };
  });
  const say = async (name, js) => { console.log(name + ': ' + await page.evaluate(js)); await page.screenshot({ path: path.join(out, `latte-${name.replace(/\W+/g, '-')}.png`) }); };
  await say('milk', `fresh('cream'); play(30); tint()`);
  await say('poured', `play(300, () => app.sim.pourAt(0.010, 0.004, true)); app.sim.pourAt(0.010, 0.004, false); play(20); const a_ = depth() + ' | ' + app.sim.creamMl.toFixed(1) + ' ml poured, ' + app.sim.drink.measure().cream.toFixed(1) + ' ml there; '; a_ + tint()`);
  await say('two seconds later', `play(120); depth() + ' | ' + tint()`);
  await say('stirred', `play(120, (i) => { const a = i / 60 * 8, k = Math.min(1, i / 30) * 0.026; app.sim.stirTo(k * Math.cos(a), k * Math.sin(a)); }); app.sim.stirEnd(); play(150); window.ml = app.sim.creamMl; depth() + ' | ' + tint()`);
  await say('even', `fresh('cream'); evenly(ml / 321.3); depth() + ' | ' + (100 * ml / 321.3).toFixed(1) + ' % ' + tint()`); await say('even 17', `fresh('cream'); evenly(0.168); tint()`);
  console.log(logs.filter((l) => !/404/.test(l)).slice(0, 3).join('\n'));
} catch (e) { console.log('FAILED', e.message.slice(0, 500)); process.exitCode = 1; } finally { await browser.close(); sv.close(); }

// Changes the quality level while the drink is being stirred, step by step, so that the result does not depend on how fast this computer is: node tests/bench/switch.mjs [medium>low ...]
// Prints the fastest flow and the cream in the cup before the change and after it. A change may not throw the liquid about or make cream.
import path from 'node:path'; import { build } from 'esbuild'; import { serve, open, ROOT } from '../../tools/page.mjs';
const list = process.argv.slice(2).length ? process.argv.slice(2) : ['medium>low', 'low>medium', 'high>medium', 'low>lite'], dir = path.join(ROOT, 'tests/bench'); let bad = 0; const sv = await serve();
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
for (const way of list) {
  const [a, b] = way.split('>'), { browser, page } = await open(sv.url + 'tests/bench/look.html?q=' + a, { width: 640, height: 360 }); await page.waitForFunction('window.ready', null, { timeout: 60000 });
  const r = await page.evaluate(async (b) => {
    const s = () => app.sim, see = () => { const m = s().drink.measure(); return [+m.top.toFixed(3), +m.cream.toFixed(2), +(s().drink.cream).toFixed(2), +m.low.toFixed(1), +m.high.toFixed(1)]; }; let t = 0; const stir = () => { const a = 8.5 * t / 60, r = 0.028 * Math.min(1, t / 30); t++; s().stirTo(r * Math.cos(a), r * Math.sin(a)); };
    app.stop(); fresh(); play(200, () => s().pourAt(0.012, -0.004, true)); s().pourAt(0.012, -0.004, false); play(120); play(90, stir); const before = see(), old = s(); if (b === 'lite') app.stage.setLite(true); else app.stage.setTier(b); while (app.stage.coming) { play(1, stir); await new Promise((ok) => setTimeout(ok, 10)); } const last = see(), after = []; for (let i = 0; i < 24; i++) { play(i < 8 ? 1 : 5, stir); after.push(see()); } return { swapped: old !== s(), before, last, after };
  }, b);
  const top = Math.max(...r.after.map((v) => v[0])), cream = r.after.map((v) => v[1] / r.before[1] - 1), worst = cream.reduce((m, v) => Math.abs(v) > Math.abs(m) ? v : m, 0), ok = r.swapped && top < 1.6 * r.before[0] && Math.abs(worst) < 0.02; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${way}: fastest ${r.before[0]} before, ${top} m/s after; cream ${r.before[1]} ml, off by ${(100 * worst).toFixed(1)}% at worst; surface ${Math.min(...r.after.map((v) => v[3]))} to ${Math.max(...r.after.map((v) => v[4]))} mm`); if (!ok) console.log('     ' + [r.before, r.last, ...r.after].map((v) => v.join('/')).join('  ')); await browser.close();
}
sv.close(); process.exit(bad ? 1 : 0);

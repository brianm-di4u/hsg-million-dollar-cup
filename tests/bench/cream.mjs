// How well is the amount of cream kept, and what does keeping it do to its edges? plain: nothing is put right, and the liquid does not thin where the surface spreads. none: it does, and nothing is put right. kept: as in the demo.
// node tests/bench/cream.mjs [quality]   Prints the amounts along the way and saves screenshots/look/cream-<how>-<moment>.png
import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', dir = path.join(ROOT, 'tests/bench'), out = path.join(ROOT, 'screenshots/look'); fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page, logs } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 1280, height: 720 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 60000 }); if (await page.evaluate('window.ready') === 'fail') throw new Error('load failed');
  for (const how of (process.argv[3] || 'plain,none,kept').split(',')) {
    const at = async (moment, js) => { console.log(`${how} ${moment}: ` + await page.evaluate(js)); await page.evaluate('eye([0.05, 0.29, 0.19], [0, 0.066, 0.002]); app.stage.post.focus = app.stage.camera.position.distanceTo({ x: 0, y: 0.066, z: 0.012 }); draw(16)'); await page.screenshot({ path: path.join(out, `cream-${how}-${moment}.png`) }); };
    const tell = `(() => { const d = app.sim.drink, e = d.g.read(d.even.r, 0, 0, 1, 1); return 'want ' + d.cream.toFixed(2) + ' have ' + d.measure().cream.toFixed(2) + ' ml, put right ' + e[0].toExponential(1) + ', peaks give up ' + e[2].toFixed(2); })()`;
    await page.evaluate(`fresh(); app.sim.rnd = () => 0.3; app.sim.drink.loose = ${how === 'none' || how === 'plain'}; app.sim.drink.thins = ${how === 'plain' ? 0 : 1};`);
    await at('pour', `play(110, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); ${tell}`); await at('rest', `play(150); ${tell}`);
    await at('stir', `play(55, (i) => { const a = i / 60 * 7, k = Math.min(1, i / 30) * 0.026; app.sim.stirTo(k * Math.cos(a), k * Math.sin(a)); }); app.sim.stirEnd(); play(45); ${tell}`);
  } console.log(logs.filter((l) => !/404/.test(l)).slice(0, 3).join('\n'));
} catch (e) { console.log('FAILED', e.message.slice(0, 500)); process.exitCode = 1; } finally { await browser.close(); sv.close(); }

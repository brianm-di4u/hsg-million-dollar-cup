import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const dir = path.join(ROOT, 'tests/bench'); const out = path.join(ROOT, 'screenshots/bench'); fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(dir, 'volume.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'volume.out.js'), logLevel: 'error' });
const T0 = Date.now(); const sv = await serve(); const { browser, page, logs } = await open(sv.url + 'tests/bench/volume.html' + (process.argv[2] || ''), { width: 1280, height: 960 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 30000 }).catch(() => {}); console.log('GPU:', await page.evaluate('window.gpu'));
  const shot = async (n) => { await page.evaluate('draw()'); await page.locator('canvas').screenshot({ path: path.join(out, n + '.png') }); console.log(n, JSON.stringify(await page.evaluate('stats()'))); };
  await page.evaluate('s.setBuoyancy(0.012,-0.05,-0.004,0); s.cool=0.6; run(30)'); await shot('v0-rest'); if (logs.some((l) => /Shader Error/.test(l))) throw new Error('shader');
  await page.evaluate('pour(40)'); await shot('v1-pour'); await page.evaluate('s.jet=null; run(45)'); await shot('v2-plunge'); await page.evaluate('run(180)'); await shot('v3-bloom3s'); await page.evaluate('run(480)'); await shot('v4-bloom11s');
  await page.evaluate('stir(180)'); await shot('v5-stir'); await page.evaluate('s.rod=null; run(300)'); await shot('v6-spin');
  await page.evaluate('s.pending.length=0; stir(1200, 14, 0.03)'); await shot('v7-hard20s'); console.log('ms per step', await page.evaluate('time(240)'));
} finally { console.log('bench took', Date.now() - T0, 'ms'); console.log(logs.slice(0, 8).join('\n')); await browser.close(); sv.close(); }

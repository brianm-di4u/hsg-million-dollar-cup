// Strips of consecutive moments (pour, stir, drop) from the built page, and how long the page takes to start. node tests/bench/motion.mjs [quality]
import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', out = path.join(ROOT, 'screenshots/motion'); fs.mkdirSync(out, { recursive: true }); const sv = await serve(), { browser, page, logs } = await open('about:blank', { width: 960, height: 540 });
try {
  const T = Date.now(); await page.goto(sv.url + 'index.html?q=' + q); await page.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 90000 }); console.log('ready after', Date.now() - T, 'ms');
  await page.addStyleTag({ content: '#top,#dock,#shade,#load{display:none!important}' }); await page.evaluate(() => { __game.newGame(); __game.pause(); app.stop(); app.orbit.drift = 0; });
  const strip = async (name, view, before, each, n, every) => { await page.evaluate(`(() => { __game.act('fresh'); app.orbit.to('hero', true); const o = app.orbit; Object.assign(o.goal, ${JSON.stringify(view)}); o.now = structuredClone(o.goal); o.apply(); app.stage.post.focus = app.stage.camera.position.distanceTo({ x: 0, y: 0.066, z: 0.01 }); ${before} })()`); for (let i = 0; i < n; i++) { await page.evaluate(`(() => { for (let k = 0; k < ${every}; k++) { const f = ${i * every} + k; ${each}; app.sim.step(); app.stage.time += 1 / 60; } app.sim.surface.update(); app.stage.frame(0, false); app.stage.frame(0, false); })()`); await page.screenshot({ path: path.join(out, `${name}-${String(i).padStart(2, '0')}.png`) }); } };
  const near = { r: 0.36, pitch: 0.52, yaw: 0.30, at: [-0.005, 0.072, 0] };
  await strip('pour', near, '', 'app.sim.pourAt(0.012, -0.004, f < 96)', 16, 12);
  await strip('stir', near, '', 'if (f < 100) { const a = f / 60 * 9; app.sim.stirTo(0.026 * Math.cos(a), 0.026 * Math.sin(a)); } else if (f === 100) app.sim.stirEnd()', 16, 10);
  await strip('drop', { r: 0.24, pitch: 0.42, yaw: 0.2, at: [0, 0.074, 0] }, 'app.sim.tap(0.004, 0.006)', '', 16, 2);
} catch (e) { console.log('FAILED', e.message.slice(0, 500)); } finally { console.log(logs.slice(0, 4).join('\n')); await browser.close(); sv.close(); }

// Writes the path of the rod, so that a reference simulation outside the demo can follow it: node tests/lab/rodpath.mjs <speed in mm/s> <file> [liquid=honey] [z=4]
// The straight, even path of trough.mjs. One line for each 1/60 s from the moment the rod sets off: time in s, lower end of the axis (x, height over the still surface, z) and direction upward, in m.
import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const o = { liquid: 'honey', z: 4 }, list = []; for (const a of process.argv.slice(2)) { const m = a.match(/^(\w+)=(.+)$/); if (m) o[m[1]] = m[2]; else list.push(a); }
const s = await serve(ROOT), h = await open(s.url + 'index.html?q=low', { width: 320, height: 180 });
try {
  await h.page.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 120000 }); const r = await h.page.evaluate(({ U, liquid, z }) => { __game.newGame(); __game.pause(); app.stop(); __game.act('liquid', liquid); __game.act('heat', 'hot'); __game.act('fresh'); const sim = app.sim, out = [], from = -0.026; for (let i = 0; i < 20; i++) sim.step(); for (let i = 0; i < 75; i++) { sim.stirTo(from, z); sim.step(); }
    for (let i = 0; i < 400; i++) { const a = sim.at; out.push([i / 60, a.tip[0], a.tip[1] - sim.level, a.tip[2], ...a.dir].map((v) => v.toFixed(6)).join(' ')); if (a.x > 0.016) break; sim.stirTo(from + U * (i + 1) / 60, z); sim.step(); } return out; }, { U: +list[0] / 1000, liquid: o.liquid, z: +o.z / 1000 });
  fs.writeFileSync(list[1], r.join('\n') + '\n'); console.log(`${r.length} lines, first ${r[0]}, last ${r.at(-1)}`);
} catch (e) { console.log('FAILED', e.message.slice(0, 600)); process.exitCode = 1; } finally { await h.browser.close(); s.close(); }

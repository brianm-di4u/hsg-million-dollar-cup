// Is the surface of a stirred drink as smooth as its thickness demands? node tests/lab/rough.mjs [q=high,low] [liquid=honey] [secs=4]
// Stirs in a circle, then lets go. Every quarter second: how much a cell differs from the mean of its four neighbours (root mean square and largest, mm), away from rod and wall, and the lowest and highest point.
import path from 'node:path'; import { serve, open, ROOT } from '../../tools/page.mjs';
const o = { q: 'high', liquid: 'honey', secs: 4, rounds: 0 }; for (const a of process.argv.slice(2)) { const m = a.match(/^(\w+)=(.+)$/); if (m) o[m[1]] = m[2]; }
const s = await serve(o.root ? path.resolve(o.root) : ROOT); let bad = 0;
for (const q of o.q.split(',')) { const h = await open(s.url + 'index.html?q=' + q, { width: 640, height: 360 });
  try {
    await h.page.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 120000 }); await h.page.evaluate(() => { __game.newGame(); __game.pause(); app.stop(); });
    for (const liquid of o.liquid.split(',')) console.log(q, liquid, await h.page.evaluate(({ liquid, secs, rounds }) => { __game.act('liquid', liquid); __game.act('heat', 'hot'); __game.act('fresh'); const sim = app.sim, F = sim.drink.flow, N = F.N, mm = F.h * 1000, out = []; if (rounds) F.o.rounds = rounds; for (let i = 0; i < 30; i++) sim.step();
      for (let i = 0; i < 60 * (secs + 2); i++) { if (i < 60 * secs) { const a = i / 60 * 5; sim.stirTo(0.022 * Math.cos(a), 0.022 * Math.sin(a)); } else if (i === 60 * secs) sim.stirEnd(); sim.step(); if (i % 15 !== 14) continue;
        const E = F.g.read(F.surf), rx = sim.at ? sim.at.x / F.h + N / 2 : 1e9, rz = sim.at ? sim.at.z / F.h + N / 2 : 1e9, e = (x, z) => E[4 * (z * N + x)]; let n = 0, r = 0, top = 0, lo = 1e9, hi = -1e9; for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) { const d = Math.hypot(x + 0.5 - N / 2, z + 0.5 - N / 2) * F.h; if (d > 0.040 || Math.hypot(x + 0.5 - rx, z + 0.5 - rz) * F.h < 0.007) continue; const c = e(x, z), v = Math.abs(c - 0.25 * (e(x - 1, z) + e(x + 1, z) + e(x, z - 1) + e(x, z + 1))) * mm; n++; r += v * v; top = Math.max(top, v); lo = Math.min(lo, c); hi = Math.max(hi, c); }
        out.push(`${(i / 60).toFixed(2)}s ${Math.sqrt(r / n).toFixed(3)}/${top.toFixed(2)} [${((lo - F.E0) * mm).toFixed(1)} ${((hi - F.E0) * mm).toFixed(1)}]`); } return '\n  ' + out.join('\n  '); }, { liquid, secs: +o.secs, rounds: +o.rounds }));
  } catch (e) { bad = 1; console.log('FAILED', e.message.slice(0, 600)); } finally { const l = h.logs.filter((x) => !/GPU stall|GL Driver/.test(x)); if (l.length) console.log(l.slice(0, 3).join('\n')); await h.browser.close(); } }
s.close(); process.exit(bad);

// Does each round of the friction solve shrink its error? node tests/lab/fric.mjs [q=high] [rounds=8] [steps=12]
// Stirs honey for a few steps, then prints what is left of the friction equation after the first passes of every round: root mean square in mm/s for x, y and z, and the largest value with its cell.
import { serve, open } from '../../tools/page.mjs';
const o = { q: 'high', rounds: 8, steps: 12 }; for (const a of process.argv.slice(2)) { const m = a.match(/^(\w+)=(.+)$/); if (m) o[m[1]] = m[2]; }
const s = await serve(), h = await open(s.url + 'index.html?q=' + o.q, { width: 640, height: 360 });
try {
  await h.page.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 120000 });
  console.log(await h.page.evaluate(({ rounds, steps }) => { __game.newGame(); __game.pause(); app.stop(); __game.act('liquid', 'honey'); __game.act('fresh'); const sim = app.sim, F = sim.drink.flow, g = F.g, run = g.run, out = []; F.o.rounds = rounds; for (let i = 0; i < 40; i++) { sim.stirTo(-0.02, 0.004); sim.step(); }
    for (let i = 0; i < steps; i++) { let n = 0, line = []; g.run = function (p, to, u) { const r = run.apply(this, arguments); if (p === F.p.left && i >= steps - 2) { const a = this.read(to), q = [0, 0, 0]; let c = 0, top = 0, at = 0; for (let k = 0; k < a.length; k += 4) if (a[k + 3] > 0.5) { c++; for (let j = 0; j < 3; j++) { const v = a[k + j]; q[j] += v * v; if (!(Math.abs(v) <= top)) { top = Math.abs(v); at = k / 4; } } }
          const N = F.N / 2, W = N * 8, x = at % W, y = Math.floor(at / W); line.push(`${n++}: ${q.map((v) => (1000 * Math.sqrt(v / c)).toPrecision(3)).join(' ')} max ${(1000 * top).toPrecision(3)} at ${x % N},${8 * Math.floor(y / N) + Math.floor(x / N)},${y % N}`); } return r; };
      sim.stirTo(-0.02 + 0.0015 * i, 0.004); sim.step(); g.run = run; if (line.length) out.push(`step ${i}, ${line.length} solves`, ...line.slice(0, 2 * rounds)); }
    const S = g.read(F.surf); let lo = 1e9, hi = -1e9; for (let k = 0; k < S.length; k += 4) { lo = Math.min(lo, S[k] - F.E0); hi = Math.max(hi, S[k] - F.E0); } out.push(`surface ${(lo * F.h * 1000).toFixed(2)} to ${(hi * F.h * 1000).toFixed(2)} mm`); return out.join('\n'); }, { rounds: +o.rounds, steps: +o.steps }));
  console.log('page errors:', h.logs.filter((l) => !/GPU stall|GL Driver/.test(l)).slice(0, 3));
} finally { await h.browser.close(); s.close?.(); process.exit(0); }

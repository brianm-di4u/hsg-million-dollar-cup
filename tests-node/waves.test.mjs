// The surface of the liquid without a graphics card: the wave filter, the step sizes of the pressure solve, and the table of exact drops.
import { fluid } from '../src/physics/fluids.js';
import test from 'node:test'; import assert from 'node:assert/strict';
import { response, strongest, targets, fit, share } from '../src/liquid/waves.js'; import { GRIDS, HALF, sweeps } from '../src/liquid/solver.js'; import { LIQUIDS, G } from '../src/physics/cup.js';
const PI = Math.PI;

for (const [grid, { N, dt }] of Object.entries(GRIDS)) test(`${grid}: waves run at the speed theory gives them, and none can grow`, () => {
  const h = 2 * HALF / N; for (const [name, p] of Object.entries(LIQUIDS)) for (const part of [1, 2]) {
    const st = p.sigma / p.rho, d = dt / part, o = { h, dt: d, g: G, st, nu: p.nu, film: 0.75 }, f = fit(o); let off = 0, top = -9;
    for (let i = 0; i <= 40; i++) for (let j = 0; j <= i; j++) { if (!i) continue; const kx = PI * i / 40, kz = PI * j / 40, q = Math.hypot(kx, kz), k = q / h, s2 = 4 * (Math.sin(kx / 2) ** 2 + Math.sin(kz / 2) ** 2), [a, b, c] = f.at(kx, kz);
      const push = G * a + st * b * s2 / (h * h), w2 = response(s2) / h * push, w0 = Math.sqrt(G * k + st * k ** 3), x = 2 * Math.asin(Math.min(1, Math.sqrt(Math.max(0, w2)) * d / 2)) / d; if (q < 0.35 * PI && w0 * d < 0.9) off = Math.max(off, Math.abs(x / w0 - 1));
      const hard = strongest(s2) / h; top = Math.max(top, hard * push * d * d - 4 + 2 * Math.max(0, c) * hard * d); assert.ok(push > -1e-3, `${name}: a wave of ${(2 * PI / k * 1000).toFixed(1)} mm would grow`); }
    assert.ok(off < 0.05, `${name}: waves are off by ${(off * 100).toFixed(1)}%`); assert.ok(top < -0.5, `${name}: a step of ${d} s is too long (${top.toFixed(2)})`);
  }
});
for (const [grid, { N, dt }] of Object.entries(GRIDS)) test(`${grid}: honey's surface pressure never overshoots`, () => { const h = 2 * HALF / N, p = LIQUIDS.honey; for (const part of [1, 2]) { const o = { h, dt: dt / part, g: G, st: p.sigma / p.rho, soft: true }, f = fit(o); for (let i = 0; i <= 40; i++) for (let j = 0; j <= i; j++) { const k = [PI * i / 40, PI * j / 40], r = f.at(...k)[0] / share(...k, o); assert.ok(r > 0.5 && r < 1.5, `${k}: ${r.toFixed(2)} of its share`); } } });
test('the pressure solve never feeds on its own error', () => { for (const [n, a] of [[2, 1 / 3], [16, 0.02]]) { const w = sweeps(n, a); assert.equal(w.length, n); let worst = 0, grow = 0; for (let l = a; l <= 2; l += 0.002) { let e = 1; for (const o of w) { e *= 1 - o * l; grow = Math.max(grow, Math.abs(e)); } worst = Math.max(worst, Math.abs(e)); } console.log(`# ${n} sweeps leave ${worst.toFixed(3)}, at most ${grow.toFixed(2)} on the way`); assert.ok(worst < 0.6 && grow < 40, `${n} sweeps: ${worst.toFixed(2)}, ${grow.toFixed(1)}`); } });
test('waves as wide as the cup lose their strength at the right pace', () => {
  for (const [grid, { N, dt }] of Object.entries(GRIDS)) for (const [name, nu] of [['coffee', LIQUIDS.coffee.nu], ['cold coffee', fluid('coffee', 5).nu], ['cream', LIQUIDS.cream.nu], ['honey', LIQUIDS.honey.nu]] /* every drink as it is served */) {
    const h = 2 * HALF / N, p = LIQUIDS[name.split(' ').at(-1)], o = { h, dt, g: G, st: p.sigma / p.rho, nu, bulk: 1, film: 0.75 }, f = fit(o), row = [106, 60, 35].map((mm) => { const kx = 2 * PI / (mm / 1000) * h, got = f.at(kx, 0)[2], want = targets(kx, 0, o)[2]; return [mm, got, want, response(4 * Math.sin(kx / 2) ** 2) / 2 / h]; });
    if (process.env.SHOW) console.log(`# ${grid} ${name}: ${row.map(([mm, a, b, r]) => `${mm} mm ${(a * r).toExponential(1)} of ${(b * r).toExponential(1)}/s`).join('  ')}`); for (const [mm, a, b, r] of row) assert.ok(Math.abs(a - b) * r < Math.max(0.05, (nu > 1e-4 ? 0.75 : 0.2) * b * r), `${grid} ${name}, ${mm} mm: ${(a * r).toFixed(3)} instead of ${(b * r).toFixed(3)} per second`);
  }
});

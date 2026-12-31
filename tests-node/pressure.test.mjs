// The pressure solve must settle at every fill level the cup can have, not only at rest. An earlier way of making the coarse grids blew up at a few of them.
import test from 'node:test'; import assert from 'node:assert/strict'; import { make, build, coarsen, cycle, residual } from './pressure-cpu.mjs';
for (const [grid, step] of [['lite', 0.5], ['low', 1], ['medium', 2.4]]) test(`${grid}: the pressure solve settles at every fill level`, () => {
  const g = make(grid), { N, E0, h } = g; let slow = 0, where = 0;
  for (const kind of ['flat', 'tilted']) for (let mm = -3; mm <= 9; mm += kind === 'flat' ? step : step * 3) {
    const E = new Float32Array(N * N), P = new Float32Array(N * N); for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const X = (x + 0.5) / N * 2 - 1, Z = (z + 0.5) / N * 2 - 1, s = kind === 'flat' ? 0 : 3 * X + 2 * Math.sin(X * 9 + 1) * Math.cos(Z * 7); E[x + N * z] = E0 + (mm + s) / (h * 1000); P[x + N * z] = 1 + 0.4 * s; }
    build(g, E, P); coarsen(g); g.levels[0].x.fill(0); const first = residual(g); for (let i = 0; i < 6; i++) cycle(g); const k = (residual(g) / first) ** (1 / 6); if (k > slow) { slow = k; where = mm; }
  }
  console.log(`# ${grid}: at worst ${(slow * 100).toFixed(0)}% of the error is left per cycle, at ${where.toFixed(1)} mm`); assert.ok(slow < 0.5, `${slow.toFixed(2)} at ${where} mm`);
});

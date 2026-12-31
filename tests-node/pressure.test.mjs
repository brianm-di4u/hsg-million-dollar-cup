// The pressure solve hands its result to the next step, so a weight table that overshoots feeds on itself. This follows one
// error of every width through many steps, for the sweep counts that the quality levels really use.
import test from 'node:test'; import assert from 'node:assert/strict';
import { chebyshev } from '../src/physics/volume3d.js'; import { TIERS } from '../src/render/quality.js';

/** How much one projection step multiplies an error of eigenvalue `e` (0 to 2), at worst. */
const growth = (weights, e) => { const r = weights.reduce((p, w) => p * (1 - w * e), 1); return r >= 0 ? Math.sqrt(r) : -r + Math.sqrt(-r * (1 - r)); };
for (const [name, T] of Object.entries(TIERS)) for (const [what, lo] of [['surface', 0.004], ['volume', 0.012]]) test(`${name}: the ${what} flow cannot feed on its own pressure error`, () => {
  const w = chebyshev(T.sweeps, lo); let worst = 0; for (let e = 1e-3; e <= 2; e *= 1.002) worst = Math.max(worst, growth(w, e)); assert.ok(worst < 1, `an error grows ${worst.toFixed(2)} times per step`);
  const mid = Math.max(...Array.from({ length: 500 }, (_, i) => growth(w, 0.02 + 1.98 * i / 499))); assert.ok(mid < 0.75, `errors shrink too slowly: ${mid.toFixed(2)}`);
});

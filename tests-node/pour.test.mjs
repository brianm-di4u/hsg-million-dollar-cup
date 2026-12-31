import test from 'node:test'; import assert from 'node:assert/strict';
import { jetRadius, jetPath, breakupTime, Droplets, Bubbles } from '../src/physics/pour.js';
import { chebyshev } from '../src/physics/volume3d.js';
import { G, CUP, LIQUID_Y } from '../src/physics/cup.js';
import { Heat } from '../src/physics/heat.js';
import { FlowDip } from '../src/physics/surface-gpu.js';
const near = (a, b, rel, m) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${m}: ${a} vs ${b}`);
test('stream follows a parabola and thins as it falls', () => {
  const out = new Float32Array(32 * 4), e = jetPath([0, 0.16, 0], [0.1, 0, 0], 0.003, 32, LIQUID_Y, out), h = 0.16 - LIQUID_Y;
  near(e.time, Math.sqrt(2 * h / G), 1e-6, 'fall time'); near(out[31 * 4], 0.1 * e.time, 1e-5, 'reach'); near(out[31 * 4 + 3], jetRadius(0.003, 0.1, h), 1e-5, 'radius');
  const flux = (i) => out[i * 4 + 3] ** 2 * Math.hypot(0.1, G * e.time * i / 31); near(flux(31), flux(0), 1e-5, 'flow rate');
});
test('a thin stream breaks up sooner than a thick one', () => { near(breakupTime(0.002, 990, 0.046) / breakupTime(0.001, 990, 0.046), 2 ** 1.5, 1e-9, 'scaling'); });
test('only energetic impacts splash', () => { const d = new Droplets(); assert.equal(d.splash(0, 0, 0.0015, 0.4, 990, 0.046, 1, () => 0.5), 0); assert.ok(d.splash(0, 0, 0.002, 1.5, 990, 0.046, 1, () => 0.5) > 0); let landed = 0; for (let i = 0; i < 120; i++) d.step(1 / 60, () => landed++); assert.equal(d.n, 0); assert.ok(landed > 0); });
test('two bubbles drift together and stay in the cup', () => { const b = new Bubbles(260, () => 1); b.add(-0.003, 0, 0.001, 99); b.add(0.003, 0, 0.001, 99); b.add(0.049, 0.01, 0.001, 99); for (let i = 0; i < 600; i++) b.step(1 / 60, (x, z, o) => { o[0] = o[1] = 0; }); assert.ok(Math.hypot(b.d[0] - b.d[4], b.d[1] - b.d[5]) < 0.0026); assert.ok(Math.hypot(b.d[8], b.d[9]) <= CUP.R); });
test('touching bubbles merge and keep their air', () => { const b = new Bubbles(260, () => 0); b.add(-0.0008, 0, 0.001, 9); b.add(0.0008, 0, 0.0008, 5); b.add(0.03, 0, 0.001, 9); b.step(1 / 60, (x, z, o) => { o[0] = o[1] = 0; }); assert.equal(b.n, 2); near(b.d[2] ** 3, 0.001 ** 3 + 0.0008 ** 3, 1e-5, 'volume'); });
test('hot coffee steams less as it cools, chilled not at all', () => { const h = new Heat(); const s0 = h.steam; near(s0, 1, 0.02, 'start'); h.step(1500); near(h.T, 21 + 57 / Math.E, 1e-6, 'cooling'); assert.ok(h.steam < 0.35 * s0); h.set('chilled'); assert.equal(h.steam, 0); });
test('vortex dip matches rigid rotation: w^2 r^2 / 2g', () => {
  const d = new FlowDip(CUP.R), v = new Float32Array(64 * 64 * 4), w = 8; for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) { const x = (i + 0.5 - 32) * d.h, z = (j + 0.5 - 32) * d.h; v[(j * 64 + i) * 4] = -w * z; v[(j * 64 + i) * 4 + 1] = w * x; }
  for (let i = 0; i < 90; i++) d.update(v, 1, 1 / 60); const at = (r) => d.out[32 * 64 + Math.min(63, Math.floor(32 + r / d.h))]; const got = at(0.04) - at(0.0005), th = w * w * 0.04 ** 2 / (2 * G); console.log(`# dip ${(got * 1000).toFixed(2)} mm, theory ${(th * 1000).toFixed(2)} mm`); near(got, th, 0.06, 'dip');
});
test('Chebyshev sweeps beat plain Jacobi on every error mode', () => { const w = chebyshev(24); assert.equal(w.length, 24); let worst = 0, grow = 0; for (let l = 0.012; l <= 2; l += 0.002) { let e = 1, pk = 1; for (const o of w) { e *= 1 - o * l; pk = Math.max(pk, Math.abs(e)); } worst = Math.max(worst, Math.abs(e)); grow = Math.max(grow, pk); } console.log(`# worst mode after 24 sweeps ${worst.toFixed(4)} (Jacobi ${(1 - 0.012) ** 24}), largest growth on the way ${grow.toFixed(1)}`); assert.ok(worst < 0.06 && grow < 100); });

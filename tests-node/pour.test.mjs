import test from 'node:test'; import assert from 'node:assert/strict';
import { jetRadius, jetPath, breakupTime, Droplets, Bubbles } from '../src/physics/pour.js';
import { G, CUP, LIQUID_Y } from '../src/physics/cup.js';
import { Heat } from '../src/physics/heat.js';
const near = (a, b, rel, m) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${m}: ${a} vs ${b}`);
test('stream follows a parabola and thins as it falls', () => {
  const out = new Float32Array(32 * 4), e = jetPath([0, 0.16, 0], [0.1, 0, 0], 0.003, 32, LIQUID_Y, out), h = 0.16 - LIQUID_Y;
  near(e.time, Math.sqrt(2 * h / G), 1e-6, 'fall time'); near(out[31 * 4], 0.1 * e.time, 1e-5, 'reach'); near(out[31 * 4 + 3], jetRadius(0.003, 0.1, h), 1e-5, 'radius');
  const flux = (i) => out[i * 4 + 3] ** 2 * Math.hypot(0.1, G * e.time * i / 31); near(flux(31), flux(0), 1e-5, 'flow rate');
});
test('a thin stream breaks up sooner than a thick one', () => { near(breakupTime(0.002, 990, 0.046) / breakupTime(0.001, 990, 0.046), 2 ** 1.5, 1e-9, 'scaling'); });
test('drops fall and land', () => { const d = new Droplets(); for (let i = 0; i < 5; i++) d.add(0.01 * i, 0.15, 0, 0.0015, 0, 0, 0, 1); let landed = 0; for (let i = 0; i < 120; i++) d.step(1 / 60, () => landed++); assert.equal(d.n, 0); assert.ok(landed > 0); });
test('two bubbles drift together and stay in the cup', () => { const b = new Bubbles(260, () => 1); b.add(-0.003, 0, 0.001, 99); b.add(0.003, 0, 0.001, 99); b.add(0.049, 0.01, 0.001, 99); for (let i = 0; i < 600; i++) b.step(1 / 60, (x, z, o) => { o[0] = o[1] = 0; }); assert.ok(Math.hypot(b.d[0] - b.d[4], b.d[1] - b.d[5]) < 0.0026); assert.ok(Math.hypot(b.d[8], b.d[9]) <= CUP.R); });
test('touching bubbles merge and keep their air', () => { const b = new Bubbles(260, () => 0); b.add(-0.0008, 0, 0.001, 9); b.add(0.0008, 0, 0.0008, 5); b.add(0.03, 0, 0.001, 9); b.step(1 / 60, (x, z, o) => { o[0] = o[1] = 0; }); assert.equal(b.n, 2); near(b.d[2] ** 3, 0.001 ** 3 + 0.0008 ** 3, 1e-5, 'volume'); });
test('hot coffee steams less as it cools, chilled not at all', () => { const h = new Heat(); const s0 = h.steam; near(s0, 1, 0.02, 'start'); h.step(1500); near(h.T, 21 + 57 / Math.E, 1e-6, 'cooling'); assert.ok(h.steam < 0.35 * s0); h.set('chilled'); assert.equal(h.steam, 0); });

import test from 'node:test';
import assert from 'node:assert/strict';
import { SurfaceModes, besselAll, omegaOf } from '../src/physics/surface-modes.js';
import { CUP, LIQUIDS, G, innerRadius } from '../src/physics/cup.js';

const near = (a, b, rel, msg) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${msg}: ${a} vs ${b}`);
const make = (o = {}) => new SurfaceModes({ R: CUP.R, H: CUP.DEPTH, liquid: LIQUIDS.coffee, ...o });

test('Bessel functions match published values', () => {
  const J = besselAll(5, 10, new Float64Array(11));
  near(J[0], -0.1775967713, 1e-8, 'J0(5)'); near(J[1], -0.3275791376, 1e-8, 'J1(5)'); near(J[10], 0.001467802647, 1e-7, 'J10(5)');
  near(besselAll(60, 3, new Float64Array(4))[0], -0.09147180408, 1e-7, 'J0(60)');
});
test('the mode list starts at the known zeros of J_m prime', () => {
  const s = make({ kRMax: 30, radial: 64 });
  const first = (m) => s.kR[s.m.indexOf(m)];
  near(first(1), 1.841183781, 1e-7, 'm=1'); near(first(2), 3.054236928, 1e-7, 'm=2'); near(first(0), 3.831705970, 1e-7, 'm=0'); near(first(8), 9.647421652, 1e-7, 'm=8');
});
test('slosh: a nudged cup rocks at the theoretical frequency', () => {
  const s = make({ kRMax: 24, radial: 128, film: 0 }); s.shake(2, 0, 1 / 60);
  const dt = 1 / 480; let prev = s.heightAt(CUP.R, 0), t = 0; const cross = [];
  // follow the lowest mode alone: the overtones ride on top of the wall height
  const i = s.m.indexOf(1); prev = s.a[i];
  while (cross.length < 9) { s.step(dt); t += dt; const h = s.a[i]; if (prev * h < 0) cross.push(t - dt * h / (h - prev)); prev = h; }
  const f = 8 / 2 / (cross[8] - cross[0]);
  const k = 1.841183781 / CUP.R; const theory = Math.sqrt((G * k + LIQUIDS.coffee.sigma / LIQUIDS.coffee.rho * k ** 3) * Math.tanh(k * CUP.DEPTH)) / (2 * Math.PI);
  near(f, theory, 0.002, 'slosh frequency'); console.log(`# slosh ${f.toFixed(3)} Hz`);
});
test('ripples travel at the capillary-gravity speed', () => {
  // a mode's phase speed, measured from its period, against the textbook formula for deep water
  const s = make({ kRMax: 72, radial: 64, film: 0 });
  for (const target of [20, 40, 65]) {
    let i = 0; for (let q = 0; q < s.count; q++) if (s.m[q] === 0 && Math.abs(s.kR[q] - target) < Math.abs(s.kR[i] - target)) i = q;
    s.reset(); s.a[i] = 1e-4; const dt = 1e-4; let prev = s.a[i], t = 0; const cross = [];
    while (cross.length < 5) { s.step(dt); t += dt; if (prev * s.a[i] < 0) cross.push(t - dt * s.a[i] / (s.a[i] - prev)); prev = s.a[i]; }
    const k = s.kR[i] / CUP.R, c = (2 * Math.PI / (2 * (cross[4] - cross[0]) / 4)) / k;
    near(c, Math.sqrt(G / k + LIQUIDS.coffee.sigma / LIQUIDS.coffee.rho * k), 0.003, `speed at ${(2 * Math.PI / k * 1000).toFixed(1)} mm`);
  }
});
test('projection reproduces a mound and holds the mean level', () => {
  const s = make({ kRMax: 90 }); const V = 4e-8, rad = 0.004; s.addVolume(0.018, -0.01, rad, V);
  const mean = V / (Math.PI * CUP.R ** 2), peak = V / (2 * Math.PI * rad * rad);
  near(s.heightAt(0.018, -0.01) + mean, peak, 0.01, 'mound height');
  let sum = 0, n = 0; for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) { const x = i / 40 * CUP.R, z = j / 40 * CUP.R; if (Math.hypot(x, z) < CUP.R) { sum += s.heightAt(x, z); n++; } }
  assert.ok(Math.abs(sum / n) < 0.02 * peak);
});
test('energy never grows: ten minutes of hard forcing stays bounded and then dies away', () => {
  const s = make({ kRMax: 40, radial: 64 }); let peak = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let f = 0; f < 36000; f++) {
    if (f % 6 === 0) { const t = f / 60 * 9; s.addWake(0.03 * Math.cos(t), 0.03 * Math.sin(t), -0.27 * Math.sin(t), 0.27 * Math.cos(t), 0.003, 0.03, 0.1); }
    if (f % 90 === 0) s.shake((rnd() - 0.5) * 3, (rnd() - 0.5) * 3, 1 / 60);
    s.step(1 / 60); if (f % 60 === 0) peak = Math.max(peak, Math.abs(s.heightAt(0.05, 0)));
  }
  assert.ok(peak < 0.012, `peak ${peak}`); for (let f = 0; f < 3600; f++) s.step(1 / 60);
  assert.ok(Math.abs(s.heightAt(0.05, 0)) < 2e-5); console.log(`# peak wall height ${(peak * 1000).toFixed(2)} mm`);
});
test('honey does not ring', () => {
  const s = make({ kRMax: 40, radial: 64, liquid: LIQUIDS.honey }); s.addVolume(0, 0, 0.004, 5e-8); const h0 = s.heightAt(0, 0); let low = 0;
  for (let i = 0; i < 120; i++) { s.step(1 / 60); low = Math.min(low, s.heightAt(0, 0)); }
  assert.ok(low > -0.12 * h0, `undershoot ${low / h0}`);
});
test('cup profile: waterline radius and volume of a real cup', () => {
  near(innerRadius(CUP.DEPTH), CUP.R, 0.025, 'waterline'); let v = 0; for (let i = 0; i < 500; i++) v += Math.PI * innerRadius((i + 0.5) / 500 * CUP.DEPTH) ** 2 * CUP.DEPTH / 500;
  console.log(`# holds ${(v * 1e6).toFixed(0)} ml`); assert.ok(v > 2.4e-4 && v < 4.5e-4);
});

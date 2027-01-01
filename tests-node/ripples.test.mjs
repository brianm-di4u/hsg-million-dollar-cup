import test from 'node:test'; import assert from 'node:assert/strict'; import { pass } from '../src/liquid/ripples.js';
test('the passes of the ripples add up to a Fourier transform, and back', () => {
  for (const [n, radix] of [[256, 4], [512, 8]]) { const x = Float64Array.from({ length: 2 * n }, () => Math.random() - 0.5); let y = x; for (let s = 1; s < n; s *= radix) y = pass(y, n, radix, s, -1); for (const k of [0, 1, 7, n / 2, n - 3]) { let a = 0, b = 0; for (let j = 0; j < n; j++) { const t = -2 * Math.PI * k * j / n; a += Math.cos(t) * x[2 * j] - Math.sin(t) * x[2 * j + 1]; b += Math.sin(t) * x[2 * j] + Math.cos(t) * x[2 * j + 1]; } assert.ok(Math.hypot(a - y[2 * k], b - y[2 * k + 1]) < 1e-9, `${n}: wave ${k}`); }
    for (let s = 1; s < n; s *= radix) y = pass(y, n, radix, s, 1); assert.ok(x.every((v, i) => Math.abs(v - y[i] / n) < 1e-12)); }
});
test('the push of a moving thing during one step is the exact integral', () => { // u' = -iwu - iF exp(-ist): the closed form of ripple-wave against many small steps
  for (const [w, s] of [[440, 300], [440, 440], [900, -200]]) { const dt = 1 / 60, n = 200000, h = dt / n; let re = 0, im = 0; for (let i = 0; i < n; i++) { const t = (i + 0.5) * h, a = -w * (dt - t) - s * t; re += Math.sin(a) * h; im -= Math.cos(a) * h; } const x = 0.5 * (w - s) * dt, m = dt * (Math.abs(x) < 1e-3 ? 1 : Math.sin(x) / x), a = x - w * dt, X = [m * Math.sin(a), -m * Math.cos(a)]; assert.ok(Math.hypot(X[0] - re, X[1] - im) < 1e-9, `${w} ${s}`); }
});

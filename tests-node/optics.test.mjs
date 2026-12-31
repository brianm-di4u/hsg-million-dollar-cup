import test from 'node:test';
import assert from 'node:assert/strict';
import { OPTICS, through, over, bodyColor } from '../src/render/optics.js';

// Reference colours were computed over 81 wavelengths from the measured spectra (see SAMPLES.md); the page only has four bands.
const lin = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const lab = ([r, g, b]) => { const f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const dE = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i])), show = (c) => '#' + c.map((v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0')).join('');

test('coffee over porcelain runs from gold to red-brown as it gets deeper', () => {
  const { a } = OPTICS.coffee; for (const [mm, want, most] of [[0.25, '#D9C89A', 5], [1, '#C89835', 5], [3, '#9A5200', 5], [10, '#430700', 5]]) { const got = over(a, mm), d = dE(got, lin(want)); console.log(mm + ' mm', show(got), 'wanted', want, 'off by', d.toFixed(1)); assert.ok(d < most, `${mm} mm: ${show(got)} is ${d.toFixed(1)} from ${want}`); }
});
test('cream turns coffee brown, then tan', () => {
  const { a, s, pour } = OPTICS.coffee; for (const [c, want, most] of [[0, '#0D0501', 6], [0.01, '#442B12', 10], [0.05, '#795631', 10], [0.20, '#AA8A60', 10]]) { const got = bodyColor(a.map((v, i) => v * (1 - c) + pour.a[i] * c), s.map((v, i) => v * (1 - c) + pour.s[i] * c)), d = dE(got, lin(want)); console.log(c * 100 + ' %', show(got), 'wanted', want, 'off by', d.toFixed(1)); assert.ok(d < most, `${c * 100} %: ${show(got)} is ${d.toFixed(1)} from ${want}`); }
});
test('water is clear and light is never made', () => { for (const c of through(OPTICS.water.a, 100)) assert.ok(c > 0.9 && c <= 1.02); for (const c of bodyColor([0, 0, 0, 0], [5, 5, 5, 5])) assert.ok(c <= 1.02); });

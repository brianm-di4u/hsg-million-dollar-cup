// How many steps a picture gets on slow machines: the drink keeps time whenever the machine can manage it
import test from 'node:test'; import assert from 'node:assert/strict';
import { Pace } from '../src/pace.js';
/** Plays `pictures` on a machine where a picture costs `fixed` seconds and every step `each`. Returns liquid time / real time over the second half, and pictures a second. */
function play(fixed, each, { top = 9, pictures = 900 } = {}) { const p = new Pace(); let real = 1 / 60, n = 1, liquid = 0, time = 0; for (let i = 0; i < pictures; i++) { real = Math.max(1 / 60, fixed + n * each); n = p.steps(Math.min(real, 0.15), real, top); if (i > pictures / 2) { liquid += n / 60; time += real; } } return [liquid / time, pictures / 2 / time]; }
const show = (w, [a, f]) => console.log(`${w}: ${(a * 100).toFixed(0)}% of real time at ${f.toFixed(1)} pictures a second`);
test('a fast machine gets one step per picture', () => { const r = play(0.004, 0.002); show('fast', r); assert(Math.abs(r[0] - 1) < 0.02); });
test('slow pictures, cheap steps: the drink keeps time', () => { for (const f of [0.05, 0.09, 0.12]) { const r = play(f, 0.002); show(f + ' s a picture', r); assert(r[0] > 0.93); } });
test('pictures held up by something else: no slow motion', () => { const r = play(0.16, 0.003); show('held up', r); assert(r[0] > 0.7); });
test('steps too dear for real time: fewer steps, so that pictures keep coming', () => { const r = play(0.02, 0.03); show('dear steps', r); assert(r[1] > 6); });

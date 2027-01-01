import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { FILM, KINDS, DropFilms, argsFor, readEvents, rimOf, packFilms, readFilms } from '../src/liquid/drops.js'; import { LIQUIDS } from '../src/physics/cup.js'; import { fluid } from '../src/physics/fluids.js';
const N = FILM.points * FILM.frames * 4, half = () => 0.5, { instance } = await WebAssembly.instantiate(fs.readFileSync(new URL('../art/drops.wasm', import.meta.url)), {});
const solve = (args) => { const at = instance.exports.run(...args), m = new Float32Array(instance.exports.memory.buffer, at) /* running makes the memory grow */, top = Array.from({ length: FILM.frames }, (_, j) => m[j * FILM.points * 4 + 1] * 1000); return { ok: m[N] > 0, top, data: m.slice(0, N), events: readEvents(m.slice(N + 2, N + 2 + 5 * m[N + 1])) }; };
test('a drop of coffee digs the crater and throws the jet that films show', () => { // 6.5 to 7 mm deep after 18 to 25 ms; a jet of 13 to 19 mm near 58 ms, which sheds a bead
  const f = solve(argsFor('tap', LIQUIDS.coffee, half)); assert.ok(f.ok); const low = Math.min(...f.top), when = f.top.indexOf(low), late = f.top.map((z, i) => i < 30 ? 0 : z), high = Math.max(...late), at = late.indexOf(high);
  assert.ok(low < -6 && low > -7.4 && when >= 18 && when <= 29, `crater ${low} mm at ${when} ms`); assert.ok(high > 12 && high < 20 && at > 42 && at < 66, `jet ${high} mm at ${at} ms`); const b = f.events.find((e) => e.what === 'bead' && e.r > 0.001); assert.ok(b && b.r < 0.003 && b.v > 0 && b.v < 2.5, 'bead ' + JSON.stringify(b));
  for (const x of f.data) assert.ok(Number.isFinite(x)); for (let j = 0; j < FILM.end; j++) { const o = j * FILM.points * 4; assert.equal(f.data[o], 0); assert.ok(Math.abs(f.data[o + (FILM.points - 1) * 4] - FILM.reach) < 1e-4, 'a picture ends early'); }
});
test('no bead flies off with more than its share of what the drop brought', () => { // films: one bead of 2.5 to 3.5 mm that falls back from a few centimetres at most
  let seed = 11; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; }; let shown = 0;
  for (let k = 0; k < 8; k++) { const a = argsFor('tap', LIQUIDS.coffee, rnd), f = solve(a); if (!f.ok) continue; /* gained energy: never shown */ shown++; const had = a[0] ** 3 * a[1] ** 2 / 2; for (const b of f.events.filter((e) => e.what === 'bead')) { const has = b.r ** 3 * (Math.max(0, b.v) ** 2 / 2 + 9.81 * Math.max(0, b.z)); assert.ok(has < 0.25 * had, `a bead with ${(has / had).toFixed(2)} of the energy: ${JSON.stringify(b)}`); assert.ok(b.r < 0.0022, 'a bead as big as the drop'); } }
  assert.ok(shown >= 5, 'only ' + shown + ' of 8 drops can be shown');
});
test('a cream drop lines its crater up to the rim and no further', () => { // the rim grows to about three times the drop's radius and never jumps
  const a = argsFor('jug', LIQUIDS.coffee, half), f = solve(a), film = { data: f.data, r: a[0] }, R = Array.from({ length: FILM.end }, (_, j) => rimOf(film, j) * 1000); assert.ok(f.ok); if (process.env.SHOW) console.log(R.map((v) => v.toFixed(1)).join(' '));
  assert.ok(R[0] >= 1.5 && R[0] < 2.6, 'at first ' + R[0]); const most = Math.max(...R); assert.ok(most > 3.5 && most < 8.5, 'widest ' + most); for (let j = 1; j < R.length; j++) assert.ok(Math.abs(R[j] - R[j - 1]) < 1.3, `jumps from ${R[j - 1]} to ${R[j]} at ${j} ms`);
});
test('the outline of the jet follows its neck and bead', () => {
  const f = solve(argsFor('tap', LIQUIDS.water, half)), j = f.top.findIndex((z, i) => i > 35 && z > 8), o = j * FILM.points * 4, col = (y) => f.data[o + Math.round(y / FILM.jet * (FILM.points - 1)) * 4 + 3]; assert.ok(j > 35 && col(0.003) > 0.0008 && col(0.003) < 0.008, 'at 3 mm: ' + col(0.003)); assert.equal(col(0.027), 0);
});
test('films are kept ready, the unseen ones come first, and a used one is replaced', async () => {
  const f = new DropFilms(half); let sent = 0; f.worker = { postMessage(m) { sent++; queueMicrotask(() => f._done({ id: m.id, ok: true, data: new Float32Array(4), events: new Float32Array(0) })); }, terminate() {} };
  f.want([[LIQUIDS.coffee, 'tap'], [LIQUIDS.coffee, 'jug']]); await f.ready(); assert.equal(sent, KINDS.tap.many + KINDS.jug.many); const a = f.pick(0.0021, 1.4, LIQUIDS.coffee), b = f.pick(0.0021, 1.4, LIQUIDS.coffee); assert.ok(a && b && a !== b); assert.equal(f.pick(0.0021, 1.4, LIQUIDS.honey), null); assert.equal(f.pick(0.0040, 0.5, LIQUIDS.coffee), null);
  await f.ready(); assert.ok(sent >= 5 && !f.films.includes(a), 'a seen film was not replaced'); assert.equal(f.films.filter((x) => !x.used).length, 3);
});
test('the ready-made drops fit the drinks they are for, and packing keeps them exact', () => {
  const list = readFilms(new Uint8Array(fs.readFileSync(new URL('../art/jets.bin', import.meta.url))).buffer), f = new DropFilms(half); f.add(list); const at = (d) => Array.from({ length: FILM.frames }, (_, j) => d[j * FILM.points * 4 + 1] * 1000);
  for (const [name, T, r, v] of [['coffee', 78, 0.0021, 1.4], ['coffee', 78, 0.0016, 1.12], ['water', 78, 0.0021, 1.4], ['cream', 62, 0.0016, 1.12], ['coffee', 5, 0.0021, 1.4]]) { const q = f.pick(r, v, fluid(name, T)); assert.ok(q, `no ready-made drop for ${name} at ${T} C`); if (r > 0.002 && name === 'coffee') assert.ok(Math.max(...at(q.data).slice(30)) > 11, 'no jet'); }
  const again = readFilms(packFilms(list).buffer); list.forEach((q, i) => q.data.forEach((x, k) => assert.ok(Math.abs(x - again[i].data[k]) < 1e-9))); f.shown = false; assert.equal(f.pick(0.0021, 1.4, fluid('coffee', 78)), null);
});

test('a drop that lands in an open crater adds only what its energy allows', async () => {
  const { Liquid } = await import('../src/liquid/solver.js'), s = { time: 0, dug: [] }, deeper = (...a) => Liquid.prototype._deeper.call(s, ...a), own = 0.008;
  assert.ok(Math.abs(deeper(0, 0, own, 0) - 1) < 1e-9, 'on a calm surface it digs its own crater');
  const second = deeper(0.001, 0, own, 0); assert.ok(second > 0.15 && second < 0.25, 'a second one on the same spot adds about a fifth: ' + second); // 2 ** 0.25 - 1
  assert.ok(Math.abs(deeper(0.03, 0, own, 0) - 1) < 1e-9, 'far away nothing changes'); s.time = 0.05; assert.ok(Math.abs(deeper(0, 0, own, 0) - 1) < 1e-9, 'nor later');
  s.time = 1; assert.ok(deeper(0, 0, own, 0.004) < 0.6, 'a stream has dug there already');
});

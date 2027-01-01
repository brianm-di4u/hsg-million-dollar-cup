// A bubble on its own is a clear dome with a glint; only those that lie close together scatter light as foam does.
import test from 'node:test'; import assert from 'node:assert/strict'; import { Bubbles } from '../src/physics/bubbles.js';
const still = (x, z, v) => { v[0] = v[1] = 0; }, run = (b, s) => { for (let i = 0; i < s * 240; i++) b.step(1 / 240, still); };
test('a lone bubble does not count as foam, those inside a raft do', () => {
  const b = new Bubbles(200, () => 0.5); b.add(0.02, 0.02, 0.0004, 1e3); for (let k = 0; k < 30; k++) b.add(-0.01 + 0.0006 * (k % 6), 0.0006 * Math.floor(k / 6), 0.0003, 1e3); run(b, 1);
  assert.ok(b.crowd[0] < 0.01, `alone: ${b.crowd[0]}`); const raft = Array.from(b.crowd.subarray(1, b.n)).sort((p, q) => p - q); assert.ok(raft[raft.length >> 1] > 0.9, `in the raft: ${raft[raft.length >> 1]}`);
});
test('the measure stays with its bubble when another one bursts', () => {
  const b = new Bubbles(50, () => 0.5); b.add(0.03, 0, 0.0004, 0.5); for (let k = 0; k < 12; k++) b.add(0.0006 * (k % 4), 0.0006 * Math.floor(k / 4), 0.0003, 1e3); run(b, 0.45); const was = Array.from(b.crowd.subarray(1, b.n)); run(b, 0.1); assert.equal(b.n, 12); for (let i = 0; i < 12; i++) assert.ok(Math.abs(b.crowd[i] - was[i]) < 0.35, `${b.crowd[i]} ${was[i]}`);
});

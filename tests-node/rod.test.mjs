// The rod stays inside the cup wherever the pointer drags it, and the drawn rod and the pushing rod are one.
import test from 'node:test'; import assert from 'node:assert/strict'; import { rodPose, ROD } from '../src/physics/rod.js'; import { CUP, innerRadius } from '../src/physics/cup.js';
test('the rod never goes through the wall', () => {
  let near = 9; for (let i = 0; i < 40000; i++) { const a = i * 2.39996, r = CUP.R * 0.82 * Math.sqrt((i % 997) / 997), v = 0.62 * ((i * 7) % 13) / 13, b = i * 1.7, q = { x: r * Math.cos(a), z: r * Math.sin(a), vx: v * Math.cos(b), vz: v * Math.sin(b), in: (i % 11) / 10 }, p = rodPose(q);
    for (let s = 0; s <= 0.09; s += 0.006) { const y = p.tip[1] + p.dir[1] * s - CUP.FLOOR_Y; if (y > CUP.INNER_H) break; near = Math.min(near, innerRadius(Math.max(0, y)) - ROD - Math.hypot(p.tip[0] + p.dir[0] * s, p.tip[2] + p.dir[2] * s)); } }
  console.log(`# closest to the wall: ${(near * 1000).toFixed(2)} mm`); assert.ok(near > -0.0002, `${(near * 1000).toFixed(2)} mm`);
});

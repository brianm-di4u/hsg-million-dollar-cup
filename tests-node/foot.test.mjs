import test from 'node:test'; import assert from 'node:assert/strict'; import { FOOT, SPLIT, JOIN } from '../src/render/foot.js';
test('the foot of the glass cup is one closed outline with its ways out pointing out', () => {
  assert.ok(FOOT.length <= 40, 'corners ' + FOOT.length); assert.ok(JOIN > 0.017 && JOIN < 0.024, 'bowl meets the foot at ' + JOIN);
  const a = FOOT.slice(0, SPLIT + 1), b = FOOT.slice(SPLIT + 1); assert.equal(a.at(-1).x, 0); assert.equal(b[0].x, 0); assert.ok(b[0].y - a.at(-1).y > 0.004, 'thickness on the axis'); assert.equal(a.at(-1).w, -1); assert.equal(b[0].w, 1);
  for (const v of FOOT) assert.ok(Math.abs(Math.hypot(v.z, v.w) - 1) < 1e-6 && v.x >= 0 && v.y > 0.008 && v.y < 0.05, JSON.stringify(v)); assert.ok(a[2].z > 0, 'the side looks outwards'); assert.ok(b.at(-1).z < 0, 'the inner wall looks at the axis');
});

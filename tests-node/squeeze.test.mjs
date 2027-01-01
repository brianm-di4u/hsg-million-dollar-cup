import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import zlib from 'node:zlib';
import { squeeze, unsqueeze, inflate, unpacked } from '../src/render/squeeze.js';
const b = new Uint8Array(fs.readFileSync(new URL('../art/scene.bin', import.meta.url)));
test('the packed scene unpacks to the very same bytes', async () => {
  const z = zlib.deflateSync(squeeze(b), { level: 9 }); assert.ok(z.length < 0.3 * b.length, `${z.length} of ${b.length} bytes`);
  assert.equal(Buffer.compare(Buffer.from(unsqueeze(await unpacked(new Response(z)))), Buffer.from(b)), 0);
});
test('browsers without their own unpacking get the same bytes', () => {
  for (const level of [0, 1, 9]) { const s = squeeze(b); assert.equal(Buffer.compare(Buffer.from(inflate(new Uint8Array(zlib.deflateSync(s, { level })))), Buffer.from(s)), 0); }
  const few = new TextEncoder().encode('drop drop drop'); assert.deepEqual(new Uint8Array(inflate(new Uint8Array(zlib.deflateSync(few)))), few);
});

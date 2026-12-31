import fs from 'node:fs'; import { readPack } from '../src/render/pack.js';
const b = fs.readFileSync(process.argv[2]); const s = readPack(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
for (const [k, g] of Object.entries(s.geo)) { g.computeBoundingBox(); const q = g.boundingBox, f = (v) => v.toArray().map((x) => (x * 1000).toFixed(1)).join(' '); console.log(k.padEnd(10), g.index.count / 3, 'tris  min', f(q.min), ' max', f(q.max)); }

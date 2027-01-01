// Traces sunlight through the glass jug and the glass cup and records where it lands on the table (one map each for the
// jug, the cup with a clear drink and the cup with a dark drink). Offline: writes art-src/blender/cache/photons.bin.
import fs from 'node:fs'; import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os';
import { CUP, innerRadius } from '../src/physics/cup.js';
const V = JSON.parse(fs.readFileSync(new URL('../src/render/views.json', import.meta.url))), rad = Math.PI / 180, S = [Math.cos(V.sun.elevation * rad) * Math.cos(V.sun.azimuth * rad), Math.sin(V.sun.elevation * rad), Math.cos(V.sun.elevation * rad) * Math.sin(V.sun.azimuth * rad)];
const N = 384, SPAN = 0.32;
const spline = (pts, n) => { const p = [[2 * pts[0][0] - pts[1][0], 2 * pts[0][1] - pts[1][1]], ...pts, [2 * pts.at(-1)[0] - pts.at(-2)[0], 2 * pts.at(-1)[1] - pts.at(-2)[1]]], o = []; for (let i = 1; i < p.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [p[i - 1], p[i], p[i + 1], p[i + 2]]; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3))); } o.push(p.at(-2)); return o; };
const offset = (p, d) => p.map(([r, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], x = b[0] - a[0], z = b[1] - a[1], L = Math.hypot(x, z); return [Math.max(0, r - z / L * d), y + x / L * d]; });
// a shape is a list of surfaces: profile points (r, y), what lies outside (left of travel) and inside, as refraction indices; 0 absorbs
const jugOut = spline([[0.0255, 0.0], [0.0290, 0.0012], [0.0312, 0.006], [0.0322, 0.018], [0.0312, 0.032], [0.0272, 0.047], [0.0232, 0.058], [0.0222, 0.066], [0.0240, 0.075], [0.0262, 0.082]], 5), jugIn = offset(jugOut, 0.0022).filter((p) => p[1] > 0.0045);
const cupIn = []; for (let i = 0; i <= 48; i++) { const y = CUP.INNER_H * (1 - Math.cos(Math.PI / 2 * i / 48)); cupIn.push([innerRadius(y), CUP.FLOOR_Y + y]); }
const cupOut = cupIn.map(([r, y], i) => { const a = cupIn[Math.max(0, i - 1)], b = cupIn[Math.min(48, i + 1)], x = b[0] - a[0], z = b[1] - a[1], L = Math.hypot(x, z), th = 0.0040 - 0.0016 * (i / 48) ** 0.8; return [r + z / L * th, y - x / L * th]; }); cupOut[0][0] = 0;
const top = CUP.FLOOR_Y + CUP.DEPTH, G = 1.5;
const SHAPES = {
  jug: [{ p: [[0, 0.0012], ...jugOut], out: 1, in: G }, { p: [[0, 0.0045], ...jugIn.filter((q) => q[1] < 0.0239)], out: G, in: 0 }, { p: jugIn.filter((q) => q[1] >= 0.0225), out: G, in: 1 }, { p: [[0, 0.0239], [0.0296, 0.0239]], out: 0, in: 1 }], // it holds 54 ml, which stand 23.9 mm high (src/physics/jug.js)
  clear: [{ p: cupOut, out: 1, in: G }, { p: cupIn.filter((q) => q[1] <= top), out: G, in: 1.333 }, { p: cupIn.filter((q) => q[1] >= top - 0.001), out: G, in: 1 }, { p: [[0, top], [innerRadius(CUP.DEPTH), top]], out: 1.333, in: 1 }],
  dark: [{ p: cupOut, out: 1, in: G }, { p: cupIn.filter((q) => q[1] <= top), out: G, in: 0 }, { p: cupIn.filter((q) => q[1] >= top - 0.001), out: G, in: 1 }, { p: [[0, top], [innerRadius(CUP.DEPTH), top]], out: 0, in: 1 }]
};
function hit(shape, o, d, skip) { // nearest cone-frustum crossing
  let best = 1e9, bs = null; const A2 = d[0] * d[0] + d[2] * d[2], B2 = o[0] * d[0] + o[2] * d[2], C2 = o[0] * o[0] + o[2] * o[2];
  for (const s of shape) for (let i = 0; i < s.p.length - 1; i++) {
    const [r0, y0] = s.p[i], [r1, y1] = s.p[i + 1], dy = y1 - y0;
    if (Math.abs(dy) < 1e-7) { const t = (y0 - o[1]) / d[1]; if (t > 2e-7 && t < best) { const r = Math.hypot(o[0] + d[0] * t, o[2] + d[2] * t); if (r >= Math.min(r0, r1) && r <= Math.max(r0, r1)) { best = t; bs = [s, i, 0]; } } continue; }
    const k = (r1 - r0) / dy, m = r0 - k * y0, e = m + k * o[1], a = A2 - k * k * d[1] * d[1], b = B2 - k * d[1] * e, c = C2 - e * e, q = b * b - a * c; if (q < 0) continue; const h = Math.sqrt(q);
    for (const t of [(-b - h) / a, (-b + h) / a]) if (t > 2e-7 && t < best) { const y = o[1] + d[1] * t; if ((y - y0) * (y - y1) <= 0 && m + k * y >= 0) { best = t; bs = [s, i, (y - y0) / dy]; } }
  }
  return bs && [best, ...bs];
}
const norm = (s, i) => { const [a, b] = [s.p[i], s.p[i + 1]], x = b[0] - a[0], y = b[1] - a[1], L = Math.hypot(x, y); return [y / L, -x / L]; }; // points outward (away from the axis side)
for (const sh of Object.values(SHAPES)) for (const s of sh) s.n = s.p.map((_, i) => { const a = norm(s, Math.max(0, i - 1)), b = norm(s, Math.min(s.p.length - 2, i)), x = a[0] + b[0], y = a[1] + b[1], L = Math.hypot(x, y) || 1; return [x / L, y / L]; });
function run(name, photons, seed) {
  const shape = SHAPES[name], map = new Float64Array(N * N); let r_ = seed; const rnd = () => { r_ |= 0; r_ = r_ + 0x6d2b79f5 | 0; let t = Math.imul(r_ ^ r_ >>> 15, 1 | r_); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const X = [-S[2], 0, S[0]], xl = Math.hypot(X[0], X[2]); X[0] /= xl; X[2] /= xl; const Y = [S[1] * X[2] - S[2] * X[1], S[2] * X[0] - S[0] * X[2], S[0] * X[1] - S[1] * X[0]]; if (Y[1] < 0) Y.forEach((v, i) => Y[i] = -v);
  const hw = 0.062, lo = -0.045, hi = 0.105, side = Math.ceil(Math.sqrt(photons)), cell = (2 * hw) * (hi - lo) / (side * side), px = (SPAN / N) ** 2 * S[1];
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
    const a = -hw + 2 * hw * (i + rnd()) / side, b = lo + (hi - lo) * (j + rnd()) / side, p1 = rnd() * 6.2832, q1 = Math.sqrt(rnd()) * 0.0087; let o = [0, 1, 2].map((k) => X[k] * a + Y[k] * b + S[k] * 0.4), d = [0, 1, 2].map((k) => -S[k] + (X[k] * Math.cos(p1) + Y[k] * Math.sin(p1)) * q1), n = 1, w = 1, first = true; { const L = Math.hypot(...d); d = d.map((v) => v / L); }
    for (let step = 0; step < 14; step++) {
      const h = hit(shape, o, d), tg = d[1] < 0 ? -o[1] / d[1] : 1e9;
      if (!h || h[0] > tg) { if (first || tg > 5) break; const x = (o[0] + d[0] * tg) / SPAN + 0.5, z = (o[2] + d[2] * tg) / SPAN + 0.5; if (x >= 0 && x < 1 && z >= 0 && z < 1) map[Math.floor(z * N) * N + Math.floor(x * N)] += w * cell / px; break; }
      first = false; const [t, s, k, f] = h; o = o.map((v, q) => v + d[q] * t); const rr = Math.hypot(o[0], o[2]) || 1e-9, m0 = s.n[k], m1 = s.n[k + 1]; let nr = m0[0] + (m1[0] - m0[0]) * f, ny = m0[1] + (m1[1] - m0[1]) * f; const L = Math.hypot(nr, ny); nr /= L; ny /= L; let nn = [nr * o[0] / rr, ny, nr * o[2] / rr], c = -(d[0] * nn[0] + d[1] * nn[1] + d[2] * nn[2]); const inward = c > 0, n1 = inward ? s.out : s.in, n2 = inward ? s.in : s.out; if (!inward) { nn = nn.map((v) => -v); c = -c; }
      if (n2 === 0 || n1 === 0) break; const e = n1 / n2, k2 = 1 - e * e * (1 - c * c); let F = 1; if (k2 > 0) { const ct = Math.sqrt(k2), rs = (n1 * c - n2 * ct) / (n1 * c + n2 * ct), rp = (n1 * ct - n2 * c) / (n1 * ct + n2 * c); F = 0.5 * (rs * rs + rp * rp); }
      if (rnd() < F) d = d.map((v, q) => v + 2 * c * nn[q]); else { d = d.map((v, q) => e * v + (e * c - Math.sqrt(k2)) * nn[q]); w *= 0.985; } const l = Math.hypot(...d); d = d.map((v) => v / l);
    }
  }
  return map;
}
if (!isMainThread) parentPort.postMessage(run(workerData.name, workerData.photons, workerData.seed));
else {
  const T = Date.now(), jobs = Math.max(2, Math.min(8, os.cpus().length - 6)), out = Buffer.alloc(N * N * 3 * 4); // leaves cores free for the game builds next door
  for (const [ch, name] of Object.keys(SHAPES).entries()) {
    const parts = await Promise.all(Array.from({ length: jobs }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { name, photons: 1.6e6, seed: 77 + i * 101 + ch * 7 } }); w.on('message', ok); w.on('error', no); }))), m = new Float64Array(N * N); for (const p of parts) for (let i = 0; i < m.length; i++) m[i] += p[i] / jobs;
    // unobstructed sun wherever the straight ray misses the glass, softened by the sun's size
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let c = 0; const n = 6; for (let k = 0; k < n; k++) { const x = ((i + (k * 0.618) % 1) / N - 0.5) * SPAN, z = ((j + (k + 0.5) / n) / N - 0.5) * SPAN, a = k * 2.4, q = 0.0087 * Math.sqrt((k + 0.5) / n), d = [S[0] - S[2] * q * Math.cos(a), S[1] + q * Math.sin(a), S[2] + S[0] * q * Math.cos(a)]; if (!hit(SHAPES[name], [x, 1e-5, z], d)) c++; } m[j * N + i] += c / n; }
    let hi = 0, sum = 0; for (let i = 0; i < m.length; i++) { out.writeFloatLE(m[i], (i * 3 + ch) * 4); hi = Math.max(hi, m[i]); sum += m[i]; } console.log(name, 'brightest', hi.toFixed(2), 'mean', (sum / m.length).toFixed(3));
  }
  const f = path.join(import.meta.dirname, '../art-src/blender/cache/photons.bin'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, out); console.log('took', Date.now() - T, 'ms');
}

// The pressure solve on the processor: the same grid, wall, coarsening, sweeps and interpolation as the shaders in src/liquid/solver.js.
import { CUP, innerRadius } from '../src/physics/cup.js';
import { sweeps, GRIDS, HALF } from '../src/liquid/solver.js';
const NEAR = 0.04, LAST = sweeps(16, 0.02), DOWN = sweeps(2, 1 / 3).reverse(), UP = sweeps(2, 1 / 3);
export function make(tier) {
  const { N, M } = GRIDS[tier], h = 2 * HALF / N, Y0 = CUP.FLOOR_Y - h, E0 = (CUP.FLOOR_Y + CUP.DEPTH - Y0) / h, c = CUP;
  const pts = []; for (let i = 0; i <= 28; i++) { const r = c.RIM_R * 0.93 * i / 28; let a = 0, b = c.INNER_H; for (let q = 0; q < 50; q++) { const m = (a + b) / 2; if (innerRadius(m) < r) a = m; else b = m; } pts.push([r, a]); } const y0 = pts[28][1]; for (let i = 1; i <= 18; i++) { const y = y0 + (c.INNER_H - y0) * i / 18; pts.push([innerRadius(y), y]); } pts.push([c.RIM_R, 1]);
  const sd = (x, y, z, n) => { const l = Math.hypot(x, z), qy = y - c.FLOOR_Y; let best = 1e9, mx = 0, my = 0, side = 1; for (let i = 0; i < pts.length - 1; i++) { const ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0] - ax, by = pts[i + 1][1] - ay, wx = l - ax, wy = qy - ay, t = Math.min(1, Math.max(0, (wx * bx + wy * by) / (bx * bx + by * by))), ex = wx - t * bx, ey = wy - t * by, d = ex * ex + ey * ey; if (d < best) { best = d; mx = ex; my = ey; side = bx * wy - by * wx > 0 ? -1 : 1; } } const d = Math.sqrt(best); if (d > 1e-7) { mx *= side / d; my *= side / d; } else { mx = 0; my = -1; } n[0] = l > 1e-6 ? x / l * mx : 0; n[1] = my; n[2] = l > 1e-6 ? z / l * mx : 0; return side * d / h; };
  const n3 = [0, 0, 0], part = (x, y, z, k) => { const d = sd(x, y, z, n3), m = n3.map(Math.abs); m[k] = 0; const f = Math.min(1, Math.max(0, 0.5 - d / Math.max(m[0] + m[1] + m[2], 0.15))); return f < 0.03 ? 0 : f; };
  const size = N * M * N, id = (x, y, z) => x + N * (z + N * y), W = [new Float32Array(size), new Float32Array(size), new Float32Array(size)], S = new Float32Array(size);
  for (let y = 0; y < M; y++) for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const i = id(x, y, z), X = -HALF + (x + 0.5) * h, Y = Y0 + (y + 0.5) * h, Z = -HALF + (z + 0.5) * h; S[i] = sd(X, Y, Z, n3); if (Math.abs(S[i]) > 3) { const f = S[i] < 0 ? 1 : 0; W[0][i] = W[1][i] = W[2][i] = f; } else { W[0][i] = part(X - h / 2, Y, Z, 0); W[1][i] = part(X, Y - h / 2, Z, 1); W[2][i] = part(X, Y, Z - h / 2, 2); } if (!x) W[0][i] = 0; if (!y) W[1][i] = 0; if (!z) W[2][i] = 0; }
  const levels = []; for (let n = N, m = M; ; n /= 2, m /= 2) { const s = n * m * n; levels.push({ N: n, M: m, a: [0, 1, 2, 3].map(() => new Float32Array(s)), x: new Float32Array(s), y: new Float32Array(s), r: new Float32Array(s), ok: new Uint8Array(s) }); if (n % 2 || m % 2 || n <= 8) break; }
  return { N, M, h, E0, W, S, levels, id };
}
/** E: heights per column (cells); P: push per column. Velocity is zero, so the right-hand side is only the surface. */
export function build(g, E, P) {
  const { N, M, W, S, id } = g, l = g.levels[0]; for (const q of l.a) q.fill(0); l.r.fill(0);
  for (let y = 0; y < M; y++) for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const i = id(x, y, z), c = x + N * z, e = E[c]; if (!(y + 0.5 < e) || S[i] > 1) continue; let D = 0, r = 0;
    for (let k = 0; k < 3; k++) for (let s = 0; s < 2; s++) { const d = [k === 0 ? 1 : 0, k === 1 ? 1 : 0, k === 2 ? 1 : 0], f = [x + s * d[0], y + s * d[1], z + s * d[2]], n = [x + (2 * s - 1) * d[0], y + (2 * s - 1) * d[1], z + (2 * s - 1) * d[2]]; if (f[0] >= N || f[1] >= M || f[2] >= N) continue; const a = W[k][id(...f)]; if (a <= 0) continue; if (Math.min(...n) < 0) continue;
      if (k === 1) { if (s === 1 && !(n[1] + 0.5 < e)) { const t = Math.max(e - y - 0.5, NEAR); D += a / t; r += a / t * P[c]; } else if (s === 0) l.a[1][i] = a; }
      else { const cn = n[0] + N * n[2], en = E[cn]; if (!(n[1] + 0.5 < en)) { const t = Math.max((e - y - 0.5) / (e - en), NEAR); D += a / t; r += a / t * (P[c] + (P[cn] - P[c]) * t); } else if (s === 0) l.a[k][i] = a; } }
    l.a[3][i] = D; l.r[i] = r; }
}
export function coarsen(g) {
  for (let q = 1; q < g.levels.length; q++) { const f = g.levels[q - 1], c = g.levels[q], F = f.N, C = c.N, fi = (x, y, z) => x + F * (z + F * y), st = [1, F * F, F];
    for (const a of c.a) a.fill(0);
    for (let y = 0; y < c.M; y++) for (let z = 0; z < C; z++) for (let x = 0; x < C; x++) { const o = x + C * (z + C * y);
      for (let i = 0; i < 8; i++) { const d = [i & 1, (i >> 1) & 1, i >> 2], j = fi(2 * x + d[0], 2 * y + d[1], 2 * z + d[2]);
        { const half = (b, a) => b >= a ? 0.5 / b : 0.5 * b / (a * a); // way from the face's cell to the middle of the pair it belongs to; nothing if it has no partner
          for (let k = 0; k < 3; k++) if (!d[k]) { const a = f.a[k][j]; if (a <= 0) continue; const up = f.a[k][j + st[k]], p = [x, y, z], down = p[k] > 0 ? f.a[k][j - st[k]] : 0; c.a[k][o] += 1 / (1 / a + half(up, a) + half(down, a)); }
          const w = f.a[3][j]; if (w > 0) { const b = d[1] ? f.a[1][j] : 0; c.a[3][o] += b > 0 ? 1 / (1 / w + 0.5 / b) : w; } } } } }
}
const row = (l, X, c, out) => { const N = l.N, NN = N * N, a = l.a, x = c % N, z = ((c / N) | 0) % N, y = (c / NN) | 0; let q = 0, d = a[3][c]; if (a[0][c] > 0) { q += a[0][c] * X[c - 1]; d += a[0][c]; } if (a[1][c] > 0) { q += a[1][c] * X[c - NN]; d += a[1][c]; } if (a[2][c] > 0) { q += a[2][c] * X[c - N]; d += a[2][c]; } let b; if (x < N - 1 && (b = a[0][c + 1]) > 0) { q += b * X[c + 1]; d += b; } if (y < l.M - 1 && (b = a[1][c + NN]) > 0) { q += b * X[c + NN]; d += b; } if (z < N - 1 && (b = a[2][c + N]) > 0) { q += b * X[c + N]; d += b; } out[0] = q; return d; };
const O = [0];
function smooth(l, w) { for (const k of w) { for (let c = 0; c < l.x.length; c++) { const d = row(l, l.x, c, O); if (d <= 1e-4) { l.y[c] = 0; l.ok[c] = 0; continue; } const s = l.a[3][c] / d, om = k + (1 - k) * s; l.y[c] = l.x[c] + om * ((l.r[c] + O[0]) / d - l.x[c]); l.ok[c] = 1; } [l.x, l.y] = [l.y, l.x]; } }
export function cycle(g) {
  const L = g.levels, last = L.length - 1; for (let i = 0; i < last; i++) { const l = L[i], c = L[i + 1]; if (i) l.x.fill(0); smooth(l, DOWN); c.r.fill(0); const N = l.N; for (let q = 0; q < l.x.length; q++) { const d = row(l, l.x, q, O); if (d > 1e-4) { const x = q % N, z = ((q / N) | 0) % N, y = (q / (N * N)) | 0; c.r[(x >> 1) + c.N * ((z >> 1) + c.N * (y >> 1))] += l.r[q] + O[0] - d * l.x[q]; } } }
  const b = L[last]; b.x.fill(0); smooth(b, LAST);
  for (let i = last - 1; i >= 0; i--) { const l = L[i], c = L[i + 1], N = l.N, C = c.N; for (let y = 0; y < l.M; y++) for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const bx = x >> 1, by = y >> 1, bz = z >> 1, own = bx + C * (bz + C * by); if (!c.ok[own]) continue; let s = 0; for (let k = 0; k < 8; k++) { const ex = Math.min(C - 1, Math.max(0, bx + (k & 1 ? 2 * (x & 1) - 1 : 0))), ey = Math.min(c.M - 1, Math.max(0, by + ((k >> 1) & 1 ? 2 * (y & 1) - 1 : 0))), ez = Math.min(C - 1, Math.max(0, bz + (k >> 2 ? 2 * (z & 1) - 1 : 0))), e = ex + C * (ez + C * ey); s += (k & 1 ? 0.25 : 0.75) * ((k >> 1) & 1 ? 0.25 : 0.75) * (k >> 2 ? 0.25 : 0.75) * (c.ok[e] ? c.x[e] : c.x[own]); } l.x[x + N * (z + N * y)] += s; } smooth(l, UP); }
}
export function residual(g) { const l = g.levels[0]; let s = 0; for (let c = 0; c < l.x.length; c++) { const d = row(l, l.x, c, O); if (d > 1e-4) s += (l.r[c] + O[0] - d * l.x[c]) ** 2; } return Math.sqrt(s); }

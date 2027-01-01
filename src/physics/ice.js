// Ice in the chilled coffee: rigid blocks that float because they weigh 917 grams a litre, drift with the drink, knock against
// the cup, the rod and each other, and melt as fast as the room warms the cup.
import { CUP, LIQUID_Y, innerRadius } from './cup.js';

export const BLOCKS = 3, ROUND = 0.38; // how many, and how far the edges have melted round, as a share of half the width
const E1 = 1 - ROUND, FULL = (8 * E1 ** 3 + 24 * E1 * E1 * ROUND + 6 * Math.PI * E1 * ROUND ** 2 + 4 / 3 * Math.PI * ROUND ** 3) / 8; // how much of its cube such a block fills
const RHO = 1003, ICE = 917, G = 9.81, FUSION = 334e3, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** Turns v by the quaternion q, or back. */
export const turn = (q, v, s = 1) => { const u = [s * q[0], s * q[1], s * q[2]], t = cross(u, v).map((x) => 2 * x), c = cross(u, t); return [v[0] + q[3] * t[0] + c[0], v[1] + q[3] * t[1] + c[1], v[2] + q[3] * t[2] + c[2]]; };
/** Distance from p (in the block's own frame, metres) to a block of half width a; n gets the direction away from it. */
export function apart(p, a, n) {
  const e = a * (1 - ROUND), q = p.map((v) => Math.abs(v) - e), o = q.map((v) => Math.max(v, 0)), l = Math.hypot(...o);
  if (l > 1e-9) { for (let i = 0; i < 3; i++) n[i] = o[i] / l * Math.sign(p[i] || 1); return l - a * ROUND; }
  const k = q[0] > q[1] ? (q[0] > q[2] ? 0 : 2) : q[1] > q[2] ? 1 : 2; n[0] = n[1] = n[2] = 0; n[k] = Math.sign(p[k] || 1); return q[k] - a * ROUND;
}
const KNOBS = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (Math.abs(x) + Math.abs(y) + Math.abs(z) > 1) KNOBS.push([x, y, z]); // round corners and edge middles, which do the touching
const GRAINS = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) GRAINS.push([x * 2 / 3, y * 2 / 3, z * 2 / 3]); // where the water presses

export class Ice {
  constructor() { this.b = []; this.knocks = []; }
  get n() { return this.b.length; }
  /** Fresh blocks, turned any way, that have already come to rest. */
  serve(rnd = Math.random) {
    this.b = Array.from({ length: BLOCKS }, (_, i) => { const t = 2 * Math.PI * (i + 0.35 * rnd()) / BLOCKS + 0.9, r = 0.027 + 0.003 * rnd(), q = [rnd() - 0.5, 2 * rnd() - 1, rnd() - 0.5, 1], l = Math.hypot(...q); return { p: [r * Math.cos(t), LIQUID_Y - 0.010, r * Math.sin(t)], v: [0, 0, 0], w: [0, 0, 0], q: q.map((x) => x / l), a: 0.0130 + 0.0012 * (rnd() - 0.5) }; });
    for (let i = 0; i < 240; i++) this._step(1 / 240, () => STILL, null, 6); this.knocks.length = 0;
  }
  clear() { this.b.length = 0; }
  /** Mass of all blocks, kg. */
  get mass() { return this.b.reduce((s, b) => s + ICE * 8 * b.a ** 3 * FULL, 0); }
  /** heat: joules that reached the drink. While there is ice it goes into melting it. Returns what is left over. */
  melt(heat) { const all = this.mass; if (!all || heat <= 0) return heat; const gone = heat / FUSION; for (const b of this.b) b.a *= Math.cbrt(Math.max(0, 1 - gone / all)); this.b = this.b.filter((b) => b.a > 0.002); return Math.max(0, gone - all) * FUSION; }
  /** look(x, z): [speed x, speed z, height, upward speed] of the surface. rod: { a: tip, dir, v, r, ball } or nothing. */
  step(dt, look, rod) { for (let i = 0; i < 4; i++) this._step(dt / 4, look, rod && { ...rod, a: rod.a.map((v, k) => v - rod.v[k] * dt * (3 - i) / 4) }, 0); }
  _step(dt, look, rod, calm) {
    for (const b of this.b) {
      const V = 8 * b.a ** 3 * FULL, m = ICE * V, F = [0, 0, 0], M = [0, 0, 0]; let wet = 0;
      for (const g of GRAINS) {
        const r = turn(b.q, g.map((x) => x * b.a)), x = b.p[0] + r[0], z = b.p[2] + r[2], s = look(x, z), top = LIQUID_Y + s[2], in_ = clamp((top - b.p[1] - r[1]) / (b.a * 0.667) + 0.5, 0, 1); if (!in_) continue; wet += in_ / 27;
        const u = cross(b.w, r), rel = [s[0] - b.v[0] - u[0], (s[3] || 0) - b.v[1] - u[1], s[1] - b.v[2] - u[2]], U = Math.hypot(...rel), k = in_ / 27 * (0.5 * RHO * 1.05 * 4 * b.a * b.a * U + 0.02 + calm * 0.01), f = [k * rel[0], k * rel[1] + in_ / 27 * RHO * V * G, k * rel[2]], t = cross(r, f); for (let i = 0; i < 3; i++) { F[i] += f[i]; M[i] += t[i]; }
      }
      F[1] -= m * G; const im = 1 / (m + 0.5 * RHO * V * wet), I = m * (2 * b.a) ** 2 / 6 * (1 + 0.35 * wet); for (let i = 0; i < 3; i++) { b.v[i] += dt * F[i] * im; b.w[i] = (b.w[i] + dt * M[i] / I) * (1 - dt * (0.8 * wet + calm)); }
    }
    const B = this.b; // they move first, and are put right after, so that nothing is left inside anything else
    for (const b of B) { for (let i = 0; i < 3; i++) b.p[i] += dt * b.v[i]; const [x, y, z] = b.w, [a, c, d, e] = b.q, h = dt / 2, q = [a + h * (x * e + y * d - z * c), c + h * (y * e + z * a - x * d), d + h * (z * e + x * c - y * a), e - h * (x * a + y * c + z * d)], l = Math.hypot(...q); b.q = q.map((v) => v / l); }
    for (let round = 0; round < 3; round++) {
      for (let i = 0; i < B.length; i++) for (let j = 0; j < B.length; j++) if (i !== j && Math.hypot(B[i].p[0] - B[j].p[0], B[i].p[1] - B[j].p[1], B[i].p[2] - B[j].p[2]) < 1.75 * (B[i].a + B[j].a)) this._meet(B[i], B[j]);
      if (rod) for (const b of B) this._poke(b, rod);
      for (const b of B) this._wall(b, 0.35);
    }
    for (const b of B) this._wall(b, 1); // last and in full, since the wall never gives way
  }
  /** An equal and opposite push at x along n that ends the approach. deep: overlap in metres. other: the second block, or a speed. */
  _push(b, x, n, deep, other, hard, share = 0.35) {
    const o = other?.q ? other : null, r = x.map((v, i) => v - b.p[i]), s = o && x.map((v, i) => v - o.p[i]), at = (c, d) => cross(c.w, d).map((v, i) => v + c.v[i]), vb = at(b, r), vo = o ? at(o, s) : other || [0, 0, 0], rel = vb.map((v, i) => v - vo[i]), vn = dot(rel, n), inv = (c, d, k) => { const m = ICE * 8 * c.a ** 3 * FULL, t = cross(d, k); return 1.25 / m * 0.65 + dot(t, t) / (m * (2 * c.a) ** 2 / 6 * 1.3); };
    if (vn < 0) { const K = inv(b, r, n) + (o ? inv(o, s, n) : 0), J = -(1 + (vn < -0.05 ? 0.25 : 0)) * vn / K, side = rel.map((v, i) => v - vn * n[i]), l = Math.hypot(...side), f = l > 1e-6 ? Math.min(0.04 * J, l / K) / l : 0, P = n.map((v, i) => J * v - f * side[i]); const give = (c, d, k) => { const m = ICE * 8 * c.a ** 3 * FULL, t = cross(d, P), I = m * (2 * c.a) ** 2 / 6 * 1.3; for (let i = 0; i < 3; i++) { c.v[i] += k * P[i] / m * 0.8; c.w[i] += k * t[i] / I; } }; give(b, r, 1); if (o) give(o, s, -1); if (vn < -0.03 && hard) this.knocks.push({ x: x[0], z: x[2], v: -vn, on: hard }); }
    const k = share * Math.max(0, deep - 0.00005); for (let i = 0; i < 3; i++) { b.p[i] += (o ? 0.5 : 1) * k * n[i]; if (o) o.p[i] -= 0.5 * k * n[i]; }
  }
  _meet(b, o) {
    const e = b.a * (1 - ROUND), n = [0, 0, 0]; let best = 0, X, N; for (const k of KNOBS) { const r = turn(b.q, k.map((v) => v * e)), x = r.map((v, i) => v + b.p[i]), d = apart(turn(o.q, x.map((v, i) => v - o.p[i]), -1), o.a, n) - b.a * ROUND; if (d < best) { best = d; N = turn(o.q, n); X = x.map((v, i) => v - N[i] * b.a * ROUND); } }
    if (best < 0) this._push(b, X, N, -best, o, 'ice');
  }
  _poke(b, rod) {
    const n = [0, 0, 0]; let best = 0, X, N; for (let i = 0; i < 12; i++) { const s = i ? 0.0035 + 0.0050 * i : rod.ball, r = i ? rod.r : rod.ball, x = rod.a.map((v, k) => v + rod.dir[k] * s), d = apart(turn(b.q, x.map((v, k) => v - b.p[k]), -1), b.a, n) - r; if (d < best) { best = d; N = turn(b.q, n).map((v) => -v); X = x.map((v, k) => v + N[k] * r); } }
    if (best < 0) this._push(b, X, N, Math.min(-best, 0.004) * 1.8, rod.v, 'rod');
  }
  _wall(b, share) {
    const e = b.a * (1 - ROUND), c = b.a * ROUND; for (const k of KNOBS) {
      const r = turn(b.q, k.map((v) => v * e)), x = r.map((v, i) => v + b.p[i]), l = Math.hypot(x[0], x[2]), y = x[1] - CUP.FLOOR_Y, R = innerRadius(clamp(y, 0.001, CUP.INNER_H)) - c; if (l > R) this._push(b, [x[0] * (1 + c / l), x[1], x[2] * (1 + c / l)], [-x[0] / l, 0, -x[2] / l], l - R, null, 'cup', share); if (y < c) this._push(b, [x[0], x[1] - c, x[2]], [0, 1, 0], c - y, null, 'cup', share); }
  }
}
const STILL = [0, 0, 0, 0];
/** The same blocks for the shaders. uIceAt: middle, its height counted from the drink's level at rest, and half the width (m). uIceQ: how it is turned. */
export const ICE_GLSL = /* glsl */`uniform vec4 uIceAt[${BLOCKS}], uIceQ[${BLOCKS}]; uniform int uIceN; const float ICE_ROUND = ${ROUND.toFixed(3)};
vec3 iceIn(int i, vec3 v) { vec3 u = -uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
vec3 iceOut(int i, vec3 v) { vec3 u = uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
float iceBody(vec3 p) { vec3 q = abs(p) - 1.0 + ICE_ROUND; return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - ICE_ROUND; } // in units of half the width
float iceFar(int i, vec3 p) { return uIceAt[i].w * iceBody(iceIn(i, p - uIceAt[i].xyz) / uIceAt[i].w); }
/** Where a ray enters and leaves block i, as lengths along it. */
vec2 iceSpan(int i, vec3 p, vec3 d) { vec3 k = iceIn(i, d); k = 1.0 / (abs(k) + 1e-5) * vec3(k.x < 0.0 ? -1.0 : 1.0, k.y < 0.0 ? -1.0 : 1.0, k.z < 0.0 ? -1.0 : 1.0); vec3 m = -iceIn(i, p - uIceAt[i].xyz) * k, h = abs(k) * uIceAt[i].w * 0.965, a = m - h, b = m + h; float s = max(0.0003 /* a film of the drink in between, or the last pixel beside the ice looks into clear ice */, max(a.x, max(a.y, a.z))), e = min(b.x, min(b.y, b.z)); return e > s ? vec2(s, e) : vec2(0.0); }
`;

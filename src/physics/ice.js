// Ice in the chilled coffee: rigid blocks that float because they weigh 917 grams a litre, ride on the drink, knock against the cup, the rod and each other, and melt from their edges in.
// A block feels the drink around it, not the drink it stands in: that one goes along with the block, and a block that followed it would follow itself and never come to rest.
import { CUP, LIQUID_Y, innerRadius } from './cup.js';

export const BLOCKS = 3, ROUND = 0.24; // how many, and how far the edges are round when it is served, as a share of half the width
const RHO = 1003, ICE = 917, G = 9.81, NU = 1.57e-6, FUSION = 334e3, CONDUCTS = 0.57, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ALONG = 0.5, TURNED = 0.35; // drink that must be moved out of the way, as a share of what the block displaces, and the same for turning
const PARTS = 4, ROUNDS = 8, SLOP = 0.00005, CUSHION = 0.012, HAND = 0.03; // steps in a sixtieth of a second; passes over all contacts; overlap that may stay (m); how fast the drink between two faces lets them meet (s); what a rod in a hand weighs at its lower end (kg)
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** How much of its cube a block with edges this round fills, and how much of the cube's surface it has. */
export const filled = (r) => { const e = 1 - r; return (8 * e ** 3 + 24 * e * e * r + 6 * Math.PI * e * r * r + 4 / 3 * Math.PI * r ** 3) / 8; };
const skinned = (r) => { const e = 1 - r; return (24 * e * e + 12 * Math.PI * e * r + 4 * Math.PI * r * r) / 24; };
/** An edge has the drink on two sides and a corner on three, so they melt faster than the faces: roundness of a block that was served with half width a0. */
export const roundness = (a, a0) => Math.min(1, (ROUND * a0 + 1.5 * (a0 - a)) / a);
/** Turns v by the quaternion q, or back. */
export const turn = (q, v, s = 1) => { const a = s * q[0], b = s * q[1], c = s * q[2], w = q[3], x = 2 * (b * v[2] - c * v[1]), y = 2 * (c * v[0] - a * v[2]), z = 2 * (a * v[1] - b * v[0]); return [v[0] + w * x + b * z - c * y, v[1] + w * y + c * x - a * z, v[2] + w * z + a * y - b * x]; };
/** Distance from p (in the block's own frame, metres) to a block of half width a with edges this round; n gets the direction away from it. */
export function apart(p, a, n, round = ROUND) { return near3(p[0], p[1], p[2], a, n, round); }
function near3(x, y, z, a, n, round) { // plain numbers, no lists: this runs some thousand times a picture
  const e = a * (1 - round), X = Math.abs(x) - e, Y = Math.abs(y) - e, Z = Math.abs(z) - e, i = X > 0 ? X : 0, j = Y > 0 ? Y : 0, k = Z > 0 ? Z : 0, l = Math.sqrt(i * i + j * j + k * k);
  if (l > 1e-9) { n[0] = x < 0 ? -i / l : i / l; n[1] = y < 0 ? -j / l : j / l; n[2] = z < 0 ? -k / l : k / l; return l - a * round; }
  n[0] = n[1] = n[2] = 0; if (X > Y && X > Z) { n[0] = x < 0 ? -1 : 1; return X - a * round; } if (Y > Z) { n[1] = y < 0 ? -1 : 1; return Y - a * round; } n[2] = z < 0 ? -1 : 1; return Z - a * round;
}
const KNOBS = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (Math.abs(x) + Math.abs(y) + Math.abs(z) > 1) KNOBS.push([x, y, z]); // round corners and edge middles, which do the touching
/** Where the drink presses on a block: the middles of 216 small cubes, each with its share of the volume. */
function grains(r) { const out = [], n = [0, 0, 0]; let all = 0; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) for (let k = 0; k < 6; k++) { const p = [(i - 2.5) / 3, (j - 2.5) / 3, (k - 2.5) / 3], w = clamp(0.5 - apart(p, 1, n, r) * 3, 0, 1); if (w > 0) { out.push(...p, w); all += w; } } for (let i = 3; i < out.length; i += 4) out[i] /= all; return Float32Array.from(out); }
const REACH = Array.from({ length: 65 }, (_, i) => innerRadius(i / 64 * CUP.INNER_H)), reach = (y) => { const t = clamp(y / CUP.INNER_H, 0, 1) * 64, i = Math.min(63, Math.floor(t)); return REACH[i] + (REACH[i + 1] - REACH[i]) * (t - i); }; // the cup's inner radius, quickly

const AREA = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = 0.006 * i, z = 0.006 * j, d = x * x + z * z; if (d < 0.0256 ** 2) AREA.push([x, z, Math.exp(-d / (2 * 0.0195 ** 2))]); } // places around a block, 6 mm apart, and how much each counts

export class Ice {
  constructor() { this.b = []; this.knocks = []; this.back = [0, 0]; this.kick = [0, 0]; }
  get n() { return this.b.length; }
  /** Fresh blocks, turned any way, that have already come to rest. */
  serve(rnd = Math.random) {
    this.b = Array.from({ length: BLOCKS }, (_, i) => { const t = 2 * Math.PI * (i + 0.35 * rnd()) / BLOCKS + 0.9, r = 0.027 + 0.003 * rnd(), y = Math.PI * rnd(), q = [0.16 * (rnd() - 0.5), Math.sin(y / 2), 0.16 * (rnd() - 0.5), Math.cos(y / 2)], l = Math.hypot(...q), a = 0.0130 + 0.0012 * (rnd() - 0.5); return { p: [r * Math.cos(t), LIQUID_Y - 0.010, r * Math.sin(t)], v: [0, 0, 0], w: [0, 0, 0], q: q.map((x) => x / l), a, a0: a, round: ROUND, flow: null }; });
    for (const b of this.b) this._weigh(b); for (let i = 0; i < 360; i++) this._part(1 / 240, null, 5); for (const b of this.b) { b.v.fill(0); b.w.fill(0); } this.knocks.length = 0;
  }
  clear() { this.b.length = 0; }
  /** Is there ice under (x, z) that stands out of the drink? Then the nearest place beside it, where what falls on it runs off to. */
  beside(x, z) { for (const b of this.b) { const X = x - b.p[0], Z = z - b.p[2], l = Math.hypot(X, Z), n = [0, 0, 0], r = turn(b.q, [X, LIQUID_Y + 0.001 - b.p[1], Z], -1); if (l > 1.5 * b.a || apart(r, b.a, n, b.round) > 0) continue; const a = l > 1e-4 ? [X / l, Z / l] : [1, 0], R = 1.35 * b.a + 0.002, at = [b.p[0] + a[0] * R, b.p[2] + a[1] * R], L = Math.hypot(...at), k = Math.min(1, (CUP.R - 0.004) / L); return { b, x: at[0] * k, z: at[1] * k }; } return null; }
  /** The place nearest to (x, z) where a rod leaning by `dir` goes in beside the ice, as a hand would find it. */
  gap(x, z, dir) {
    const n = [0, 0, 0], room = (X, Z) => { let least = 0.004; for (const b of this.b) for (let k = -1; k <= 1; k++) { const y = b.p[1] + 0.8 * k * b.a, t = (y - LIQUID_Y) / dir[1]; least = Math.min(least, apart(turn(b.q, [X + dir[0] * t - b.p[0], y - b.p[1], Z + dir[2] * t - b.p[2]], -1), b.a, n, b.round) - 0.0036); } return least; };
    let best = [x, z], cost = 1e9; for (let i = 0; i < 73; i++) { const ring = i ? 1 + Math.floor((i - 1) / 12) : 0, a = i * 0.5236 + ring * 0.26, X = x + 0.006 * ring * Math.cos(a), Z = z + 0.006 * ring * Math.sin(a); if (Math.hypot(X, Z) > 0.9 * CUP.R) continue; const c = 0.006 * ring + 12 * Math.max(0, 0.0015 - room(X, Z)); if (c < cost) { cost = c; best = [X, Z]; } } return best;
  }
  /** Something of this momentum (kg m/s, down) lands on block b at (x, z). */
  hit(b, x, z, p) { const r = [x - b.p[0], LIQUID_Y - b.p[1], z - b.p[2]], t = cross(r, [0, -p, 0]); b.v[1] -= p * b.im; for (let i = 0; i < 3; i++) b.w[i] += t[i] * b.ii; }
  /** Mass of all blocks, kg. */
  get mass() { return this.b.reduce((s, b) => s + b.m, 0); }
  /** What follows from its size: how round it is, what it displaces, weighs, and how hard it is to turn. */
  _weigh(b) { const r = roundness(b.a, b.a0); if (!b.g || Math.abs(r - b.round) > 0.02) b.g = grains(r); b.round = r; b.V = 8 * b.a ** 3 * filled(r); b.m = ICE * b.V; b.I = b.m * (2 * b.a) ** 2 / 6 * (1 - 0.4 * r) /* a ball: two fifths of m a^2 */; b.big = b.a * (Math.sqrt(3) * (1 - r) + r) /* out to its corners */; b.im = 1 / (b.m + ALONG * RHO * b.V * 0.91); b.ii = 1 / (b.I * (1 + TURNED)); }
  /** The drink, T degrees warm, melts the ice for dt seconds. Returns the heat that took, in joules. What the melting leaves is fresh and lighter than coffee, so it rises along the ice by itself (Nusselt number 26 for 26 mm); a drink that moves past does more. */
  thaw(dt, T) {
    let all = 0; for (const b of this.b) { const L = 2 * b.a, f = b.flow, U = f ? Math.hypot(f[0] - b.v[0], f[3] - b.v[1], f[1] - b.v[2]) + 0.7 * b.a * Math.hypot(b.w[0], b.w[1] - f[6], b.w[2]) : 0, still = 26 * (L / 0.026) ** 0.75, past = 0.6 * Math.sqrt(U * L / NU) * 2.22, Nu = Math.cbrt(still ** 3 + past ** 3), heat = Math.min(b.m * FUSION, Nu * CONDUCTS / L * 24 * b.a * b.a * skinned(b.round) * 0.91 * Math.max(0, T) * dt); all += heat; this._shrink(b, heat / FUSION); }
    this.b = this.b.filter((b) => b.a > 0.0012); return all;
  }
  /** Takes dm kilograms off a block. */
  _shrink(b, dm) { const want = Math.max(0, b.m - dm), of = (a) => ICE * 8 * a ** 3 * filled(roundness(a, b.a0)); let a = b.a; for (let i = 0; i < 4; i++) { const m = of(a), d = (of(a * 1.001) - m) / (a * 0.001); a = clamp(a - (m - want) / d, 0.2 * b.a, b.a); } b.a = want > 0 ? a : 0; if (b.a > 0) this._weigh(b); }
  /**
   * look(x, z, deep): [speed x, speed z, height, upward speed] of the drink, its speed as the mean over `deep` metres. rod: { a: tip, dir, v, r, ball } or nothing.
   * Afterwards `back` says how far (x, z) the ice has pushed the rod aside, and `kick` how much speed it took from it. Sideways a rod in a hand weighs no more than a few blocks do; the hand then pulls it on.
   */
  step(dt, look, rod) { this.back[0] = this.back[1] = this.kick[0] = this.kick[1] = 0; const from = rod && rod.v.slice(); for (const b of this.b) this._feel(b, look, dt); for (let i = 1; i <= PARTS; i++) { for (const b of this.b) if (b.next) { const k = 1 / (PARTS - i + 1), f = b.flow, n = b.next, u = f[0], w = f[1]; for (let j = 0; j < 7; j++) f[j] += k * (n[j] - f[j]); b.carry = [f[0] - u, f[1] - w]; } else b.carry = null; this._part(dt / PARTS, rod && { ...rod, v: [from[0] + this.kick[0], from[1], from[2] + this.kick[1]], a: [rod.a[0] - from[0] * dt * (PARTS - i) / PARTS + this.back[0], rod.a[1] - from[1] * dt * (PARTS - i) / PARTS, rod.a[2] - from[2] * dt * (PARTS - i) / PARTS + this.back[1]] }, 0); } }
  /**
   * What the drink does round about a block: speed x and z, height, upward speed, slope x and z, how fast it turns.
   * Averaged over an area two blocks wide, nearer places counting more, those behind the wall left out, and for its motion those in a block, too. That is also how a deep block feels waves: pressure under a short one dies away within its own length, so a drop's crater beside the ice hardly pulls at it.
   */
  _feel(b, look, dt) {
    const S = this.spots ||= new Float64Array(7 * AREA.length), cx = b.p[0] + b.v[0] * dt, cz = b.p[2] + b.v[2] * dt, m = [0, 0, 0, 0, 0, 0]; /* where it will be at the end of this step: a pull that lags behind a circling block would drive it on */ let n = 0, all = 0, free = 1e-9, mx = 0, mz = 0;
    for (const [x, z, w] of AREA) { const X = cx + x, Z = cz + z, d = x * x + z * z; if (X * X + Z * Z > (CUP.R - 0.002) ** 2) continue; let in_ = d < (1.2 * b.a) ** 2; for (const o of this.b) if (o !== b && (X - o.p[0]) ** 2 + (Z - o.p[2]) ** 2 < (1.2 * o.a) ** 2) in_ = true; const q = look(X, Z, 1.8 * b.a), i = 7 * n++; S[i] = x; S[i + 1] = z; S[i + 2] = q[0]; S[i + 3] = q[1]; S[i + 4] = q[2]; S[i + 5] = w; all += w; m[0] += w * x; m[1] += w * z; const k = S[i + 6] = in_ ? 0 : w; free += k; mx += k * x; mz += k * z; m[2] += k * q[0]; m[3] += k * q[1]; m[5] += k * q[3]; }
    if (n < 5) { b.flow ||= [0, 0, 0, 0, 0, 0, 0]; b.next = null; return; } m[0] /= all; m[1] /= all; mx /= free; mz /= free; m[2] /= free; m[3] /= free; m[5] /= free;
    let spin = 0, r2 = 1e-8; for (let i = 0; i < 7 * n; i += 7) { const x = S[i] - mx, z = S[i + 1] - mz, w = S[i + 6]; spin += w * ((S[i + 2] - m[2]) * z - (S[i + 3] - m[3]) * x); r2 += w * (x * x + z * z); } spin /= r2;
    const bowl = spin * spin / 19.62; for (let i = 0; i < 7 * n; i += 7) { S[i + 4] -= bowl * ((cx + S[i]) ** 2 + (cz + S[i + 1]) ** 2); m[4] += S[i + 5] * S[i + 4] / all; } // a turning drink is a bowl: what is left after taking that away is flat enough for a plane
    const firm = all * 4e-6; let xx = firm, xz = 0, zz = firm, hx = 0, hz = 0; for (let i = 0; i < 7 * n; i += 7) { const x = S[i] - m[0], z = S[i + 1] - m[1], h = S[i + 4] - m[4], w = S[i + 5]; xx += w * x * x; xz += w * x * z; zz += w * z * z; hx += w * x * h; hz += w * z * h; }
    const d = xx * zz - xz * xz, sx = (hx * zz - hz * xz) / d, sz = (hz * xx - hx * xz) / d, f = [m[2] - spin * mz, m[3] + spin * mx, m[4] - sx * m[0] - sz * m[1] + bowl * (cx * cx + cz * cz), m[5], clamp(sx + 2 * bowl * cx, -0.5, 0.5), clamp(sz + 2 * bowl * cz, -0.5, 0.5), spin]; if (free < 0.1 * all && b.flow) { f[0] = b.flow[0]; f[1] = b.flow[1]; f[3] = b.flow[3]; f[6] = b.flow[6]; } /* hemmed in on all sides */ b.next = f; if (!b.flow) b.flow = f.slice();
  }
  _part(dt, rod, calm) {
    if (rod) rod.was = rod.v.slice(); const B = this.b; for (const b of B) {
      const f = b.flow || STILL, F = [0, -b.m * G, 0], M = [0, 0, 0], weight = RHO * b.V * G, e = b.a / 3; let wet = 0;
      { const [qx, qy, qz, qw] = b.q, a = b.a, g = b.g, xx = a * (1 - 2 * (qy * qy + qz * qz)), xy = a * 2 * (qx * qy - qz * qw), xz = a * 2 * (qx * qz + qy * qw), yx = a * 2 * (qx * qy + qz * qw), yy = a * (1 - 2 * (qx * qx + qz * qz)), yz = a * 2 * (qy * qz - qx * qw), zx = a * 2 * (qx * qz - qy * qw), zy = a * 2 * (qy * qz + qx * qw), zz = a * (1 - 2 * (qx * qx + qy * qy)), h0 = LIQUID_Y + f[2] - b.p[1]; let X = 0, Y = 0, Z = 0;
        for (let i = 0; i < g.length; i += 4) { const u = g[i], v = g[i + 1], w = g[i + 2], rx = xx * u + xy * v + xz * w, ry = yx * u + yy * v + yz * w, rz = zx * u + zy * v + zz * w, t = (h0 + f[4] * rx + f[5] * rz - ry) / e + 0.5; if (t <= 0) continue; const k = (t < 1 ? t : 1) * g[i + 3]; wet += k; X += k * rx; Y += k * ry; Z += k * rz; }
        const up = weight * wet, px = -up * f[4], pz = -up * f[5]; F[0] += px; F[1] += up; F[2] += pz; M[0] += weight * (-Y * f[5] - Z); M[1] += weight * (-Z * f[4] + X * f[5]); M[2] += weight * (X + Y * f[4]); } // pressure: it rises with depth, and toward where the drink stands higher
      const lead = (1 + ALONG) * RHO * b.V * b.im, rel = [f[0] - b.v[0], f[3] - b.v[1], f[1] - b.v[2]], U = Math.hypot(...rel), A = 4 * b.a * b.a * (1 - 0.215 * b.round), small = Math.sqrt(0.013 / b.a);
      const share = (0.5 * RHO * (1.05 - 0.55 * b.round) * A * U * b.im + 0.35 * small + calm) * wet, up = share + 4.2 * small * wet /* bobbing also sends waves away */, to = [f[0], f[3], f[1]];
      for (let i = 0; i < 3; i++) { const k = i === 1 ? up : share, push = i === 1 ? dt * F[1] * b.im : b.carry ? wet * lead * b.carry[i >> 1] : 0; b.v[i] = (b.v[i] + push + dt * k * to[i]) / (1 + dt * k); } /* whatever speeds the drink up speeds the ice in it up as well, and a little more, as it is lighter. Taking that from the drink's own motion, not from how its surface slopes, leaves nothing that could set ice going in a drink that stands still */
      const W = Math.hypot(b.w[0], b.w[1] - f[6], b.w[2]), tilt = (2.4 * small + 0.7 * W + calm) * wet, yaw = (0.8 * small + 0.5 * W + calm) * wet; b.w[0] = (b.w[0] + dt * M[0] * b.ii) / (1 + dt * tilt); b.w[1] = (b.w[1] + dt * (M[1] * b.ii + yaw * f[6])) / (1 + dt * yaw); b.w[2] = (b.w[2] + dt * M[2] * b.ii) / (1 + dt * tilt); { const k = 1 / (b.im * RHO * 4.18879 * (1.12 * b.a) ** 3); (b.grip ||= [0, 0, 0])[0] = b.grip[2] = k * share; b.grip[1] = k * up; } /* the same push on the drink in its place, which weighs so much (solver.js) */ b.fast = Math.hypot(...b.v); b.spun = Math.hypot(...b.w) * b.a;
    }
    this._contacts(rod, 0.0006); this._solve(dt, rod); if (rod) { this.back[0] += dt * (rod.v[0] - rod.was[0]); this.back[1] += dt * (rod.v[2] - rod.was[2]); this.kick[0] += rod.v[0] - rod.was[0]; this.kick[1] += rod.v[2] - rod.was[2]; }
    for (const b of B) { for (let i = 0; i < 3; i++) b.p[i] += dt * b.v[i]; this._spin(b, b.w, dt); }
    for (let k = 0; k < 2; k++) { this._contacts(rod, 0); for (const c of this.c) { const d = Math.min(0.0008, 0.6 * (c.d - SLOP)); if (d <= 0) continue; const s = d / (this._inv(c.b, c.r, c.n) + (c.o ? this._inv(c.o, c.s, c.n) : 0)); this._nudge(c.b, c.r, c.n, s); if (c.o) this._nudge(c.o, c.s, c.n, -s); } } // overlap is taken out of the places alone, so that it never turns into speed
    for (const b of B) { if (!this._byWall(b, 0)) continue; let out = 0, X = 0, Z = 0; const e = b.a * (1 - b.round), r = b.a * b.round; for (const k of KNOBS) { const q = turn(b.q, [k[0] * e, k[1] * e, k[2] * e]), x = q[0] + b.p[0], z = q[2] + b.p[2], l = Math.hypot(x, z), y = q[1] + b.p[1] - CUP.FLOOR_Y; const d = l + r - reach(Math.max(0.001, y)); if (d > out) { out = d; X = x / l; Z = z / l; } if (y < r) b.p[1] += r - y; } b.p[0] -= out * X; b.p[2] -= out * Z; } // the wall never gives way
    if (rod) for (const b of B) { const c = this._rod(b, rod, 0); if (c && c.d > 0.0004) { const l = Math.hypot(c.n[0], c.n[2]); if (l > 0.3) { const d = Math.min(0.0006, c.d); this.back[0] -= c.n[0] / l * d; this.back[1] -= c.n[2] / l * d; rod.a[0] -= c.n[0] / l * d; rod.a[2] -= c.n[2] / l * d; } } }
  }
  _spin(b, w, dt) { const [x, y, z] = w, [a, c, d, e] = b.q, h = dt / 2, q = [a + h * (x * e + y * d - z * c), c + h * (y * e + z * a - x * d), d + h * (z * e + x * c - y * a), e - h * (x * a + y * c + z * d)], l = Math.hypot(...q); b.q = q.map((v) => v / l); }
  _nudge(b, r, n, s) { const t = cross(r, n); for (let i = 0; i < 3; i++) b.p[i] += s * b.im * n[i]; this._spin(b, t, s * b.ii); }
  /** Is it close enough to the cup for a closer look? */
  _byWall(b, near) { const y = b.p[1] - b.big - near - CUP.FLOOR_Y; return y < 0 || Math.hypot(b.p[0], b.p[2]) + b.big + near > reach(y); }
  /** How easily a push along n at r moves that spot. */
  _inv(b, r, n) { const t = cross(r, n); return b.im + dot(t, t) * b.ii; }
  /** All places where something touches, or will within `near` metres. Those with the rod come first and those with the wall last: the last word counts most. */
  _contacts(rod, near) {
    const B = this.b, C = this.c = [], n = [0, 0, 0]; if (rod) for (const b of B) { const c = this._rod(b, rod, near); if (c) C.push(c); }
    for (let i = 0; i < B.length; i++) for (let j = 0; j < B.length; j++) { const b = B[i], o = B[j]; if (i === j || Math.hypot(b.p[0] - o.p[0], b.p[1] - o.p[1], b.p[2] - o.p[2]) > b.big + o.big + near) continue; const e = b.a * (1 - b.round), k = b.a * b.round; for (const q of KNOBS) { const r = turn(b.q, [q[0] * e, q[1] * e, q[2] * e]), x = [r[0] + b.p[0] - o.p[0], r[1] + b.p[1] - o.p[1], r[2] + b.p[2] - o.p[2]], d = k - apart(turn(o.q, x, -1), o.a, n, o.round); if (d < -near) continue; const N = turn(o.q, n); C.push({ b, o, n: N, r: r.map((v, c) => v - N[c] * k), s: x.map((v, c) => v - N[c] * k), d, on: 'ice', j: 0, t: [0, 0, 0] }); } }
    for (const b of B) { if (!this._byWall(b, near)) continue; const e = b.a * (1 - b.round), k = b.a * b.round; for (const q of KNOBS) { const r = turn(b.q, [q[0] * e, q[1] * e, q[2] * e]), x = r[0] + b.p[0], z = r[2] + b.p[2], l = Math.hypot(x, z), y = Math.max(0.001, r[1] + b.p[1] - CUP.FLOOR_Y), lean = clamp((reach(y + 0.001) - reach(y - 0.001)) / 0.002, 0, 3), c = 1 / Math.hypot(1, lean), d = (l - reach(y)) * c + k; if (d >= -near) { const N = [-x / l * c, lean * c, -z / l * c]; C.push({ b, o: null, n: N, r: r.map((v, i) => v - N[i] * k), d, on: 'cup', j: 0, t: [0, 0, 0] }); } if (y < k + near) C.push({ b, o: null, n: [0, 1, 0], r: [r[0], r[1] - k, r[2]], d: k - y, on: 'cup', j: 0, t: [0, 0, 0] }); } }
  }
  /** Where the rod touches a block: the nearest point of its axis. The distance to a block has one lowest point along a line, so halving finds it. */
  _rod(b, rod, near) {
    const o = [0, 1, 2].map((i) => rod.a[i] - b.p[i]), m = dot(o, rod.dir); { const t = clamp(-m, 0, 0.07), x = o[0] + rod.dir[0] * t, y = o[1] + rod.dir[1] * t, z = o[2] + rod.dir[2] * t; if (Math.hypot(x, y, z) > b.big + rod.ball + near) return null; }
    const n = [0, 0, 0], A = turn(b.q, o, -1), D = turn(b.q, rod.dir, -1), far = (s) => near3(A[0] + D[0] * s, A[1] + D[1] * s, A[2] + D[2] * s, b.a, n, b.round); let lo = 0, hi = 0.07, x = 0.02674, y = 0.04326, fx = far(x), fy = far(y); for (let i = 0; i < 15; i++) if (fx < fy) { hi = y; y = x; fy = fx; x = lo + 0.381966 * (hi - lo); fx = far(x); } else { lo = x; x = y; fx = fy; y = lo + 0.618034 * (hi - lo); fy = far(y); }
    let s = (lo + hi) / 2, d = rod.r - far(s), thick = rod.r; const tip = rod.ball - far(rod.ball); if (tip > d) { s = rod.ball; d = tip; thick = rod.ball; } if (d < -near) return null; far(s); const N = turn(b.q, n).map((v) => -v), at = [0, 1, 2].map((i) => rod.a[i] + rod.dir[i] * s + N[i] * thick - b.p[i]);
    if (Math.abs(N[1]) > 0.8) { const l = Math.hypot(b.p[0] - rod.a[0], b.p[2] - rod.a[2]) || 1, k = 0.5; N[0] += k * (b.p[0] - rod.a[0]) / l; N[2] += k * (b.p[2] - rod.a[2]) / l; const m = Math.hypot(...N); for (let i = 0; i < 3; i++) N[i] /= m; } // set down on top of a block, it slips off to one side
    return { b, o: null, n: N, r: at, d, on: 'rod', rod, v: rod.v, j: 0, t: [0, 0, 0] };
  }
  /** Pushes that end every approach, each at least nought and with its friction, passed over until they agree. */
  _solve(dt, rod) {
    const C = this.c; if (!C.length) return; const rel = (c) => { const u = cross(c.b.w, c.r), v = c.o ? cross(c.o.w, c.s) : null; return [0, 1, 2].map((i) => c.b.v[i] + u[i] - (v ? c.o.v[i] + v[i] : c.v ? c.v[i] : 0)); }, give = (b, r, P, k) => { const t = cross(r, P); for (let i = 0; i < 3; i++) { b.v[i] += k * P[i] * b.im; b.w[i] += k * t[i] * b.ii; } };
    for (const c of C) { const v = dot(rel(c), c.n); c.k = 1 / (this._inv(c.b, c.r, c.n) + (c.o ? this._inv(c.o, c.s, c.n) : c.rod ? (c.n[0] ** 2 + c.n[2] ** 2) / HAND : 0)); c.to = c.d < 0 ? c.d / Math.max(dt, c.on === 'rod' ? dt : CUSHION) /* the drink between two faces has to get out first */ : v < -0.08 ? -0.12 * v : 0; if (v < -0.03 && c.d > -0.0003 && (c.b.met || 0) <= 0) { this.knocks.push({ x: c.b.p[0] + c.r[0], z: c.b.p[2] + c.r[2], v: -v, on: c.on }); c.b.met = 0.06; } }
    for (let k = 0; k < ROUNDS; k++) for (const c of C) {
      const v = rel(c), vn = dot(v, c.n), j = Math.max(0, c.j + (c.to - vn) * c.k), dj = j - c.j; c.j = j; if (dj) { give(c.b, c.r, c.n, dj); if (c.o) give(c.o, c.s, c.n, -dj); else if (c.rod) { c.v[0] -= dj * c.n[0] / HAND; c.v[2] -= dj * c.n[2] / HAND; } } if (!j) continue;
      const u = rel(c), un = dot(u, c.n), t = u.map((q, i) => c.t[i] - 0.5 * c.k * (q - un * c.n[i])), l = Math.hypot(...t), most = 0.04 * j, f = l > most ? most / l : 1, P = t.map((q, i) => q * f - c.t[i]); c.t = t.map((q) => q * f); give(c.b, c.r, P, 1); if (c.o) give(c.o, c.s, P, -1); // wet ice: hardly any friction
    }
    const fast = rod ? Math.hypot(...rod.was) : 0; for (const b of this.b) { b.met = (b.met || 0) - dt; const most = Math.max(b.fast, 1.15 * fast, ...this.b.map((o) => o.fast)) + 0.002, v = Math.hypot(...b.v); if (v > most) for (let i = 0; i < 3; i++) b.v[i] *= most / v; const w = Math.hypot(...b.w) * b.a, top = Math.max(b.spun, 1.2 * most); if (w > top) for (let i = 0; i < 3; i++) b.w[i] *= top / w; } // nothing leaves a knock faster than what struck it
  }
}
const STILL = [0, 0, 0, 0, 0, 0, 0];
/** The same blocks for the shaders. uIceAt: middle, its height counted from the drink's level at rest, and half the width (m). uIceQ: how it is turned. uIceR: how round its edges are. */
export const ICE_GLSL = /* glsl */`uniform vec4 uIceAt[${BLOCKS}], uIceQ[${BLOCKS}]; uniform float uIceR[${BLOCKS}]; uniform int uIceN;
vec3 iceIn(int i, vec3 v) { vec3 u = -uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
vec3 iceOut(int i, vec3 v) { vec3 u = uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
float iceBody(vec3 p, float r) { vec3 q = abs(p) - 1.0 + r; return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r; } // in units of half the width
float iceFar(int i, vec3 p) { return uIceAt[i].w * iceBody(iceIn(i, p - uIceAt[i].xyz) / uIceAt[i].w, uIceR[i]); }
/** Where a ray enters and leaves block i, as lengths along it. */
vec2 iceSpan(int i, vec3 p, vec3 d) { vec3 k = iceIn(i, d); k = 1.0 / (abs(k) + 1e-5) * vec3(k.x < 0.0 ? -1.0 : 1.0, k.y < 0.0 ? -1.0 : 1.0, k.z < 0.0 ? -1.0 : 1.0); vec3 m = -iceIn(i, p - uIceAt[i].xyz) * k, h = abs(k) * uIceAt[i].w * 0.99, a = m - h, b = m + h; float s = max(0.0003 /* a film of the drink in between, or the last pixel beside the ice looks into clear ice */, max(a.x, max(a.y, a.z))), e = min(b.x, min(b.y, b.z)); { vec3 o = p - uIceAt[i].xyz; float R = uIceAt[i].w * mix(1.7, 1.0, uIceR[i]), h = dot(o, d), g = h * h - dot(o, o) + R * R; if (g <= 0.0) return vec2(0.0); g = sqrt(g); s = max(s, -h - g); e = min(e, -h + g); } /* a ball cuts the corners off, more and more the rounder the block is */ return e > s ? vec2(s, e) : vec2(0.0); }
`;

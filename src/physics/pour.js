// The cream stream and everything that flies: a falling jet, its break-up into drops, splashes and bubbles.
import { G, CUP, LIQUID_Y } from './cup.js';

/** Radius of a falling stream: it speeds up, so it must thin (flow rate stays constant). */
export const jetRadius = (r0, v0, drop) => r0 * Math.pow(1 + 2 * G * drop / (v0 * v0), -0.25);
/** Time for the fastest-growing ripple on a thin inviscid stream to pinch it off (Rayleigh, Plateau). */
export const breakupTime = (r, rho, sigma, noise = 0.012) => Math.log(1 / noise) / (0.34 * Math.sqrt(sigma / (rho * r * r * r)));

/** Path of the stream from the lip: sample i sits at time t_i after leaving the lip. */
export function jetPath(lip, v, r0, n, yEnd, out) {
  const vy = v[1], tEnd = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * G * (lip[1] - yEnd)))) / G, sp0 = Math.hypot(v[0], v[1], v[2]);
  for (let i = 0; i < n; i++) {
    const t = tEnd * i / (n - 1), sp = Math.hypot(v[0], vy - G * t, v[2]);
    out[i * 4] = lip[0] + v[0] * t; out[i * 4 + 1] = lip[1] + vy * t - 0.5 * G * t * t; out[i * 4 + 2] = lip[2] + v[2] * t;
    out[i * 4 + 3] = r0 * Math.sqrt(sp0 / sp);
  }
  return { time: tEnd, speed: Math.hypot(v[0], vy - G * tEnd, v[2]), vy: vy - G * tEnd };
}

/** Droplets are plain ballistic points with air drag. */
export class Droplets {
  constructor(max = 160) { this.max = max; this.n = 0; this.d = new Float32Array(max * 8); } // x y z r, vx vy vz, kind (0 coffee .. 1 cream)
  add(x, y, z, r, vx, vy, vz, kind) { if (this.n >= this.max) return; this.d.set([x, y, z, r, vx, vy, vz, kind], this.n++ * 8); }
  /** Splash of a drop or stream that lands with speed v: the Weber number decides whether anything flies. */
  splash(x, z, r, v, rho, sigma, kind, rnd) {
    const We = rho * v * v * 2 * r / sigma; if (We < 90) return 0;
    const n = Math.min(9, Math.floor((We - 70) / 45 * (0.5 + rnd())));
    for (let i = 0; i < n; i++) { const a = rnd() * 6.2832, up = v * (0.25 + 0.4 * rnd()), out = v * (0.08 + 0.2 * rnd()); this.add(x + Math.cos(a) * r, LIQUID_Y + 0.001, z + Math.sin(a) * r, r * (0.14 + 0.2 * rnd()), Math.cos(a) * out, up, Math.sin(a) * out, kind); }
    return n;
  }
  /** onLand(x, z, r, vy, kind, where) with where = 'cup' | 'table'. */
  step(dt, onLand) {
    const d = this.d; let w = 0;
    for (let i = 0; i < this.n; i++) {
      const o = i * 8, r = d[o + 3], sp = Math.hypot(d[o + 4], d[o + 5], d[o + 6]), drag = 0.5 * 1.2 * 0.6 * sp / (990 * 4 / 3 * r); // drag deceleration per unit velocity
      d[o + 4] -= d[o + 4] * drag * dt; d[o + 5] -= (G + d[o + 5] * drag) * dt; d[o + 6] -= d[o + 6] * drag * dt;
      const y0 = d[o + 1]; d[o] += d[o + 4] * dt; d[o + 1] += d[o + 5] * dt; d[o + 2] += d[o + 6] * dt;
      const inside = Math.hypot(d[o], d[o + 2]) < CUP.R;
      if (inside && y0 >= LIQUID_Y && d[o + 1] < LIQUID_Y) { onLand(d[o], d[o + 2], r, d[o + 5], d[o + 7], 'cup'); continue; }
      if (d[o + 1] < r) { onLand(d[o], d[o + 2], r, d[o + 5], d[o + 7], 'table'); continue; }
      if (w !== i) d.copyWithin(w * 8, o, o + 8); w++;
    }
    this.n = w;
  }
}

/** Bubbles ride the surface flow, are drawn together by the dimples they make (the Cheerios effect), and pop. */
export class Bubbles {
  constructor(max = 260, rnd = Math.random) { this.max = max; this.rnd = rnd; this.n = 0; this.d = new Float32Array(max * 4); this.life = new Float32Array(max); }
  add(x, z, r, life) { if (this.n >= this.max) { this.n--; this.d.copyWithin(0, 4, this.max * 4); this.life.copyWithin(0, 1); } this.d.set([x, z, r, 0], this.n * 4); this.life[this.n++] = life; }
  /** Neighbours that touch become one bigger bubble after a few seconds, up to 3.6 mm across. */
  _merge(dt) { const d = this.d; for (let i = 0; i < this.n; i++) for (let j = i + 1; j < this.n; j++) { const a = i * 4, b = j * 4, r = d[a + 2], q = d[b + 2]; if (Math.abs(d[a] - d[b]) > r + q || Math.hypot(d[a] - d[b], d[a + 1] - d[b + 1]) > (r + q) * 1.02 || this.rnd() > dt * 0.4) continue; const v = r ** 3 + q ** 3; if (v > 5.8e-9) continue; const k = q ** 3 / v; d[a] += (d[b] - d[a]) * k; d[a + 1] += (d[b + 1] - d[a + 1]) * k; d[a + 2] = Math.cbrt(v); this.life[i] = Math.max(this.life[i], this.life[j]); this.life[j] = 0; } }
  /** sample(x, z, out) gives the surface velocity in m/s. */
  step(dt, sample) {
    this._merge(dt); const d = this.d, v = [0, 0], cell = 0.008, grid = new Map(); let w = 0;
    for (let i = 0; i < this.n; i++) { const k = Math.floor(d[i * 4] / cell) * 4096 + Math.floor(d[i * 4 + 1] / cell); let g = grid.get(k); if (!g) grid.set(k, g = []); g.push(i); }
    for (let i = 0; i < this.n; i++) {
      const o = i * 4; sample(d[o], d[o + 1], v); let ax = 0, az = 0; const cx = Math.floor(d[o] / cell), cz = Math.floor(d[o + 1] / cell);
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const g = grid.get((cx + q) * 4096 + cz + p); if (!g) continue; for (const j of g) { if (j === i) continue; const dx = d[j * 4] - d[o], dz = d[j * 4 + 1] - d[o + 1], L = Math.hypot(dx, dz) || 1e-6, gap = L - (d[o + 2] + d[j * 4 + 2]); const f = gap > 0 ? 0.0065 * Math.exp(-gap / 0.0023) : Math.max(-0.05, gap * 22); ax += dx / L * f; az += dz / L * f; } }
      const r = Math.hypot(d[o], d[o + 1]), rim = CUP.R - d[o + 2] - r; if (rim < 0.012) { const f = 0.008 * Math.exp(-Math.max(0, rim) / 0.0023); ax += d[o] / r * f; az += d[o + 1] / r * f; } // the meniscus draws them to the wall
      d[o] += (v[0] + ax) * dt; d[o + 1] += (v[1] + az) * dt;
      const r2 = Math.hypot(d[o], d[o + 1]), lim = CUP.R - d[o + 2]; if (r2 > lim) { d[o] *= lim / r2; d[o + 1] *= lim / r2; }
    }
    for (let i = 0; i < this.n; i++) { this.life[i] -= dt; if (this.life[i] <= 0) continue; if (w !== i) { d.copyWithin(w * 4, i * 4, i * 4 + 4); this.life[w] = this.life[i]; } d[w * 4 + 3] = Math.min(1, this.life[w] * 6); w++; }
    this.n = w;
  }
}

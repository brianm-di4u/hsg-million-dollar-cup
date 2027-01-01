// The cream stream and everything that flies: a falling jet and its break-up into drops.
import { G, CUP, RIM_Y } from './cup.js';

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
  return { time: tEnd, across: Math.hypot(v[0], v[2]) * tEnd, speed: Math.hypot(v[0], vy - G * tEnd, v[2]), vy: vy - G * tEnd };
}

/** Droplets are plain ballistic points with air drag. */
export class Droplets {
  constructor(max = 160) { this.max = max; this.n = 0; this.d = new Float32Array(max * 8); } // x y z r, vx vy vz, kind (0 coffee .. 1 cream)
  add(x, y, z, r, vx, vy, vz, kind) { if (this.n >= this.max) return; this.d.set([x, y, z, r, vx, vy, vz, kind], this.n++ * 8); }
  /** onLand(x, z, r, vy, kind, where, ago) with where = 'cup' | 'table'; ago: seconds since it touched the drink. level(x, z): height of the drink there. */
  step(dt, onLand, level) {
    const d = this.d; let w = 0;
    for (let i = 0; i < this.n; i++) {
      const o = i * 8, r = d[o + 3], sp = Math.hypot(d[o + 4], d[o + 5], d[o + 6]), drag = 0.5 * 1.2 * 0.6 * sp / (990 * 4 / 3 * r); // drag deceleration per unit velocity
      d[o + 4] -= d[o + 4] * drag * dt; d[o + 5] -= (G + d[o + 5] * drag) * dt; d[o + 6] -= d[o + 6] * drag * dt;
      d[o] += d[o + 4] * dt; d[o + 1] += d[o + 5] * dt; d[o + 2] += d[o + 6] * dt;
      const l = Math.hypot(d[o], d[o + 2]), wall = CUP.RIM_R - r; let inside = l < CUP.RIM_R + CUP.WALL / 2; if (inside && l > wall && d[o + 1] < RIM_Y) { d[o] *= wall / l; d[o + 2] *= wall / l; d[o + 4] = d[o + 6] = 0; } /* what meets the wall runs down it */ const y = inside ? level(d[o], d[o + 2]) : -1;
      if (inside && d[o + 1] - r < y && d[o + 5] < 0) { onLand(d[o], d[o + 2], r, d[o + 5], d[o + 7], 'cup', Math.min(dt, (y - d[o + 1] + r) / -d[o + 5]), [d[o + 4], d[o + 6]]); continue; }
      if (d[o + 1] < r) { onLand(d[o], d[o + 2], r, d[o + 5], d[o + 7], 'table'); continue; }
      if (w !== i) d.copyWithin(w * 8, o, o + 8); w++;
    }
    this.n = w;
  }
}

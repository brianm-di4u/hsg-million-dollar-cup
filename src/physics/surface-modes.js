// The free surface as the exact linear wave modes of a round cup.
//
//   eta(r, th, t) = sum over m, n of J_m(k r) [a(t) cos(m th) + b(t) sin(m th)],   with J_m'(k R) = 0 at the wall
//   w^2 = (g k + (sigma / rho) k^3) tanh(k H)
//
// Every mode is a damped oscillator that is advanced with its exact solution, so ripple speed, wall reflection and slosh
// frequency are right by construction and no time step can make the surface unstable. Linear theory: waves stay small
// next to their length. The vortex dip and the meniscus are added separately.
import { G } from './cup.js';

/** Fills out[0..mMax] with J_m(x) by Miller's downward recurrence. */
export function besselAll(x, mMax, out) {
  if (x < 1e-9) { out.fill(0); out[0] = 1; return out; }
  const start = 2 * Math.ceil((Math.max(mMax, x) + 14 + Math.sqrt(40 * Math.max(mMax, x))) / 2);
  let jp = 0, j = 1e-30, sum = 0;
  for (let m = start; m > 0; m--) {
    const jm = (2 * m / x) * j - jp;
    jp = j; j = jm;
    if (Math.abs(j) > 1e30) { j *= 1e-30; jp *= 1e-30; sum *= 1e-30; for (let i = m; i <= mMax; i++) out[i] *= 1e-30; }
    if (m - 1 <= mMax) out[m - 1] = j;
    if ((m - 1) % 2 === 0) sum += (m - 1 === 0 ? 1 : 2) * j;
  }
  for (let i = 0; i <= mMax; i++) out[i] /= sum;
  return out;
}

export function omegaOf(k, H, liquid) {
  return Math.sqrt((G * k + (liquid.sigma / liquid.rho) * k * k * k) * Math.tanh(k * H));
}
/**
 * Amplitude decay rate: bulk viscosity, the thin film that coffee oils and milk fat leave on the surface, the boundary
 * layer on the cup wall, and the wetting line dragging along the glaze. The last one has no exact formula; 0.1 per second
 * is an estimate in the range reported for small round containers.
 */
export function dampingOf(k, omega, liquid, film, R) {
  const bulk = 2 * liquid.nu * k * k;
  const surf = film * k * Math.sqrt(liquid.nu * omega) / (2 * Math.SQRT2);
  const wall = film > 0 ? Math.sqrt(0.5 * liquid.nu * omega) / R + 0.1 : 0;
  return bulk + surf + wall;
}

export class SurfaceModes {
  constructor({ R, H, liquid, kRMax = 72, radial = 256, film = 0.75 }) {
    this.R = R; this.H = H; this.radial = radial; this.film = film; this.kRMax = kRMax;
    this._findModes();
    this._tables();
    this.setLiquid(liquid);
    const c = this.count;
    this.a = new Float64Array(c); this.b = new Float64Array(c); this.va = new Float64Array(c); this.vb = new Float64Array(c);
    this.coef = new Float32Array(radial * (this.mMax + 1) * 4); // RG: cos and sin amplitude per (radius, m); BA: d/dr
    this._j = new Float64Array(this.mMax + 1);
    this.dirty = true;
  }
  _findModes() {
    const X = this.kRMax, step = 0.2, top = Math.ceil(X) + 2;
    const J = new Float64Array(top + 2), prev = new Float64Array(top + 1), cur = new Float64Array(top + 1);
    const deriv = (x, out) => { besselAll(x, top + 1, J); out[0] = -J[1]; for (let m = 1; m <= top; m++) out[m] = 0.5 * (J[m - 1] - J[m + 1]); };
    const one = new Float64Array(top + 1);
    const list = [];
    deriv(0.05, prev);
    for (let x = 0.05 + step; x <= X; x += step) {
      deriv(x, cur);
      for (let m = 0; m <= top; m++) {
        if (prev[m] * cur[m] < 0) {
          let lo = x - step, hi = x, flo = prev[m];
          for (let i = 0; i < 36; i++) { const mid = 0.5 * (lo + hi); deriv(mid, one); if (one[m] * flo > 0) { lo = mid; flo = one[m]; } else hi = mid; }
          list.push([m, 0.5 * (lo + hi)]);
        }
      }
      prev.set(cur);
    }
    list.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    this.count = list.length;
    this.m = Uint16Array.from(list, (e) => e[0]);
    this.kR = Float64Array.from(list, (e) => e[1]);
    this.mMax = list.reduce((s, e) => Math.max(s, e[0]), 0);
  }
  _tables() {
    const { count, radial, mMax, R } = this;
    this.table = new Float32Array(count * radial);  // J_m(k r_i), r_i = R i / (radial - 1)
    this.dtable = new Float32Array(count * radial); // d/dr of the same
    this.invNorm = new Float64Array(count);         // 1 / integral of (J_m cos)^2 over the cup
    this.tilt = new Float64Array(count);            // projection of x onto the m = 1 modes
    const J = new Float64Array(mMax + 2);
    for (let i = 0; i < count; i++) {
      const m = this.m[i], kR = this.kR[i];
      for (let q = 0; q < radial; q++) {
        besselAll(kR * q / (radial - 1), mMax + 1, J);
        this.table[i * radial + q] = J[m];
        this.dtable[i * radial + q] = (kR / R) * (m === 0 ? -J[1] : 0.5 * (J[m - 1] - J[m + 1]));
      }
      besselAll(kR, mMax + 1, J);
      const radialNorm = 0.5 * R * R * (1 - (m * m) / (kR * kR)) * J[m] * J[m];
      this.invNorm[i] = 1 / (radialNorm * (m === 0 ? 2 * Math.PI : Math.PI));
      if (m === 1) { const k = kR / R; this.tilt[i] = Math.PI * (R * R * J[2] / k) * this.invNorm[i]; }
    }
  }
  setLiquid(liquid) {
    this.liquid = liquid;
    const c = this.count;
    this.w = new Float64Array(c); this.g = new Float64Array(c); this.kt = new Float64Array(c);
    for (let i = 0; i < c; i++) {
      const k = this.kR[i] / this.R;
      this.w[i] = omegaOf(k, this.H, liquid);
      this.g[i] = dampingOf(k, this.w[i], liquid, this.film, this.R);
      this.kt[i] = k * Math.tanh(k * this.H);
    }
  }
  _at(i, r) { // cubic interpolation of the radial table
    const n = this.radial, x = Math.min(n - 1, Math.max(0, r / this.R * (n - 1))), q = Math.min(n - 2, Math.floor(x)), f = x - q, o = i * n, t = this.table;
    const p1 = t[o + q], p2 = t[o + q + 1], p0 = q > 0 ? t[o + q - 1] : (this.m[i] % 2 ? -p2 : p2), p3 = q + 2 < n ? t[o + q + 2] : p1;
    return p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)));
  }
  _each(x, z, radius, fn) {
    const r = Math.min(this.R, Math.hypot(x, z)), th = Math.atan2(z, x);
    const c1 = Math.cos(th), s1 = Math.sin(th);
    let m = -1, c = 1, s = 0;
    for (let i = 0; i < this.count; i++) {
      while (m < this.m[i]) { if (m >= 0) { const t = c * c1 - s * s1; s = s * c1 + c * s1; c = t; } m++; }
      const k = this.kR[i] / this.R, w = this._at(i, r) * this.invNorm[i] * Math.exp(-0.5 * k * k * radius * radius);
      fn(i, w * c, w * s, k);
    }
    this.dirty = true;
  }
  /** Adds a Gaussian mound holding `volume` cubic metres (mean level is held: the cup's volume mode is left out). */
  addVolume(x, z, radius, volume) { this._each(x, z, radius, (i, c, s) => { this.a[i] += volume * c; this.b[i] += volume * s; }); }
  /** A downward impulse in newton seconds, e.g. a falling drop's momentum. */
  addImpulse(x, z, radius, impulse) {
    const q = impulse / this.liquid.rho;
    this._each(x, z, radius, (i, c, s) => { this.va[i] -= this.kt[i] * q * c; this.vb[i] -= this.kt[i] * q * s; });
  }
  /** A rod of radius rr reaching `depth` below the surface moves with velocity (vx, vz) for dt: it pushes liquid up ahead and draws it down behind. */
  addWake(x, z, vx, vz, rr, depth, dt) {
    const sp = Math.hypot(vx, vz); if (sp < 1e-4) return;
    const ux = vx / sp, uz = vz / sp, flux = 2 * rr * sp * dt;
    const put = (px, pz, sgn) => this._each(px, pz, rr, (i, c, s, k) => { const v = sgn * flux * (1 - Math.exp(-k * depth)) / k; this.a[i] += v * c; this.b[i] += v * s; });
    put(x + ux * rr, z + uz * rr, 1); put(x - ux * rr, z - uz * rr, -1);
  }
  /** The cup accelerates sideways at (ax, az): the liquid piles up against the far wall. */
  shake(ax, az, dt) {
    for (let i = 0; i < this.count; i++) if (this.m[i] === 1) { const f = -this.kt[i] * this.tilt[i] * dt; this.va[i] += f * ax; this.vb[i] += f * az; }
    this.dirty = true;
  }
  step(dt) {
    let e = 0, s2 = 0; const area = Math.PI * this.R * this.R, lose = this.lose || 0;
    for (let i = 0; i < this.count; i++) {
      const g = this.g[i], w = this.w[i];
      if (g < w) {
        const wd = Math.sqrt(w * w - g * g), ex = Math.exp(-g * dt), c = Math.cos(wd * dt), s = Math.sin(wd * dt);
        const a = this.a[i], v = this.va[i], b = this.b[i], u = this.vb[i];
        this.a[i] = ex * (a * c + (v + g * a) / wd * s); this.va[i] = ex * (v * c - (g * v + w * w * a) / wd * s);
        this.b[i] = ex * (b * c + (u + g * b) / wd * s); this.vb[i] = ex * (u * c - (g * u + w * w * b) / wd * s);
      } else { // overdamped, e.g. honey: relax along the slow root
        const root = Math.sqrt(g * g - w * w), r1 = -g + root, r2 = -g - root, d = r1 - r2 || 1e-9, e1 = Math.exp(r1 * dt), e2 = Math.exp(r2 * dt);
        for (const [p, q] of [[this.a, this.va], [this.b, this.vb]]) {
          const A = (q[i] - r2 * p[i]) / d, B = p[i] - A; p[i] = A * e1 + B * e2; q[i] = A * r1 * e1 + B * r2 * e2;
        }
      }
      const k = this.kR[i] / this.R; if (lose > 0) { const x = Math.exp(-dt * lose * Math.min(1, this.kR[i] / 30) ** 2); this.a[i] *= x; this.b[i] *= x; this.va[i] *= x; this.vb[i] *= x; }
      const h2 = this.a[i] * this.a[i] + this.b[i] * this.b[i]; s2 += k * k * h2 / (this.invNorm[i] * area); e += Math.abs(this.a[i]) + Math.abs(this.b[i]);
    }
    this.steep = Math.sqrt(s2); this.lose = 40 * Math.max(0, this.steep / 0.20 - 1); // root-mean-square slope above 0.2: breaking
    this.activity = e; this.dirty = true;
  }
  /** Radial synthesis: sums n for each m, leaving a small (radius x m) table that the GPU turns into the height map. */
  synthesize() {
    const { radial, coef, table, dtable } = this;
    coef.fill(0);
    for (let i = 0; i < this.count; i++) {
      const a = this.a[i], b = this.b[i];
      if (Math.abs(a) + Math.abs(b) < 1e-9) continue;
      let o = this.m[i] * radial * 4, t = i * radial;
      for (let q = 0; q < radial; q++, o += 4, t++) { coef[o] += a * table[t]; coef[o + 1] += b * table[t]; coef[o + 2] += a * dtable[t]; coef[o + 3] += b * dtable[t]; }
    }
    this.dirty = false;
    return coef;
  }
  heightAt(x, z) {
    let h = 0; const r = Math.hypot(x, z), th = Math.atan2(z, x);
    for (let i = 0; i < this.count; i++) h += this._at(i, r) * (this.a[i] * Math.cos(this.m[i] * th) + this.b[i] * Math.sin(this.m[i] * th));
    return h;
  }
  /** Takes over the waves of another set of modes. Both lists hold the same modes, one of them stops sooner. */
  adopt(old) {
    const at = new Map(); for (let i = 0; i < old.count; i++) at.set(old.m[i] + ':' + old.kR[i].toFixed(5), i);
    for (let i = 0; i < this.count; i++) { const j = at.get(this.m[i] + ':' + this.kR[i].toFixed(5)); for (const k of ['a', 'b', 'va', 'vb']) this[k][i] = j === undefined ? 0 : old[k][j]; } this.lose = old.lose; this.activity = old.activity; this.dirty = true;
  }
  reset() { for (const v of [this.a, this.b, this.va, this.vb]) v.fill(0); this.dirty = true; }
}

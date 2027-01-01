// Air in the drink: bubbles that are dragged under, rise, float, gather and burst.
import { G, CUP } from './cup.js';

/** Speed (m/s) at which a bubble of radius r rises, in a liquid that is never quite clean (Tomiyama's drag law). st: surface tension over density. */
export function riseSpeed(r, nu, st) { const Eo = 4 * G * r * r / st, d = 2 * r; let U = Math.min(0.25, G * r * r * 2 / (9 * nu)); for (let i = 0; i < 24; i++) { const Re = Math.max(1e-6, U * d / nu), C = Math.max(24 / Re * (1 + 0.15 * Re ** 0.687), 8 / 3 * Eo / (Eo + 4)); U = 0.5 * U + 0.5 * Math.sqrt(4 * G * d / (3 * C)); } return U; }
/** How long (s) a floating bubble lasts: its film drains, and big ones drain sooner. Chance spreads the ages as films in clean cups were found to (a Weibull law of slope 4/3). tau: mean for a radius of 1 mm. */
export const lifeOf = (r, tau, rnd) => tau * Math.min(2.6, Math.max(0.4, Math.sqrt(0.001 / r))) * 1.088 * Math.pow(-Math.log(1 - 0.99999 * rnd()), 0.75);
/** Radius (m) of a bubble that moving liquid has torn off: number falls with radius to the power 3/2, up to the size `big` that the flow tears apart. */
export const sizeOf = (rnd, big = 0.0012, small = 0.0001) => (small ** -0.5 - rnd() * (small ** -0.5 - big ** -0.5)) ** -2;
/** A whole number whose mean is m. */
export const count = (m, rnd) => { let n = Math.floor(m); if (rnd() < m - n) n++; return n; };

const FINE = 0.0005, CELL = 0.00101, W = 108, TINY = 0.0003; // m: bubbles up to this radius go through the net, its cells, how many of them, and who may grow
export class Bubbles {
  constructor(max = 260, rnd = Math.random) { this.max = max; this.rnd = rnd; this.n = 0; this.d = new Float32Array(max * 4); /* x, z, radius, depth */ this.life = new Float32Array(max); this.up = new Float32Array(max); this.beside = new Uint8Array(max); this.crowd = new Float32Array(max); /* how many others lie against it, and the same, smoothed, from 0 (alone) to 1 (in foam) */ this.head = new Int16Array(W * W); this.next = new Int16Array(max); this.push = new Float32Array(max * 2); this.pull = new Float32Array(max * 2); this.set(); }
  /** What the drink is like: thickness (m2/s), surface tension over density, and how long a bubble of 1 mm lasts (s). */
  set({ nu = 0.42e-6, st = 5.3e-5, tau = 10 } = {}) { this.nu = nu; this.st = st; this.tau = tau; for (let i = 0; i < this.n; i++) this.up[i] = riseSpeed(this.d[i * 4 + 2], nu, st); }
  /** life: seconds afloat; left out, the film decides. depth: metres under the surface. When there is no room, the smallest makes way. */
  add(x, z, r, life, depth = 0) { let i = this.n; if (i >= this.max) { i = 0; for (let k = 1; k < this.n; k++) if (this.d[k * 4 + 2] < this.d[i * 4 + 2]) i = k; if (this.d[i * 4 + 2] >= r) return; } else this.n++; this.d.set([x, z, r, depth], i * 4); this.life[i] = life ?? lifeOf(r, this.tau, this.rnd); this.crowd[i] = 0; this.up[i] = riseSpeed(r, this.nu, this.st); }
  from(old) { this.n = Math.min(old.n, this.max); this.d.set(old.d.subarray(0, this.n * 4)); for (const k of ['life', 'up', 'crowd']) this[k].set(old[k].subarray(0, this.n)); this.nu = old.nu; this.st = old.st; this.tau = old.tau; return this; }
  /** Neighbours that touch become one bigger bubble after a few seconds, up to 3.6 mm across. */
  _merge(dt) { const d = this.d, big = []; for (let i = 0; i < this.n; i++) if (d[i * 4 + 2] >= TINY && d[i * 4 + 3] <= 0) big.push(i); big.sort((i, j) => d[i * 4] - d[j * 4]); this.big = big; /* from left to right, so that a search can stop early */ for (let p = 0; p < big.length; p++) for (let s = p + 1; s < big.length; s++) { const i = big[p], j = big[s], a = i * 4, b = j * 4; if (this.life[i] <= 0) break; if (this.life[j] <= 0) continue; /* already swallowed */ const r = d[a + 2], q = d[b + 2]; if (d[b] - d[a] > 0.0037) break; if (Math.abs(d[a] - d[b]) > r + q || Math.hypot(d[a] - d[b], d[a + 1] - d[b + 1]) > (r + q) * 1.02 || this.rnd() > dt * 0.4) continue; const v = r ** 3 + q ** 3; if (v > 5.8e-9) continue; const k = q ** 3 / v; d[a] += (d[b] - d[a]) * k; d[a + 1] += (d[b + 1] - d[a + 1]) * k; d[a + 2] = Math.cbrt(v); this.life[i] = Math.max(this.life[i], this.life[j]); this.life[j] = 0; this.gone = true; } }
  /** Two that touch push each other apart, the smaller one further. Whom a bubble touches already, it is not drawn to any closer: a raft stays one bubble deep. */
  _touch(i, j) {
    const { d, push, pull } = this, o = i * 4, p = j * 4, dx = d[p] - d[o], dz = d[p + 1] - d[o + 1], q = d[o + 2], r = d[p + 2], s = q + r, L2 = dx * dx + dz * dz; if (L2 >= 1.44 * s * s) return; this.beside[i]++; this.beside[j]++; if (L2 >= s * s) return; const L = Math.sqrt(L2) || 1e-6, x = dx / L, z = dz / L, f = Math.max(-0.08, (L - s) * 24), a = f * Math.min(1, 1.4 * r / q), b = f * Math.min(1, 1.4 * q / r);
    push[i * 2] += x * a; push[i * 2 + 1] += z * a; push[j * 2] -= x * b; push[j * 2 + 1] -= z * b; const on = pull[i * 2] * x + pull[i * 2 + 1] * z, to = pull[j * 2] * x + pull[j * 2 + 1] * z; if (on > 0) { pull[i * 2] -= on * x; pull[i * 2 + 1] -= on * z; } if (to < 0) { pull[j * 2] -= to * x; pull[j * 2 + 1] -= to * z; }
  }
  /** sample(x, z, out) gives the surface velocity in m/s. burst(x, z, r) is told of every film that breaks. over(x, z): does the drink run over the rim there? Then it takes them along. */
  step(dt, sample, burst, over) {
    this.gone = false; this._merge(dt); const { d, big, head, next, push, pull, n } = this, v = [0, 0, 0, 0], at = (x) => Math.min(W - 1, Math.max(0, Math.floor(x / CELL + W / 2))); push.fill(0, 0, n * 2); pull.fill(0, 0, n * 2); this.beside.fill(0, 0, n);
    // first the flow takes all of them along, then they push each other about
    for (let i = 0; i < n; i++) { const o = i * 4; sample(d[o], d[o + 1], v); if (d[o + 3] > 0) { d[o + 3] -= this.up[i] * dt; const j = 0.35 * this.up[i] * (d[o + 3] > 0 ? 1 : 0); /* they weave as they rise */ d[o] += (0.9 * v[0] + j * (this.rnd() * 2 - 1)) * dt; d[o + 1] += (0.9 * v[1] + j * (this.rnd() * 2 - 1)) * dt; if (d[o + 3] <= 0) d[o + 3] = -1; /* up just now: it joins the others in the next step */ } else { d[o] += v[0] * dt; d[o + 1] += v[1] * dt; } }
    // the small ones are found through a fine net: in a crowd each has only its real neighbours to look at. wide: the others, from left to right
    head.fill(-1); const wide = big.filter((i) => d[i * 4 + 2] > FINE && d[i * 4 + 3] === 0).sort((i, j) => d[i * 4] - d[j * 4]); for (let i = 0; i < n; i++) if (d[i * 4 + 3] === 0 && d[i * 4 + 2] <= FINE) { const c = at(d[i * 4 + 1]) * W + at(d[i * 4]); next[i] = head[c]; head[c] = i; }
    // the dimples of the bigger ones draw one another in (the Cheerios effect), hardly at all if they are small
    for (let s = 0; s < wide.length; s++) for (let t = s + 1; t < wide.length; t++) { const i = wide[s], j = wide[t], o = i * 4, p = j * 4, dx = d[p] - d[o], dz = d[p + 1] - d[o + 1]; if (dx > 0.010) break; if (dz > 0.010 || dz < -0.010) continue; const L = Math.sqrt(dx * dx + dz * dz) || 1e-6, gap = L - d[o + 2] - d[p + 2]; if (gap <= 0) continue; const a = d[o + 2] * 1000, b = d[p + 2] * 1000, k = 0.0065 * a * a * b * b * Math.exp(-gap / 0.0023) / L, f = Math.min(0.02 / L, k * b), e = Math.min(0.02 / L, k * a); pull[i * 2] += dx * f; pull[i * 2 + 1] += dz * f; pull[j * 2] -= dx * e; pull[j * 2 + 1] -= dz * e; }
    for (let s = 0; s < wide.length; s++) { const i = wide[s], x = d[i * 4], z = d[i * 4 + 1], q = d[i * 4 + 2], far = q + FINE; for (let t = s + 1; t < wide.length && d[wide[t] * 4] - x < q + 0.0019; t++) this._touch(i, wide[t]); for (let Z = at(z - far); Z <= at(z + far); Z++) for (let X = at(x - far); X <= at(x + far); X++) for (let j = head[Z * W + X]; j >= 0; j = next[j]) this._touch(i, j); }
    for (let c = 0; c < W * W; c++) for (let i = head[c]; i >= 0; i = next[i]) { for (let j = next[i]; j >= 0; j = next[j]) this._touch(i, j); const X = c % W; if (X < W - 1) for (let j = head[c + 1]; j >= 0; j = next[j]) this._touch(i, j); if (c >= W * W - W) continue; for (let k = X ? -1 : 0; k <= (X < W - 1 ? 1 : 0); k++) for (let j = head[c + W + k]; j >= 0; j = next[j]) this._touch(i, j); }
    for (let i = 0; i < n; i++) {
      const o = i * 4, q = d[o + 2]; if (d[o + 3] < 0) d[o + 3] = 0; else if (d[o + 3] === 0) {
        { const a = Math.hypot(pull[i * 2], pull[i * 2 + 1]), k = a > 0.03 ? 0.03 / a : 1; push[i * 2] += pull[i * 2] * k; push[i * 2 + 1] += pull[i * 2 + 1] * k; }
        const r = Math.hypot(d[o], d[o + 1]), rim = CUP.R - q - r; if (rim < 0.012) { const f = 0.008 * Math.min(2, q * 1000) * Math.exp(-Math.max(0, rim) / 0.0023); push[i * 2] += d[o] / r * f; push[i * 2 + 1] += d[o + 1] / r * f; } // the meniscus draws them to the wall
        d[o] += push[i * 2] * dt; d[o + 1] += push[i * 2 + 1] * dt; this.life[i] -= dt; this.crowd[i] += (Math.min(1, this.beside[i] / 3) - this.crowd[i]) * Math.min(1, dt * 12);
      }
      const r2 = Math.hypot(d[o], d[o + 1]), lim = CUP.R - q; if (r2 > lim) { if (over && d[o + 3] === 0 && over(d[o], d[o + 1])) this.life[i] = 0; d[o] *= lim / r2; d[o + 1] *= lim / r2; }
    }
    let w = 0; for (let i = 0; i < n; i++) { if (this.life[i] <= 0) { if (burst && this.life[i] < 0) burst(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]); continue; } if (w !== i) { d.copyWithin(w * 4, i * 4, i * 4 + 4); this.life[w] = this.life[i]; this.up[w] = this.up[i]; this.crowd[w] = this.crowd[i]; } w++; } this.n = w;
  }
}

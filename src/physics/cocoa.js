// Cocoa does not dissolve when it lands: its grains are coated with fat and hang together in dry clumps that float in rafts.
// Stirring tears the rafts apart and wets the clumps, and only then do they sink and cloud the drink.
import { CUP } from './cup.js';
const CELL = 0.0032, SIDE = Math.ceil(0.112 / CELL), clampR = (x) => Math.min(SIDE - 1, Math.max(0, Math.floor((x + 0.056) / CELL)));
export class Clumps {
  constructor(max = 700, rnd = Math.random) { this.max = max; this.rnd = rnd; this.n = 0; this.d = new Float32Array(max * 7); /* x, z, radius, wetness, velocity x and z, seed */ this.head = new Int16Array(SIDE * SIDE); this.next = new Int16Array(max); this.pull = new Float32Array(max * 5); /* what the neighbours do: pull x and z, sum of their speeds, how many touch */ this.gone = []; }
  /** The oldest clump goes under when there is no room for one more. */
  add(x, z, r) { if (this.n >= this.max) { this.gone.push([this.d[0], this.d[1], this.d[2]]); this.n--; this.d.copyWithin(0, 7, this.max * 7); } this.d.set([x, z, r, 0, 0, 0, this.rnd()], this.n++ * 7); }
  /**
   * sample(x, z, out) gives the speed of the surface in m/s; soak is the share of a clump that wets in a second at rest; rod: { x, z } while it is in the drink.
   * Clumps that have gone under are left in `gone`.
   */
  step(dt, sample, soak, rod) {
    const d = this.d, n = this.n, { head, next, pull } = this, u = [0, 0, 0, 0]; if (!n) return; head.fill(-1); pull.fill(0, 0, n * 5);
    // every pair once: a clump meets those already sorted into the squares around it
    for (let i = 0; i < n; i++) {
      const o = i * 7, a = i * 5, x = d[o], z = d[o + 1], r = d[o + 2], cx = clampR(x), cz = clampR(z), z1 = Math.min(SIDE - 1, cz + 1), x0 = Math.max(0, cx - 1), x1 = Math.min(SIDE - 1, cx + 1);
      for (let q = Math.max(0, cz - 1); q <= z1; q++) for (let p = x0; p <= x1; p++) for (let j = head[q * SIDE + p]; j >= 0; j = next[j]) {
        const k = j * 7, dx = d[k] - x, dz = d[k + 1] - z, LL = dx * dx + dz * dz; if (LL > CELL * CELL) continue; const L = Math.sqrt(LL) || 1e-6, gap = L - 0.86 * (r + d[k + 2]), e = gap / 0.0011, f = (gap > 0 ? 0.010 / (1 + e + 0.5 * e * e + 0.1667 * e * e * e) : Math.max(-0.05, gap * 24)) / L, b = j * 5;
        pull[a] += dx * f; pull[a + 1] += dz * f; pull[b] -= dx * f; pull[b + 1] -= dz * f; if (gap < 0.0005) { pull[a + 2] += d[k + 4]; pull[a + 3] += d[k + 5]; pull[a + 4]++; pull[b + 2] += d[o + 4]; pull[b + 3] += d[o + 5]; pull[b + 4]++; }
      }
      const c = cz * SIDE + cx; next[i] = head[c]; head[c] = i;
    }
    for (let i = 0; i < n; i++) {
      const o = i * 7, a = i * 5, x = d[o], z = d[o + 1], r = d[o + 2], m = pull[a + 4]; let fx = pull[a], fz = pull[a + 1]; sample(x, z, u);
      const l = Math.sqrt(fx * fx + fz * fz); if (l > 0.05) { fx *= 0.05 / l; fz *= 0.05 / l; } const c = m ? 0.78 * Math.min(1, m / 3) : 0, vx = u[0] * (1 - c) + (m ? pull[a + 2] / m : 0) * c, vz = u[1] * (1 - c) + (m ? pull[a + 3] / m : 0) * c, tear = Math.sqrt((u[0] - vx) ** 2 + (u[1] - vz) ** 2); // a raft moves nearly as one piece, and tears where the flow pulls harder than the clumps hold
      let wet = soak * (0.4 + 1.2 * d[o + 6]) + 9 * tear + 0.9 * Math.max(0, Math.sqrt(u[0] * u[0] + u[1] * u[1]) - 0.04); if (rod) { const s = Math.sqrt((x - rod.x) ** 2 + (z - rod.z) ** 2); if (s < 0.0075) wet += 1.6; if (s < 0.0036 + r) { fx += (x - rod.x) / (s || 1e-6) * 0.12; fz += (z - rod.z) / (s || 1e-6) * 0.12; } }
      d[o + 3] += wet * dt; d[o + 4] = vx; d[o + 5] = vz; d[o] += (vx + fx) * dt; d[o + 1] += (vz + fz) * dt; const h = Math.sqrt(d[o] * d[o] + d[o + 1] * d[o + 1]), lim = CUP.R - 0.7 * r; if (h > lim) { d[o] *= lim / h; d[o + 1] *= lim / h; }
    }
    let w = 0; for (let i = 0; i < n; i++) { if (d[i * 7 + 3] >= 1) { this.gone.push([d[i * 7], d[i * 7 + 1], d[i * 7 + 2]]); continue; } if (w !== i) d.copyWithin(w * 7, i * 7, i * 7 + 7); w++; } this.n = w;
  }
}

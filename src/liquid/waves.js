// How hard the surface pushes back. Gravity and surface tension act on the solver as a pressure at the top of the liquid.
// On a coarse grid with a few steps per frame, plain formulas would make short ripples run at the wrong speed or blow up.
// So the surface height is first passed through a small filter. It is fitted so that waves of every length the grid can
// hold run at exactly the speed of the full theory, w^2 = g k + (sigma / rho) k^3, and die out as they do on a real drink.
const PI = Math.PI;
/** What the pressure solve makes of a push at the surface: rise per unit of push, in 1/cells. s2 = 4 sin^2(kx/2) + 4 sin^2(kz/2). */
export function response(s2) { if (s2 < 1e-9) return Math.sqrt(s2); const l = 1 + s2 / 2 - Math.sqrt(s2 + s2 * s2 / 4); let g = 0; for (let i = 0; i < 8; i++) { const q = (i + 0.5) / 8, top = 1 / (1 + q * (1 - l + s2)); g += s2 * top * (q + 0.5 + l / (1 - l)); } return g / 8; }
/** The strongest answer: the surface just above a row of cell centres. */
export const strongest = (s2) => { const l = 1 + s2 / 2 - Math.sqrt(s2 + s2 * s2 / 4); return s2 * (0.5 + l / (1 - l)); };
/** Targets of the three filters at wave vector (kx, kz), given in radians per cell. */
export function targets(kx, kz, { h, dt, g, st, nu, bulk = 2, film, lim = 0.5 }) {
  const q = Math.hypot(kx, kz); if (q < 1e-6) return [1, 1, 0]; const s2 = 4 * (Math.sin(kx / 2) ** 2 + Math.sin(kz / 2) ** 2), k = q / h, w = Math.sqrt(g * k + st * k * k * k), x = w * dt / 2, G = response(s2);
  const worst = Math.max(1, strongest(s2) / G), visc = bulk * nu * k * k + film * k * Math.sqrt(nu * w) / (2 * Math.SQRT2), edge = Math.max(0, (q - 0.45 * PI) / (0.55 * PI)), rate = Math.min(visc + 0.12 / dt * edge * edge, 0.2 / dt / worst);
  // A step can only follow waves up to a limit, and damping that looks at the last step's speed lowers that limit: (w dt)^2 < 4 - 4 rate dt.
  const top = Math.asin(Math.sqrt(lim * (1 - rate * dt * worst) / worst)), bend = 0.6 * top, y = x < bend ? x : bend + (top - bend) * Math.tanh((x - bend) / (top - bend)), F = (q / G) * (Math.sin(y) / x) ** 2; return [F, F * q * q / s2, 2 * rate * h / G];
}
/** A liquid as thick as honey, where a step's friction reaches across the cup, cannot take the whole push of its surface at once: short waves would overshoot and grow. The pressure at its
 * surface goes this share of the way to where gravity and tension want it, as much as a solver that knew the next step's surface would allow. Nothing is lost by it: what the pressure lacks it makes up in the next steps. */
export function share(kx, kz, { h, dt, g, st }) { const s2 = 4 * (Math.sin(kx / 2) ** 2 + Math.sin(kz / 2) ** 2); return s2 < 1e-9 ? 1 : 1 / (1 + dt * dt * (g + st * s2 / (h * h)) * strongest(s2) / h); }
/** Fits (2 r + 1)^2 filters that are symmetric in x, z and across the diagonal. Returns { r, w: Float32Array(3 * n) }, one triple per ring of equal taps. */
export function fit(o, r = 4) {
  const taps = []; for (let a = 0; a <= r; a++) for (let b = 0; b <= a; b++) taps.push([a, b]); const m = taps.length, K = 24, A = [], B = [[], [], []], W = [];
  const row = (kx, kz) => taps.map(([a, b]) => { const c = (p, q) => (p ? 2 * Math.cos(p * kx) : 1) * (q ? 2 * Math.cos(q * kz) : 1); return a === b ? c(a, b) : c(a, b) + c(b, a); });
  const at = []; for (let i = 0; i <= K; i++) for (let j = 0; j <= i; j++) at.push([PI * i / K, PI * j / K, i === j ? 0.5 : 1]); for (const mm of [106, 80, 60, 45, 35, 28]) for (const a of [0, 0.2, 0.4, 0.6, 0.785]) { const q = 2 * PI * o.h / (mm / 1000); if (q < 0.6) at.push([q * Math.cos(a), q * Math.sin(a), 1]); } // waves as wide as the cup are longer than the even spacing would catch
  for (const [kx, kz, u] of at) { const q = Math.hypot(kx, kz), t = o.soft ? [share(kx, kz, o), 0, 0] : targets(kx, kz, o); A.push(row(kx, kz)); for (let c = 0; c < 3; c++) B[c].push(t[c]); W.push([o.soft ? u * (q < 1e-6 ? 400 : 1) / t[0] ** 2 : u * (q < 1e-6 ? 400 : 1) / (0.02 + (q / PI) ** 2), u * (q < 1e-6 ? 400 : 1) / (0.02 + (q / PI) ** 2), q < 1e-6 ? 0 : u / (t[2] * t[2] + 1e-8)] /* an even push on the whole surface moves nothing, so it is left free */); }
  const solve = (b, c) => { const M = Array.from({ length: m }, () => new Float64Array(m + 1)); for (let q = 0; q < A.length; q++) for (let i = 0; i < m; i++) { const f = W[q][c] * A[q][i]; for (let j = 0; j < m; j++) M[i][j] += f * A[q][j]; M[i][m] += f * b[q]; } for (let i = 0; i < m; i++) { M[i][i] *= 1 + 1e-10; let p = i; for (let j = i + 1; j < m; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = 0; j < m; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let k = i; k <= m; k++) M[j][k] -= f * M[i][k]; } } return M.map((v, i) => v[m] / v[i]); };
  const s = B.map(solve), w = new Float32Array(m * 3); for (let i = 0; i < m; i++) for (let c = 0; c < 3; c++) w[i * 3 + c] = s[c][i]; return { r, taps, w, at: (kx, kz) => { const q = row(kx, kz); return [0, 1, 2].map((c) => q.reduce((a, v, i) => a + v * s[c][i], 0)); } };
}

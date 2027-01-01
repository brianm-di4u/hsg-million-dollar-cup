// What stands in the jug. Its inside is a round shape, so the level that a given amount reaches at a given lean comes from geometry,
// and so does the lean at which it starts to run over the lip.
const INSIDE = [[0.0040, 0.0282], [0.0100, 0.0294], [0.0180, 0.0298], [0.0260, 0.0295], [0.0340, 0.0282], [0.0400, 0.0266], [0.0460, 0.0249], [0.0520, 0.0232], [0.0580, 0.0210], [0.0640, 0.0206], [0.0700, 0.0220], [0.0760, 0.0240], [0.0820, 0.0270], [0.0870, 0.0300]]; // height above the table and inner radius, metres, measured on the model
const N = 42, Y0 = INSIDE[0][0], DY = (INSIDE.at(-1)[0] - Y0) / N, SLICE = Array.from({ length: N }, (_, i) => { const y = Y0 + (i + 0.5) * DY; let k = 1; while (INSIDE[k][0] < y) k++; const [a, r] = INSIDE[k - 1], [b, q] = INSIDE[k]; return [y, r + (q - r) * (y - a) / (b - a)]; });
/** Volume (m3) under a level plane at height h when the jug leans by `tilt` toward +x. h is measured from the jug's origin. */
const under = (h, c, s) => { let v = 0; for (const [y, r] of SLICE) { if (s < 1e-4) { v += Math.PI * r * r * Math.min(1, Math.max(0, (h / c - y) / DY + 0.5)); continue; } const x = (y * c - h) / s; v += x <= -r ? Math.PI * r * r : x >= r ? 0 : r * r * Math.acos(x / r) - x * Math.sqrt(r * r - x * x); } return v * DY; };
/** Height of the level surface over the jug's origin, for `ml` in it at this lean. */
export function levelIn(ml, tilt) { const c = Math.cos(tilt), s = Math.sin(tilt), V = ml * 1e-6; let a = -0.05, b = 0.10; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (under(m, c, s) < V) a = m; else b = m; } return (a + b) / 2; }
// Inner radius every 5 mm from 4 mm up, before the lip is drawn out (build_scene.py: the outer profile less the wall)
export const JUG_R = [0.0281, 0.0295, 0.0299, 0.0299, 0.0297, 0.0292, 0.0282, 0.0268, 0.0253, 0.0236, 0.0218, 0.0206, 0.0200, 0.0204, 0.0216, 0.0230, 0.0244];
/** How far from the jug's axis the glass is along the middle of the spout, at height y. */
export const spoutAt = (y) => { const k = Math.max(0, (y - 0.0547) / 0.030) ** 2, w = Math.max(0, Math.min(15.999, (y - 0.0026 * k - 0.004) / 0.005)), i = Math.floor(w); return JUG_R[i] + (JUG_R[i + 1] - JUG_R[i]) * (w - i) + 0.0105 * k; };
const FLOOR = Array.from({ length: 81 }, (_, i) => { const y = 0.0872 - i * 0.0005; return [spoutAt(y), y]; });
/** The highest point of the spout's floor at this lean: what is poured has to come over it. That is the lip, or the jug's throat. Its height over the jug's origin, and where it is in the jug's own frame. */
export const crest = (tilt) => { const c = Math.cos(tilt), s = Math.sin(tilt); let best = [-1, 0, 0]; for (const [x, y] of FLOOR) { const h = y * c - x * s; if (h > best[0]) best = [h, x, y]; } return best; };
/** The lean at which `ml` is just about to run out. */
export function leanFor(ml) { let a = 0, b = 2.0; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (levelIn(ml, m) < crest(m)[0]) a = m; else b = m; } return (a + b) / 2; }

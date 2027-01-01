// The hand that holds the rod or the jug. It is not drawn, but it shows in how they move: no hand holds still. It wanders by about a millimetre over seconds, and
// trembles eight to twelve times a second by less than a tenth of one (physiological tremor; Elble and Koller 1990).
const SLOW = [0.17, 0.31, 0.53, 0.91, 1.6], FAST = [8.7, 9.9, 11.3], W = SLOW.map((f) => f ** -0.8), RMS = Math.sqrt(W.reduce((s, w) => s + w * w / 2, 0));
const start = (k, i) => { const v = Math.sin(k * 12.9898 + i * 78.233) * 43758.5453; return 6.283185 * (v - Math.floor(v)); };
/** One axis (k) at time t, in units of its usual size: slow wandering, and trembling. */
export const wander = (t, k) => SLOW.reduce((s, f, i) => s + W[i] * Math.sin(6.283185 * f * t + start(k, i)), 0) / RMS;
export const tremble = (t, k) => FAST.reduce((s, f, i) => s + Math.sin(6.283185 * f * t + start(k, i + 9)), 0) / Math.sqrt(1.5);
/** Offset along one axis (m): `far` and `fine` are the usual sizes of the two. */
export const hand = (t, k, far, fine) => far * wander(t, k) + fine * tremble(t, k);

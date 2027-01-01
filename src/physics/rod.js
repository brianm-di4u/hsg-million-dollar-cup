// The stirring rod: one pose for the rod that is drawn and the rod that pushes the drink.
import { CUP, innerRadius } from './cup.js';
export const ROD = 0.0019, BALL = 0.0036; // radius of the shaft, and of the ball at its end, as the model has them
export const DIPPED = 0.045; // how much of the rod gets wet (m)
/** Thick liquid on an upright rod, out to radius R: how fast it runs down (m3/s; a film with a free outside, on a cylinder). */
export const runsOff = (R, nu) => Math.PI * 9.81 / (8 * nu) * Math.max(0, R ** 4 * (4 * Math.log(R / ROD) - 3) + 4 * ROD * ROD * R * R - ROD ** 4);
/** How thick a rope of it (radius) a rod drags up that rises at speed U: the most that keeps up with the rod. Over 5 mm it falls back at once. */
export const dragged = (U, nu) => { let a = ROD, b = 0.005; for (let i = 0; i < 30; i++) { const R = (a + b) / 2; if (9.81 * (R * R * (2 * Math.log(R / ROD) - 1) + ROD * ROD) < 2 * nu * U) a = R; else b = R; } return a; };
/** Radius out to which volume V reaches on the dipped part. */
export const coated = (V) => Math.sqrt(ROD * ROD + V / (Math.PI * DIPPED));
const LOW = 0.007, inside = (p, lim) => { const l = Math.hypot(p[0], p[1]); return l > lim ? [p[0] * lim / l, p[1] * lim / l] : p; };
/**
 * Where the rod is: its tip, the direction it points up in, and where it breaks the surface.
 * rod: { x, z, vx, vz, in }, with x and z at the surface and in running from 0 (away) over 0.5 (above the cup) to 1 (all the way in).
 * lx and lz: how much further it leans, from the hand.
 * rise: how far the drink stands above its first level. The rod leans outward. Its ball can touch the wall below, and its shaft the rim above.
 */
export function rodPose(s, rise = 0) {
  const DOWN = CUP.DEPTH + rise - LOW, UP = CUP.INNER_H - CUP.DEPTH - rise, lx = 0.30 + s.x * 5 + s.vx * 0.16 + (s.lx || 0), lz = 0.42 + s.z * 4 + s.vz * 0.16 + (s.lz || 0), k = Math.min(1, Math.max(0, (s.in - 0.5) / 0.5)), lift = 0.088 * (1 - k * k * (3 - 2 * k) - 0.9 * k * (1 - k) * (1 - k)); /* it is already on its way down when it comes over the cup */
  const t = inside([s.x - lx * DOWN, s.z - lz * DOWN], innerRadius(LOW) - BALL - 0.0002), r = inside([s.x + lx * UP, s.z + lz * UP], CUP.RIM_R - ROD - 0.0002), v = [r[0] - t[0], DOWN + UP, r[1] - t[1]], l = Math.hypot(...v), dir = v.map((q) => q / l);
  const a = inside([t[0] + dir[0] * lift, t[1] + dir[2] * lift], innerRadius(LOW) - BALL - 0.0002); /* lifted out, it still drips into the cup */
  return { tip: [a[0], CUP.FLOOR_Y + LOW + dir[1] * lift, a[1]], dir, x: t[0] + v[0] * DOWN / (DOWN + UP), z: t[1] + v[2] * DOWN / (DOWN + UP) };
}

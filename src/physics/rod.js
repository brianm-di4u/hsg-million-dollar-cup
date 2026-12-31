// The stirring rod: one pose for the rod that is drawn and the rod that pushes the drink.
import { CUP, innerRadius } from './cup.js';
export const ROD = 0.0032; // radius
const LOW = 0.007, DOWN = CUP.DEPTH - LOW, UP = CUP.INNER_H - CUP.DEPTH, inside = (p, lim) => { const l = Math.hypot(p[0], p[1]); return l > lim ? [p[0] * lim / l, p[1] * lim / l] : p; };
/**
 * Where the rod is: its tip, the direction it points up in, and where it breaks the surface.
 * rod: { x, z, vx, vz, in }, with x and z at the surface and in running from 0 (away) over 0.5 (above the cup) to 1 (all the way in).
 * It leans outward, and stays clear of the wall below and of the rim above.
 */
export function rodPose(s) {
  const lx = 0.30 + s.x * 5 + s.vx * 0.16, lz = 0.42 + s.z * 4 + s.vz * 0.16, k = Math.min(1, Math.max(0, (s.in - 0.5) / 0.5)), lift = 0.088 * (1 - k * k * (3 - 2 * k));
  const t = inside([s.x - lx * DOWN, s.z - lz * DOWN], innerRadius(LOW) - ROD - 0.0030), r = inside([s.x + lx * UP, s.z + lz * UP], CUP.RIM_R - ROD - 0.0012), v = [r[0] - t[0], DOWN + UP, r[1] - t[1]], l = Math.hypot(...v), dir = v.map((q) => q / l);
  return { tip: [t[0] + dir[0] * lift, CUP.FLOOR_Y + LOW + dir[1] * lift, t[1] + dir[2] * lift], dir, x: t[0] + v[0] * DOWN / (DOWN + UP), z: t[1] + v[2] * DOWN / (DOWN + UP) };
}

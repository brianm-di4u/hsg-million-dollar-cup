import { fluid, served } from './fluids.js';
// The cup, in metres. Y is up and y = 0 is the table top. One profile drives the solver mask, the renderer and the
// Blender model (tools/export-profile.mjs writes it to art-src/blender/profile.json).
export const CUP = Object.freeze({
  R: 0.053,          // inner radius at the waterline
  RIM_R: 0.0532,     // inner radius at the rim
  DEPTH: 0.050,      // liquid depth on the axis
  INNER_H: 0.062,    // inner floor to rim
  FLOOR_Y: 0.0185,   // height of the inner floor above the table
  WALL: 0.0042,      // wall thickness at the rim's shoulder
  N: 3.0, M: 2.4     // shape exponents of the inner profile
});
export const LIQUID_Y = CUP.FLOOR_Y + CUP.DEPTH;
export const RIM_Y = CUP.FLOOR_Y + CUP.INNER_H;

/** Inner radius at height y above the inner floor. */
export function innerRadius(y) {
  const t = Math.min(1, Math.max(0, y / CUP.INNER_H));
  return CUP.RIM_R * Math.pow(Math.max(0, 1 - Math.pow(1 - t, CUP.N)), 1 / CUP.M);
}
/** What the cup holds at rest, in ml. */
export const CUP_ML = (() => { let v = 0; const n = 2000; for (let i = 0; i < n; i++) v += innerRadius((i + 0.5) / n * CUP.DEPTH) ** 2; return v * Math.PI * CUP.DEPTH / n * 1e6; })();
/** Half width of the square that every surface and volume texture covers. */
export const BOX = CUP.RIM_R;
export const PROFILE_GLSL = /* glsl */`
float cupInnerRadius(float y) {
  float t = clamp(y / ${CUP.INNER_H.toFixed(5)}, 0.0, 1.0);
  return ${CUP.RIM_R.toFixed(5)} * pow(max(1e-7, 1.0 - ${CUP.N === 3 ? '(1.0 - t) * (1.0 - t) * (1.0 - t)' : `pow(max(1e-7, 1.0 - t), ${CUP.N.toFixed(2)})`}), ${(1 / CUP.M).toFixed(6)});
}`;

export const CUP_GLSL = /* glsl */`
#define R_CUP ${CUP.R.toFixed(5)}
#define H_CUP ${CUP.DEPTH.toFixed(5)}
#define BOX ${CUP.RIM_R.toFixed(5)}
${PROFILE_GLSL}`;

/** Physical properties at the warmth each drink is served with. */
export const SERVED = Object.freeze({ coffee: 78, water: 78, honey: 26, cream: 62 }), CHILLED = 5;
export const LIQUIDS = Object.freeze(Object.fromEntries(Object.entries(SERVED).map(([n, T]) => [n, fluid(served(n), T)])));
export const G = 9.81;

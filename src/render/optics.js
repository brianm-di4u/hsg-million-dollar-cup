// How the drinks take light in and turn it back, from published measurements, and how four bands of light become a screen colour.
/**
 * Absorption (a) and reduced scattering (s) per millimetre at 450, 530, 580 and 640 nm, and the index of refraction.
 * Coffee: spectrum of Yeager and others 2022 at 1.35 % strength. Cream: scattering by fat content after Aernouts and others 2015 and Frisvad and others 2007, absorption as Jensen and others 2001 measured it. Tea and
 * honey: estimates tied to published absorbances; the honey is a light clover honey. Cocoa: Narasimhan and others 2006, darkened. See SAMPLES.md.
 */
const HALF_AND_HALF = { a: [0.0180, 0.0030, 0.0016, 0.0010], s: [6.874, 5.859, 5.436, 5.067] };
export const OPTICS = {
  coffee: { a: [0.866, 0.290, 0.147, 0.0763], s: [0.0038, 0.0035, 0.0034, 0.0031], ior: 1.335, pour: HALF_AND_HALF },
  water: { a: [0, 0, 0.0001, 0.0003], s: [0, 0, 0, 0], ior: 1.333, pour: HALF_AND_HALF },
  honey: { a: [0.0640, 0.0190, 0.0085, 0.0040], s: [0.004, 0.004, 0.004, 0.004], ior: 1.49, pour: HALF_AND_HALF },
  cream: { a: [0.0200, 0.0033, 0.0016, 0.0010], s: HALF_AND_HALF.s, ior: 1.35, pour: { a: [5.77, 1.94, 0.98, 0.51], s: [0.9, 0.8, 0.75, 0.7] } }
};
const TEA = { a: [0.76, 0.37, 0.23, 0.135], s: [0.012, 0.010, 0.009, 0.008] }, COCOA = { a: [2.60, 0.98, 0.58, 0.34], s: [1.11, 0.90, 0.76, 0.65] };
/** Absorption and scattering of what has dissolved, for a drink with this much tea and cocoa in it. */
export const ink = (tea, cocoa) => { const t = tea + cocoa || 1, m = (k) => TEA[k].map((v, i) => (v * (tea || (cocoa ? 0 : 1)) + COCOA[k][i] * cocoa) / t); return { a: m('a'), s: m('s') }; };
const B2R = [[0.0372, -0.6312, 1.0243, 0.5697], [-0.0488, 0.8098, 0.2734, -0.0344], [1.0570, 0.0166, -0.0668, -0.0068]];
/** Colour of white light after it has crossed `mm` of a liquid. */
export const through = (a, mm) => B2R.map((r) => Math.max(0, r.reduce((s, k, i) => s + k * Math.exp(-a[i] * mm), 0)));

/** Colour of a deep drink in white light. The small loss added keeps a clear drink, which turns nothing back, from counting as a perfect mirror. */
export const bodyColor = (a, s) => { const r = a.map((v, i) => { v += 0.002; const w = Math.sqrt(v / (v + s[i])), d = (1 - w) * (1 - 0.139 * w) / (1 + 1.17 * w); return 0.52 * d / (1 - 0.48 * d); }); return B2R.map((q) => Math.max(0, q.reduce((t, k, i) => t + k * r[i], 0))); };

/** Colour of white light that went through `mm` of a clear drink, bounced off porcelain (albedo `white`) and came back out. */
export const over = (a, mm, white = 0.85) => { const r = a.map((v) => { const d = white * Math.exp(-2.35 * v * mm); return 0.97 * 0.52 * d / (1 - 0.48 * d); }); return B2R.map((q) => Math.max(0, q.reduce((t, k, i) => t + k * r[i], 0))); };

/**
 * The light grid's cells (1.7 mm) are wider than the distance light travels in coffee with cream, which loses up to 30 % of the blue. Factor that makes even mixtures match the reference
 * (fitted to the lab's `light` test, good to 6 % from 5 % cream up). Pure cream comes out too
 * bright instead, more so on the coarser grids. a, s: absorption and scattering of one band; n: cells across the light grid.
 */
const ease = (lo, hi, x) => { const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo))); return t * t * (3 - 2 * t); };
export const gridGain = (a, s, n = 64) => { const x = a + s, w = Math.sqrt(a / x); return (1 + ease(0.15, 0.5, x) * (-0.081 + 1.136 * w - 0.704 * w * w)) * (1 + ease(2.5, 5, x) * (0.0075 * n - 0.51)); };

export const BANDS_GLSL = /* glsl */`
vec4 gridGain(vec4 w, vec4 x, float n) { return (1.0 + smoothstep(0.15, 0.5, x) * (-0.081 + 1.136 * w - 0.704 * w * w)) * (1.0 + smoothstep(2.5, 5.0, x) * (0.0075 * n - 0.51)); } // see gridGain above; w: root of the share that is swallowed, x: extinction per mm
vec3 bandsToRGB(vec4 t) { return max(vec3(${B2R.map((r) => `dot(vec4(${r.map((v) => v.toFixed(4)).join(', ')}), t)`).join(', ')}), 0.0); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`;

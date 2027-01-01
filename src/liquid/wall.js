// The wall of the cup above the drink: the line where the surface meets it, and the film that a falling surface leaves behind.
// The line sticks. While the drink rises or sinks beside it, it stays where it is until its angle to the wall reaches one of two limits; only then does it slide. That is why the edge lags behind a wave.
// The film is as thick as the speed of the falling edge makes it (Landau and Levich), runs down by its own weight, the thicker the faster, and dries.
import { G, CUP, LIQUID_Y } from '../physics/cup.js';
const F = (x) => { const s = String(x); return /[.e]/.test(s) ? s : s + '.0'; }, TAU = 6.283185307179586;
export const ROWS = 64, LOW_MM = -3.6, ROW_MM = 0.25; // the map: angle across; row 0 holds the line, the others the film, one every quarter of a millimetre from 3.6 mm under the first level to the rim
/** Lookup for the surface: how far (m) the edge stands over the level beside it, toward direction n. */
export const EDGE_GLSL = `uniform sampler2D uEdge; float edgeAt(vec2 n) { int w = textureSize(uEdge, 0).x; float u = (atan(n.y, n.x) / ${F(TAU)} + 0.5) * float(w) - 0.5, i = floor(u); vec4 a = texelFetch(uEdge, ivec2((int(i) + w) % w, 0), 0), b = texelFetch(uEdge, ivec2((int(i) + 1 + w) % w, 0), 0); return mix(a.x - a.y, b.x - b.y, u - i) * 0.001; }`;
/** For the glaze: thickness of the film (mm) in x, milk in y, and its slope along the wall and up it in zw. d: direction from the axis; y: height over the table (m). */
export const FILM_GLSL = `uniform sampler2D uWetMap; vec4 wallFilm(vec2 d, float y) { vec2 n = vec2(textureSize(uWetMap, 0)), t = vec2(atan(d.y, d.x) / ${F(TAU)} + 0.5, (((y - ${F(LIQUID_Y)}) * 1000.0 - ${F(LOW_MM)}) / ${F(ROW_MM)} + 1.0) / n.y); if (t.y < 1.6 / n.y || t.y > 1.0) return vec4(0); vec2 e = 1.0 / n, k = vec2(${F(TAU * CUP.R * 1000)} / n.x, ${F(ROW_MM)}); vec4 a = textureLod(uWetMap, t, 0.0); return vec4(a.xy, (textureLod(uWetMap, vec2(fract(t.x + e.x), t.y), 0.0).x - textureLod(uWetMap, vec2(fract(t.x - e.x), t.y), 0.0).x) / (2.0 * k.x), (textureLod(uWetMap, t + vec2(0, e.y), 0.0).x - textureLod(uWetMap, t - vec2(0, e.y), 0.0).x) / (2.0 * k.y)); }`;

export class Wall {
  /** n: points round the cup. head: GLSL that defines dyeAt(texture, xz, depth) and its uniforms. h: width of the solver's cells. */
  constructor(g, n, h, head) {
    this.g = g; this.map = g.pair(n, ROWS, 'rgba16', true); this.sort = { rest: 1.9, low: 1.0, high: 2.75, dry: 0.0006 };
    this.p = g.program('wall-film', `${head} uniform sampler2D uW, uSlope, uC; uniform vec4 uLine; uniform float uDt, uNu, uSt, uDry; out vec4 o; const int W = ${n}, K = ${ROWS}; vec4 at(ivec2 c) { return texelFetch(uW, ivec2((c.x + W) % W, c.y), 0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float bumps(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
/** Flow down the wall: thickness times mean speed, in mm2/s, for a film h mm thick. Uneven glaze lets some places run ahead, which is how fingers start. */
float flow(ivec2 c, float h) { if (c.y >= K) return 0.0; float v = ${F(G)} * h * h * 1e-3 / (3.0 * uNu) * (0.35 + 1.3 * bumps(vec2(c) * vec2(0.45, 0.06))); return h * min(v, 0.45 * ${F(ROW_MM)} / uDt); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float a = (gl_FragCoord.x / float(W) - 0.5) * ${F(TAU)}; vec2 d = vec2(cos(a), sin(a)); vec4 line = at(ivec2(c.x, 0)); float E = textureLod(uSlope, d * ${F(CUP.R - 0.0016)} / ${F(0.109)} + 0.5, 0.0).x * ${F(h * 1000)};
  if (c.y == 0) { float z = line.w < 0.5 ? E + uLine.x : line.x; z = mix(z, 0.5 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x), line.w < 0.5 ? 0.0 : 0.12); float r = z - E; r += (uLine.x - r) * min(1.0, uDt * 0.7); r = clamp(r, uLine.y, uLine.z); z = min(E + r, 11.8); o = vec4(z, min(E, z), mix(line.z, line.w < 0.5 ? 0.0 : (z - line.x) / uDt, 0.5), 1); return; }
  float y = (float(c.y) - 0.5) * ${F(ROW_MM)} + ${F(LOW_MM)}; vec4 w = at(c); if (y < line.x) { float U = clamp(-line.z * 0.001, 0.003, 0.6); o = vec4(min(0.94 * 1000.0 * sqrt(uSt / ${F(G)}) * pow(uNu * U / uSt, 0.6667), 0.45), dyeAt(uC, d * ${F(CUP.R * 0.95)}, 0.0004).x, 0, 0); return; }
  vec4 up = c.y + 1 < K ? at(c + ivec2(0, 1)) : vec4(0); float in_ = flow(c + ivec2(0, 1), up.x) * uDt / ${F(ROW_MM)}, out_ = flow(c, w.x) * uDt / ${F(ROW_MM)}, h = w.x + in_ - out_; h += 0.02 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x - 2.0 * w.x); o = vec4(max(0.0, h - uDry * uDt), h > 1e-6 ? ((w.x - out_) * w.y + in_ * up.y) / max(1e-6, w.x + in_ - out_) : 0.0, 0, 0); }`);
  }
  clear() { this.g.clear(this.map.r, this.map.w); }
  /** slope: height of the surface over its first level, in cells. */
  step(dt, { slope, dye, nu, sigma, rho, uniforms }) { const s = this.sort, m = this.map; this.g.run(this.p, m.w, { ...uniforms, uW: m.r, uSlope: slope, uC: dye, uLine: [s.rest, s.low, s.high, 0], uDt: dt, uNu: nu, uSt: sigma / rho, uDry: s.dry }); m.swap(); }
}

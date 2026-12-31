// The drink itself. The mesh rides the simulated surface. Colour is never painted on: each pixel follows the bent view ray
// through the liquid and adds up what the coffee and the cream along it absorb and scatter, in four bands of light.
import * as THREE from 'three';
import { SUN_GLSL, SUN_DIR, SUN_COLOR } from './light.js';
import { GI_GLSL, NOISE_GLSL } from './lit.js';
import { ROOM_GLSL } from './room.js';
import { DYE_GLSL, DYE_AT, MIX_GLSL, HALF } from '../liquid/drink.js';
import { HIT_GLSL } from '../liquid/solver.js';
import { DROP } from '../liquid/drop-table.js';
import { OPTICS, ink, through, bodyColor, BANDS_GLSL } from './optics.js';
import { CUP, LIQUID_Y, RIM_Y, BOX, CUP_GLSL, innerRadius } from '../physics/cup.js';

export { OPTICS, ink, through, bodyColor, BANDS_GLSL };
const CUPSKY_GLSL = /* glsl */`uniform vec3 uCupSky; vec3 cupSky(vec2 xz) { vec2 p = xz / R_CUP; p *= min(1.0, 0.97 / max(length(p), 1e-4)); float r = dot(p, p), q = r * r; return uCupSky * (vec3(1.380, 1.057, 0.696) + p.x * (vec3(0.181, 0.218, 0.258) + q * vec3(-0.072, -0.052, -0.056)) + p.y * (vec3(0.066, 0.084, 0.106) + q * vec3(0.128, 0.147, 0.173)) + r * vec3(-0.040, -0.129, -0.225) + p.x * p.y * vec3(0.125, 0.155, 0.181) - (p.y * p.y - p.x * p.x) * vec3(0.063, 0.061, 0.059) + r * q * vec3(-0.168, -0.030, 0.122)); }`;
export const DRINK_GLSL = /* glsl */`
${DYE_GLSL}${DYE_AT}${MIX_GLSL}${BANDS_GLSL}
uniform sampler2D uDye, uGlow, uWander, uSkin, uSurf, uSpark, uLit; uniform vec4 uGlowN; uniform float uSteps, uIor, uGlassCup, uAmb;
uniform sampler2D uCupLight; uniform float uClear, uOpen; uniform vec3 uMeanTint; vec2 wallUv(vec3 q) { return vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)); }
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; } vec2 gridUv(vec2 p) { return p / DYE_HALF * 0.5 + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
float gTop = H_CUP; // height of the liquid where this pixel looks, above the inner floor
/** Light from the room that reaches the drink inside the cup, with everything that stands around it: a fit to a Cycles measurement, good to 6 %. */
${CUPSKY_GLSL}
struct March { vec4 light, left, fog, turned; float haze; }; // light sent towards the eye per unit of sunlight, share of the background that gets through, mean extinction per mm, share of the light coming in along the ray that is thrown back; how often light is knocked off its straight way (reduced depth)
float wallSlope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 wallNormal(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, wallSlope(q.y))).xzy); }
/** Share of the light falling on a deep liquid that comes back out: Hapke-like closed form for four bands. A absorbs, S scatters. */
vec4 bodyReflects(vec4 A, vec4 S) { vec4 w = sqrt(A / max(A + S, vec4(1e-5))), r = (1.0 - w) * (1.0 - 0.139 * w) / (1.0 + 1.17 * w); return 0.52 * r / (1.0 - 0.48 * r); }
/** Follows a ray from p (cup metres, floor centre at 0) along d for len metres. more: extra cream near the start, from a drop. */
March marchDrink(vec3 p, vec3 d, float len, float jitter, float more) {
  March m; m.light = vec4(0.0); m.left = vec4(1.0); m.fog = vec4(0.0); m.turned = vec4(0.0); m.haze = 0.0; vec4 in4 = vec4(1.0); float n = floor(uSteps * (1.0 + 0.9 * uOpen)), t0 = 0.0, seen = 0.0; /* clear drinks show cream at every depth, so they get finer samples */
  for (float i = 0.0; i < n; i++) {
    float q = (i + 1.0) / n, t1 = len * mix(0.10 * q + 0.90 * q * q * q, 0.60 * q + 0.40 * q * q * q, uOpen) /* a clear drink is seen right down to the floor */, dt = t1 - t0; vec3 s = p + d * (t0 + dt * jitter); t0 = t1; float down = max(0.0, H_CUP + surf(s.xz).x * 0.001 - s.y);
    vec2 c = dyeAt(uDye, s.xz, down).xy; c.x = max(c.x, more * exp(-t1 * 700.0)); vec4 A = absorbs(c), S = scatters(c), X = max(A + S, 1e-6), e = exp(-X * dt * 1000.0), G = layered(uGlow, uGlowN, s.xz, down);
    vec4 k = m.left * (1.0 - e), w = A / X; in4 *= exp(-A * w * dt * 1000.0); /* clear liquid in front dims the light once more on its way in; what is mixed with cream is already in the cream's own reflectance */ m.turned += k * in4 * bodyReflects(A, S); m.light += k * (1.0 - w) * G * gridGain(sqrt(w), X, uGlowN.x) * 0.0795775; m.left *= e; m.fog += X * dt; m.haze += dot(scatters(vec2(c.x, 0.2 * c.y)), vec4(250.0)) * dt; /* tea is clear: it colours more than it clouds */ seen = t1; if (max(m.left.w, m.left.z) < 0.004) break;
  }
  m.fog /= max(seen, 1e-6); return m;
}
/** Four neighbouring pixels take their samples a quarter of a step apart; the mean of the four has four times as many samples and no grain. */
float fourth(vec2 px) { ivec2 i = ivec2(px) & 1; return 0.125 + 0.5 * float(i.x) + 0.25 * float(i.y); }
vec4 ofFour(vec4 v, vec2 e) { vec4 o = v + dFdx(v) * e.x; return max(vec4(0.0), o + dFdy(v) * e.y); }
void ofFour(inout March m, vec2 px) { vec2 e = 0.5 - vec2(ivec2(px) & 1); m.light = ofFour(m.light, e); m.left = ofFour(m.left, e); m.fog = ofFour(m.fog, e); m.turned = ofFour(m.turned, e); }
`;

/** What a ray sees once it has left the glass: the saucer, the table or the room. Uses the picture drawn so far. */
export const BEYOND_GLSL = /* glsl */`
uniform mat4 uVP; const float FLOOR_CUP = ${CUP.FLOOR_Y.toFixed(4)};
// the rod: uRodA is its tip in cup metres, w: 1 while it is in the drink; uRodD the way it points up
uniform vec4 uRodA; uniform vec3 uRodD;
vec3 drawn(vec3 h, vec3 far, vec3 o, float lod) {
  if (uRodA.w > 0.5) { // on screen the rod stands in front of the saucer, but light from the saucer does not know that: look just beside it
    vec3 v = h - cameraPosition, n = cross(v, uRodD), g = uRodA.xyz + vec3(0.0, FLOOR_CUP, 0.0) - cameraPosition; float l = length(n), z = length(v); if (l > 1e-4 * z) { n /= l; float d = dot(g, n), c = dot(v, uRodD) / z, a = dot(g, uRodD), b = dot(g, v) / z, along = (c * b - a) / max(1e-4, 1.0 - c * c), near = (b - a * c) / max(1e-4, 1.0 - c * c);
      float room_ = (along > 0.114 || along < 0.012 ? 0.0060 : 0.0034) + 0.0004 * exp2(lod); if (along > -0.004 && along < 0.137 && near > 0.0 && near < z && abs(d) < room_) h += n * (d > 0.0 ? d - room_ : d + room_) * z / near; } }
  vec4 c = uVP * vec4(h, 1.0); vec2 s = c.xy / c.w * 0.5 + 0.5, e = min(s, 1.0 - s); float in_ = c.w > 0.0 ? smoothstep(0.0, 0.04, min(e.x, e.y)) : 0.0;
  vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(h)); return mix(mix(wood, textureLod(uBack, s, lod).rgb, in_), far, smoothstep(-0.10, -0.03, o.y));
}
vec3 beyond(vec3 w, vec3 o, float lod) {
  vec3 far = room(o, lod + 1.0), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y, g = w + o * w.y / -o.y; float off = smoothstep(0.0780, 0.0800, length(h.xz)); vec3 a = off < 1.0 ? drawn(h, far, o, lod) : vec3(0.0), b = off > 0.0 ? drawn(g, far, o, lod) : vec3(0.0); c = mix(a, b, off); } // the saucer, then the table past its edge
  return c;
}
/** The same as it looks through a thin haze: spread is the angle, in radians, over which the light has been scattered. */
vec3 beyondSoft(vec3 w, vec3 o, float spread) {
  float a = log2(max(2.0, spread * float(textureSize(uRoom, 0).x) * 0.16)); vec3 far = room(o, a), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y; if (length(h.xz) > 0.079) h = w + o * w.y / -o.y; float px = 0.5 * float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1])) / max(0.05, length(cameraPosition - h)); c = drawn(h, far, o, min(5.0, log2(max(1.0, spread * length(h - w) * px)))); }
  return c;
}
`;
export const OUTSIDE_GLSL = BEYOND_GLSL + /* glsl */`
/** Share of the light inside that the wall mirrors back, for the cosine it arrives at. */
float mirrored(float ci) { float s2 = uIor * uIor * (1.0 - ci * ci); if (s2 >= 0.9999) return 1.0; float ct = sqrt(1.0 - s2), rs = (uIor * ci - ct) / (uIor * ci + ct), rp = (uIor * ct - ci) / (uIor * ct + ci); return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0); }
struct Out { vec4 light; vec3 far; }; // light picked up inside after the first wall, in bands; what is seen beyond the cup
/** A ray inside the drink reaches its side at q (cup metres) with this much of it left: part passes through bent, the rest is mirrored back in and goes on through the drink. */
Out outside(vec3 q, vec3 t, float lod, vec4 left, float haze) {
  Out r; r.light = vec4(0.0); r.far = vec3(0.0); float sight = exp(-10.0 * haze), spread = min(0.9, sqrt(2.0 * haze)); /* fat and fine grounds nudge light forward about ten times before it has turned round: what is seen through them blurs first and fades later */
  for (int b = 0; b < 3; b++) {
    vec3 n = q.y > gTop - 0.0004 ? vec3(0.0, -1.0, 0.0) : wallNormal(q), w = vec3(q.x, q.y + FLOOR_CUP, q.z); float ci = abs(dot(t, n)), F = mirrored(ci), Fw = F;
    if (F < 0.9999) r.far += bandsToRGB(left) * beyond(w, refract(t, n, uIor), lod) * (1.0 - F) * sight;
    if (sight < 0.97) { float d = spread * sqrt(max(0.0, 1.0 - ci * ci)) + 0.5 * spread * spread, cc = sqrt(1.0 - 1.0 / (uIor * uIor)) + 0.08; Fw = 0.0; for (int k = 0; k < 5; k++) Fw += 0.2 * mirrored(clamp(ci + d * (float(k) - 2.0) * 0.6, 0.02, 1.0)); if (Fw < 0.9999) r.far += bandsToRGB(left) * beyondSoft(w, refract(ci < cc ? normalize(t - n * (cc - ci)) : t, n, uIor), spread) * (1.0 - Fw) * (1.0 - sight); }
    left *= mix(Fw, F, sight); if (b == 2 || max(left.w, left.z) < 0.006) break;
    t = reflect(t, n); q += n * 0.0003; float lo = 0.0, hi = 0.14, t0 = 0.0; for (int i = 0; i < 12; i++) { float md = 0.5 * (lo + hi); vec3 e = q + t * md; if (e.y > 0.0 && e.y < gTop && length(e.xz) < cupInnerRadius(e.y)) lo = md; else hi = md; }
    for (int i = 0; i < 7; i++) { float u = float(i + 1) / 7.0, t1 = lo * u * (0.35 + 0.65 * u), dt = t1 - t0; vec3 s = q + t * (t0 + 0.5 * dt); t0 = t1; float down = max(0.0, gTop - s.y); vec2 c = dyeAt(uDye, s.xz, down).xy; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * dt * 1000.0); r.light += left * (1.0 - e) * S / X * layered(uGlow, uGlowN, s.xz, down) * 0.0795775; left *= e; }
    q += t * lo;
  }
  return r;
}
// --- the rod below the surface
uniform vec3 uFloorColor;
/** How far along the ray the rod is, how much of the pixel (px metres wide) it covers, and its normal there. */
float rodHit(vec3 p, vec3 t, float len, float px, out vec3 n, out float cover) {
  n = vec3(0.0, 1.0, 0.0); cover = 0.0; float best = len; if (uRodA.w < 0.5) return best;
  vec3 o = p - uRodA.xyz; float td = dot(t, uRodD), od = dot(o, uRodD); vec3 a = t - td * uRodD, b = o - od * uRodD; const float R = 0.0019, B = 0.0036;
  float A = max(dot(a, a), 1e-8), m = dot(a, b), far = sqrt(max(0.0, dot(b, b) - m * m / A)), c = clamp((R - far) / px + 0.5, 0.0, 1.0); if (c > 0.0) { float s = (-m - sqrt(max(0.0, A * (R * R - far * far)))) / A, h = od + td * s; if (s > -0.0005 && s < best && h > 0.0058) { best = max(s, 0.0); cover = c; n = normalize(b + a * s); } }
  vec3 e = o - uRodD * B; m = dot(t, e); far = sqrt(max(0.0, dot(e, e) - m * m)); c = clamp((B - far) / px + 0.5, 0.0, 1.0); if (c > 0.0) { float s = -m - sqrt(max(0.0, B * B - far * far)); if (s > 0.0 && s < best) { best = s; cover = c; n = normalize(e + t * s); } }
  return best;
}
/** What the brass at h shows: the sky through the surface where it faces up, the inside of the cup elsewhere, both dimmed by the drink. */
vec3 rodLooks(vec3 h, vec3 n, vec3 t, vec3 amb) {
  vec3 r = reflect(t, n), gold = vec3(0.86, 0.63, 0.30), o = refract(r, vec3(0.0, -1.0, 0.0), uIor); float up = dot(o, o) > 0.1 ? smoothstep(0.02, 0.25, o.y) : 0.0, down = max(0.0, gTop - h.y);
  // the floor is dark right under the tip, the wall brightest near the surface; and the ball mirrors its own shaft
  float foot = r.y < -0.02 ? length(h.xz + r.xz * h.y / -r.y - uRodA.xz) : 1.0, shade = (0.22 + 0.78 * smoothstep(0.001, 0.013, foot)) * (0.72 + 0.38 * smoothstep(-0.5, 0.5, r.y)); vec3 side = (uGlassCup > 0.5 ? room(normalize(vec3(r.x, max(r.y, -0.2), r.z)), 4.0) : uFloorColor * 0.31830989 * amb * 0.9) * shade;
  vec3 b = h - uRodA.xyz - uRodD * 0.0036; if (dot(b, uRodD) < 0.0040 && dot(b, b) < 0.0000150) { vec3 a = r - dot(r, uRodD) * uRodD, c = b - dot(b, uRodD) * uRodD; float A = max(dot(a, a), 1e-6), m = -dot(a, c) / A; float miss = m > 0.0 ? length(c + a * m) : 1.0; if (dot(b + r * max(m, 0.0), uRodD) > 0.002) { float hit = 1.0 - smoothstep(0.0014, 0.0022, miss); gold *= mix(vec3(1.0), gold * 0.75, hit); } }
  vec4 A = absorbs(dyeAt(uDye, h.xz, down).xy) * 1000.0; return gold * (mix(side * bandsToRGB(exp(-A * 0.022)), up > 0.0 ? room(o, 3.0) * bandsToRGB(exp(-A * down / max(0.3, r.y))) : vec3(0.0), up) + 0.06 * amb * bandsToRGB(exp(-A * down * 1.3)));
}
float pixelAt(vec3 w) { return 2.0 * length(cameraPosition - w) / (float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1]))); }`;

const VERT = /* glsl */`
uniform sampler2D uSurf; uniform vec3 uShift; centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
${CUP_GLSL}
${HIT_GLSL}
float mapAt(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; }
#ifdef PATCH
uniform int uPatch;
void main() { // the exact shape of a drop's crater and jet: position.x runs along the curve, position.z around it
  vec4 h = uHit[uPatch]; float R = DROP_REACH * h.w, a = position.z, share = uHit2[uPatch].y; vec2 dir = vec2(cos(a), sin(a)); vec3 c = dropAt(uPatch, position.x), n = dropAt(uPatch, position.x + 0.5), b = dropAt(uPatch, max(0.0, position.x - 0.5));
  float m = 0.0, far = dropHeight(uPatch, R); vec2 g = vec2(0.0); float k = 0.0; for (int i = 0; i < 12; i++) { float t = 6.2831853 * float(i) / 12.0; vec2 d = vec2(cos(t), sin(t)), q = h.xy + d * R; if (length(q) > 0.0515) continue; float z = mapAt(q) - far; m += z; g += z * d; k += 1.0; } m /= max(k, 1.0); g = k > 11.5 ? g / 6.0 / R : vec2(0.0);
  vec2 e = dir * c.x, p = h.xy + e; float level = m + dot(g, e), y = mix(mapAt(p), level + c.y, share); vec2 T = n.xy - b.xy; vec3 nn = normalize(vec3(-T.y * dir.x, max(T.x, -T.x * 0.0) , -T.y * dir.y) + vec3(-g.x, 0.0, -g.y) * abs(T.x)); if (T.x < 0.0) nn = normalize(vec3(-T.y * dir.x, T.x, -T.y * dir.y)); if (position.x < 0.25) nn = vec3(0.0, 1.0, 0.0);
  vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vN = normalize(mix(normalize(vec3(-s.y, 1.0, -s.z)), nn, share)); vDrop = vec4(c.x / R, y - level, c.x, uHit2[uPatch].z * share); vEdge = R_CUP - length(p); vWP = vec3(p.x, ${LIQUID_Y.toFixed(5)} + y, p.y); vClip = projectionMatrix * viewMatrix * vec4(vWP + uShift, 1.0); gl_Position = share > 0.001 ? vClip : vec4(2.0, 2.0, 2.0, 1.0);
}
#else
void main() {
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP; float h = mapAt(p), wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${CUP.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${LIQUID_Y.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vDrop = vec4(0.0); vN = vec3(0.0, 1.0, 0.0); vClip = projectionMatrix * viewMatrix * vec4(w + uShift, 1.0); gl_Position = vClip;
}
#endif`;
const FRAG = /* glsl */`
centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
uniform int uPatch; uniform float uLensR, uTime, uMirrorOn, uMicro, uRim, uProc, uCaustics, uNormals, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform float uFloat; uniform vec2 uTexel;
${CUP_GLSL}
${SUN_GLSL}
${GI_GLSL}
${NOISE_GLSL}
${ROOM_GLSL}
${DRINK_GLSL}
${OUTSIDE_GLSL}
${HIT_GLSL}
// very fine wind and convection ripples riding on the simulated waves: a sum of Gerstner (trochoidal) waves
vec2 gerstnerSlope(vec2 p) {
  vec2 g = vec2(0.0); float a = 0.10 + 0.25 * uActivity;
  for (int i = 0; i < 6; i++) { float f = float(i), th = f * 2.4 + 0.7, k = 6.2832 / (0.0052 + 0.0041 * f), w = sqrt(9.81 * k + 5.3e-5 * k * k * k); vec2 d = vec2(cos(th), sin(th)); float amp = 0.0000016 * a * (1.0 + 0.4 * f), ph = k * dot(d, p) - w * uTime * 0.35; float s = sin(ph), Q = 0.55; g -= d * k * amp * s / max(0.35, 1.0 - Q * k * amp * cos(ph) * 40.0); }
  return g * uMicro;
}
float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }
/** The mist that floats a hair above a hot drink: droplets a hundredth of a millimetre wide, in drifting patches with soft, ragged gaps. */
float mistVeil(vec2 xz) {
  vec2 a = xz * 34.0 + uTime * vec2(0.020, -0.013), w = vec2(fbm(vec3(xz * 48.0, uTime * 0.05)), fbm(vec3(xz * 48.0 + 7.0, uTime * 0.05))) - 0.5; float patch_ = fbm(vec3(a + 1.6 * w, uTime * 0.035)), fine = fbm(vec3(xz * 160.0 + 3.0 * w, uTime * 0.08));
  return smoothstep(0.30, 0.62, patch_ + 0.22 * (fine - 0.5)) * (0.55 + 0.9 * fine);
}
/** What a ray sees that leaves a jet or a bulge of liquid at (q, y) above the level: the cup's wall, the room over the rim, or the dark drink. */
vec3 around(vec2 q, float y, vec3 o, vec3 amb) { float a = dot(o.xz, o.xz) + 1e-6, b = dot(q, o.xz), t = (-b + sqrt(max(0.0, b * b - a * (dot(q, q) - BOX * BOX)))) / a, up = ${LIQUID_Y.toFixed(5)} + y + o.y * t; vec3 wp = vec3(q + o.xz * t, up).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wall = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * mix(0.35, 1.05, uClear) /* light goes around many times in a white cup of clear liquid */ + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); return up > ${RIM_Y.toFixed(5)} ? min(room(o, 2.0), vec3(12.0)) : up > ${LIQUID_Y.toFixed(5)} ? mix(wall, room(o, 2.0), 0.8 * uGlassCup) : wall * mix(0.10, 0.85, uClear); }
void main() {
  vec2 xz = vWP.xz; vec4 s = surf(xz); gTop = H_CUP + surf(xz * 0.9).x * 0.001; vec4 skin = textureLod(uSkin, gridUv(xz), 0.0); vec3 V = normalize(cameraPosition - vWP);
#ifdef PATCH
  if (vDrop.x > 0.600) discard; vec3 N = normalize(vN); if (!gl_FrontFacing && dot(N, V) < 0.0) N = -N; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec2 slope = -N.xz / max(0.25, N.y);
#else
  for (int i = 0; i < 2; i++) if (uHit2[i].y > 0.001 && uHit[i].w > 0.0 && length(xz - uHit[i].xy) < 0.596 * DROP_REACH * uHit[i].w) discard;
  vec2 slope = s.yz + gerstnerSlope(xz); if (uFloat > 0.0) { vec2 g = vec2(0.0); float w = 0.0; for (int i = 0; i < 16; i++) { float a = 2.3999632 * float(i), q = sqrt((float(i) + 0.5) / 16.0); vec2 d = vec2(cos(a), sin(a)) * q; float k = 1.0 - q * q; g += d * k * min(1.0, dyeAt(uDye, xz + d * 0.0018, 0.0004).x * 1.5); w += k * q * q * 0.5; } slope += uFloat * g / (w * 0.0018); } /* cream on honey stands a millimetre proud, with a round shoulder finer than the grid */ vec3 N = normalize(vec3(-slope.x * uNormals, 1.0, -slope.y * uNormals)); if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V)));
#endif
  // cocoa: dry grains that clump, blended to their average where they are smaller than a pixel
  float grain = 0.5, dust = skin.x, dustMask = 0.0, px = max(length(dFdx(xz)), length(dFdy(xz))); if (dust > 0.004) {
    float d = dust * (0.55 + 0.9 * fbm(vec3(xz * 420.0, 4.0))) * 2.1; for (int i = 0; i < 2; i++) { float f = i == 0 ? 3000.0 : 6100.0; vec2 c = cells(vec3(xz * f, 2.0 + float(i) * 7.0)); float have = step(c.y, d), m = have * (1.0 - smoothstep(0.34, 0.50, c.x * (0.8 + 0.5 * c.y))); m = mix(m, clamp(d, 0.0, 1.0) * 0.66, smoothstep(0.5, 1.6, px * f)); dustMask = max(dustMask, m); grain = mix(grain, c.y / max(d, 0.05), 0.5); } dustMask = max(dustMask, smoothstep(0.75, 1.25, d)); }
  vec2 stepX = dFdx(xz), stepY = dFdy(xz); float phi = ign(gl_FragCoord.xy) * 6.2832; float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP, vec3(0.0, 1.0, 0.0), phi);
  float r = length(xz) / R_CUP; vec3 amb = cupSky(xz);
  amb += SUN_E / lum(SUN_E) * textureLod(uLit, gridUv(xz), 0.0).z; /* light from the cup's white wall */
  float cosI = max(0.0, dot(N, SUN_DIR)); vec3 sun = SUN_E * sunV * cosI; vec4 spark = textureLod(uWall, filmUv(xz), 0.0); vec3 wallGlow = SUN_E * uSun * spark.x * uCaustics * windowLight(vWP);
  vec3 arrive = sun + wallGlow + amb, tint = arrive / max(lum(arrive), 1e-4); float NV = max(0.02, dot(N, V)), F = fresnel(NV, uIor), out_ = (1.0 - F) / (uIor * uIor);
  // --- what comes up from inside
  vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(xz.x, vWP.y - FLOOR_CUP, xz.y), col = vec3(0.0); float len = 0.0, lens = 0.0;
#ifdef PATCH
  { // a jet is a thin clear column: follow the bent ray through its real shape. Either it leaves again and shows the cup beyond, tinted by the few millimetres it crossed, or it goes down into the drink
    float rise = vDrop.y; if (rise > 0.0002) {
      vec2 c0 = uHit[uPatch].xy, q = xz; float base = dropHeight(uPatch, 0.95 * DROP_REACH * uHit[uPatch].w), go = 0.0, y = rise; bool out_ = false; for (int k = 0; k < 20; k++) { go += 0.0005; q = xz + T.xz * go; y = rise + T.y * go; if (y < -0.0002) break; if (y > dropHeight(uPatch, length(q - c0)) - base) { out_ = true; break; } }
      if (out_) for (int k = 0, n = 6; k < n; k++) { float b = 0.00025 / float(1 << k); vec2 q1 = xz + T.xz * (go - b); if (rise + T.y * (go - b) > dropHeight(uPatch, length(q1 - c0)) - base) go -= b; q = xz + T.xz * go; y = rise + T.y * go; }
      if (out_) { float r = length(q - c0), h1 = dropHeight(uPatch, r + 0.0004), h0 = dropHeight(uPatch, max(0.0, r - 0.0004)); vec3 n2 = normalize(vec3((q - c0) / max(r, 1e-5) * (h0 - h1) / 0.0008, 1.0).xzy), o = refract(T, -n2, uIor); float leaves = dot(o, o) < 0.01 ? 0.0 : 1.0 - fresnel(max(0.001, dot(o, n2)), uIor); /* light that meets the far side too flat is mirrored down into the drink */ if (leaves <= 0.0) o = T; vec2 m = vec2(max(vDrop.w, dyeAt(uDye, xz, 0.0003).x), 0.0); vec4 A = absorbs(m), S = scatters(m), X = A + S + 1e-5, e = exp(-X * go * 1000.0);
        lens = smoothstep(0.0010, 0.0024, rise) * smoothstep(0.0, 0.0016, y) * leaves; col = lens * (around(q, y, o, amb) * bandsToRGB(e) + bandsToRGB((1.0 - e) * S / X) * arrive * 0.31830989 * 0.8); } } }
#endif
  if (lens < 0.99) {
    { float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; } len = lo; }
    March m = marchDrink(p, T, len, mix(0.5, fourth(gl_FragCoord.xy), smoothstep(8.0, 20.0, uSteps) * mix(1.0, 0.45, uOpen)), vDrop.w);
#ifndef PATCH
    ofFour(m, gl_FragCoord.xy);
#endif
    vec3 body = bandsToRGB(m.light) * tint;
    // very milky liquid: light turns back within a fraction of a millimetre, finer than the light grid, so the formula for deep liquid takes over
    { vec2 c = dyeAt(uDye, xz, 0.0004).xy; c.x = max(c.x, vDrop.w); vec4 A = absorbs(c), S = scatters(c), Rd = bodyReflects(A, S); float k = smoothstep(0.7, 2.6, S.y); if (k > 0.0) { // a thin veil lets part of the light through to what lies below
        float t = 0.8 * S.y; for (int i = 0; i < 2; i++) { vec2 b = dyeAt(uDye, xz, i == 0 ? 0.0014 : 0.0030).xy; b.x = max(b.x, vDrop.w); t += scatters(b).y * (i == 0 ? 1.2 : 2.0); } t *= 0.75; body = mix(body, bandsToRGB(Rd) * arrive * 0.31830989 * uIor * uIor, k * t / (1.0 + t)); } }
    if (max(m.left.w, m.left.z) > 0.004) { // the porcelain shows wherever the drink is thin or clear: at the rim, and down to the floor in water and tea
      vec3 q = p + T * len; float down = max(0.0, H_CUP + s.x * 0.001 - q.y), mm = down * 1000.0, sight = exp(-10.0 * m.haze); vec3 si = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor); vec2 e = q.xz + si.xz * down / si.y; float net = mix(1.0, textureLod(uSpark, filmUv(q.xz), 0.0).x, uCaustics * smoothstep(0.0, 0.004, down) * (0.25 + 0.75 * sight)); vec3 fn = wallNormal(q);
      float lit = length(e) < R_CUP ? textureLod(uLit, gridUv(e), 0.0).x / max(SUN_DIR.y * lum(SUN_E), 1e-3) : 0.0; float clear = uClear; vec4 again = 1.0 / (1.0 - 0.40 * exp(-m.fog * mm * 2.4)), there = again * exp(-m.fog * mm / si.y), sky = again * exp(-m.fog * mm * 1.25); /* again: light the surface throws back down for another go */ float across = max(0.0, dot(fn, si)); net = mix(1.0, clamp(net / max(0.1, across / max(0.05, fn.y * si.y)), 0.0, 5.0), smoothstep(0.30, 0.55, fn.y)); vec3 beam = SUN_E * lit * (SUN_DIR.y / si.y) * net * across;
      vec3 E = beam * bandsToRGB(m.left * mix(there, exp(-m.fog * length(q - vec3(e.x, H_CUP, e.y)) * 1000.0), clear)) + (amb * (0.55 + 0.35 * fn.y) + SUN_E * lit * 0.06) * bandsToRGB(m.left * sky) * (1.0 - clear);
      E += (1.0 - clear) * 0.27 * bandsToRGB(m.left * layered(uWander, uGlowN, q.xz, down)) * tint; /* light that cream has scattered is not lost: it wanders on and reaches the wall from all sides */
      if (clear > 0.01) E += clear * bandsToRGB(m.left * textureLod(uCupLight, wallUv(q), 0.0)) * uMeanTint;
      vec3 glaze = uFloorColor; if (uProc > 0.0) { vec3 g = vec3(q.x, q.y + FLOOR_CUP, q.z); float fp = px * len / max(0.02, length(cameraPosition - vWP)) + px; vec2 c1 = cells(g * 760.0), c2 = cells(g * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c1.x)) * step(0.80, c1.y) * 0.75 * (1.0 - smoothstep(0.0003, 0.0009, fp)) + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y) * (1.0 - smoothstep(0.0008, 0.0022, fp)); glaze = mix(glaze * mix(vec3(1.0), vec3(0.965, 0.955, 0.93), fbm(g * 95.0) * uProc), vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc * sight); } /* the same glaze as above the drink, bent by its surface */ vec3 seen = glaze * 0.31830989 * E; if (uGlassCup > 0.5) { Out o;
#ifndef PATCH
        if (vEdge < 0.006 && uSteps > 14.0) { o.far = vec3(0.0); o.light = vec4(0.0); for (int i = 0; i < 4; i++) { // at the wall the surface curls up within a pixel or two, and what is seen through it flips from the table to the inside of the cup: four looks per pixel
            vec2 e = vec2(i == 0 ? -0.125 : i == 1 ? 0.375 : i == 2 ? -0.375 : 0.125, i == 0 ? -0.375 : i == 1 ? -0.125 : i == 2 ? 0.125 : 0.375), x = xz + stepX * e.x + stepY * e.y; vec4 s1 = surf(x); vec3 N1 = normalize(vec3(-s1.y * uNormals, 1.0, -s1.z * uNormals)), V1 = normalize(cameraPosition - vec3(x.x, vWP.y, x.y)); if (dot(N1, V1) < 0.02) N1 = normalize(N1 + V1 * (0.02 - dot(N1, V1))); vec3 T1 = refract(-V1, N1, 1.0 / uIor), p1 = vec3(x.x, p.y, x.y); float lo = 0.0, hi = 0.14; for (int k = 0; k < 11; k++) { float md = 0.5 * (lo + hi); vec3 z = p1 + T1 * md; if (z.y > 0.0 && length(z.xz) < cupInnerRadius(z.y)) lo = md; else hi = md; }
            Out o1 = outside(p1 + T1 * lo, T1, 0.8, m.left, m.haze); o.far += 0.25 * o1.far; o.light += 0.25 * o1.light; } } else
#endif
        o = outside(q, T, 0.8, m.left, m.haze); seen = o.far * 0.92 * uIor * uIor + bandsToRGB(o.light) * tint; }
      body += seen; }
#ifndef PATCH
    if (uRodA.w > 0.5) { vec3 n; float cover, at = rodHit(p, T, len, pixelAt(vWP), n, cover); if (cover > 0.0) { March k = marchDrink(p, T, at, 0.5, 0.0); body = mix(body, bandsToRGB(k.light) * tint + bandsToRGB(k.left) * rodLooks(p + T * at, n, T, amb) * uIor * uIor, cover * smoothstep(0.0, 0.06, max(k.left.w, k.left.z))); } }
#endif
    col += (1.0 - lens) * body * out_ / max(1e-3, 1.0 - F);
  }
  if (uFlowView > 0.0) { // vorticity of the surface flow: amber turns one way, blue the other
    vec2 u = gridUv(xz); float e = 1.0 / uFlowN; vec2 a = textureLod(uFlowTex, u + vec2(e, 0.0), 0.0).xy, b = textureLod(uFlowTex, u - vec2(e, 0.0), 0.0).xy, c = textureLod(uFlowTex, u + vec2(0.0, e), 0.0).xy, d = textureLod(uFlowTex, u - vec2(0.0, e), 0.0).xy; float w = ((a.y - b.y) - (c.x - d.x)) / (4.0 * DYE_HALF * e), k = 1.0 - exp(-abs(w) / 9.0);
    vec3 tone = w > 0.0 ? mix(vec3(0.95, 0.50, 0.10), vec3(1.0, 0.86, 0.45), k * k) : mix(vec3(0.05, 0.32, 0.85), vec3(0.45, 0.85, 1.0), k * k); col = mix(col, tone * (0.25 + 1.6 * k), uFlowView * k * 0.92); }
  if (dustMask > 0.0) { vec3 dc = mix(vec3(0.072, 0.042, 0.026), vec3(0.122, 0.071, 0.045), grain) * mix(0.42, 1.0, smoothstep(0.15, 0.80, dust)); /* a thin streak is wet through, and wet cocoa is dark */ col = mix(col, dc * 0.31830989 * (sun + amb), dustMask * 0.93); }
  // --- reflections: the mirrored scene close by, the cup's own wall, then the room
  vec3 R = reflect(-V, N); if (R.y < 0.0) R.y = -0.3 * R.y; float rl = log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.12)); float cone = uLensR / max(0.05, length(cameraPosition - vWP)); vec3 refl = uSteps > 14.0 ? roomLens(R, rl, cone) : room(R, max(rl, log2(max(1.0, cone * float(textureSize(uRoom, 0).x) * 0.22))));
  vec2 su = vClip.xy / vClip.w * 0.5 + 0.5; vec2 mu = vec2(1.0 - su.x, su.y) + vec2(dot(slope, normalize(vec2(V.z, -V.x) + 1e-6)), -dot(slope, normalize(-V.xz + 1e-6))) * vec2(0.45, 0.60) * uNormals; float ml = log2(max(1.0, max(length(dFdx(mu)), length(dFdy(mu))) * float(textureSize(uMirror, 0).x))) + 0.7; vec4 mir = textureLod(uMirror, mu, ml);
  { // analytic wall for when the mirror pass is off
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(CUP.RIM_R * CUP.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wp = vec3(xz + d * t, y).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wc = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * 0.35 + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); float inWall = (1.0 - smoothstep(${(RIM_Y - 0.0012).toFixed(4)}, ${(RIM_Y + 0.0008).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); vec3 alt = mix(refl, wc, inWall); float steep = smoothstep(0.35, 0.9, length(slope)); refl = mix(alt, mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a), uMirrorOn * (1.0 - steep));
  }
  // the sun's own mirror image, spread over the size of the sun and over the slopes that one pixel covers
  vec3 H = normalize(V + SUN_DIR), nx = dFdx(N), ny = dFdy(N); float a2 = 0.0000025 + min(0.25 * (dot(nx, nx) + dot(ny, ny)), 0.02), nh = max(0.05, dot(N, H)); vec3 nhx = cross(N, H); float t2 = dot(nhx, nhx) / (nh * nh), D = exp(-min(t2 / a2, 60.0)) / (3.14159265 * a2 * nh * nh * nh * nh); /* a bell curve, not the usual long-tailed one: still liquid is a true mirror and has no haze around the sun */ vec3 glint = SUN_E * sunV * D * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * smoothstep(0.0, 0.04, cosI);
  float gloss = 1.0 - 0.97 * sqrt(dustMask), veil = skin.y > 0.01 ? skin.y * mistVeil(xz) * uProc * (1.0 - dustMask) : 0.0;
  col = col * (1.0 - F * gloss) + (refl * F * (1.0 - 0.25 * veil) + min(glint, vec3(90.0))) * gloss; float ahead = max(0.0, dot(-V, SUN_DIR)); col += veil * 0.31830989 * (amb * 0.009 + SUN_E * sunV * (0.003 + 0.030 * ahead * ahead)) / max(0.30, NV);
  gl_FragColor = vec4(col, 1.0);
}`;

/** Photons that bounce off the sunlit inside wall and land on the drink: the bright curve every coffee drinker has seen. */
export function wallCaustic(size = 176, glaze = 0.20) {
  const a = new Float32Array(size * size), n = 420, m = 120, S = SUN_DIR; const y0 = CUP.DEPTH, y1 = CUP.INNER_H;
  for (let i = 0; i < n * 4; i++) for (let j = 0; j < m; j++) {
    const th = 2 * Math.PI * (i + Math.random()) / (n * 4), y = y0 + (y1 - y0) * (j + Math.random()) / m, r = innerRadius(y), nx = -Math.cos(th), nz = -Math.sin(th), sl = (innerRadius(y + 1e-4) - innerRadius(y - 1e-4)) / 2e-4; let ny = sl; const L = Math.hypot(1, ny), N = [nx / L, ny / L, nz / L];
    const c = N[0] * S.x + N[1] * S.y + N[2] * S.z; if (c <= 0) continue; const px = -nx * r, pz = -nz * r;
    const b = px * S.x + pz * S.z, q = S.x * S.x + S.z * S.z, t = (-b + Math.sqrt(Math.max(0, b * b - q * (r * r - CUP.RIM_R * CUP.RIM_R)))) / q; if (y + S.y * t < y1) continue; // the far rim is in the way
    const F = 0.04 + 0.96 * (1 - c) ** 5, w = c * r * (F + glaze * 0.12); const d = [2 * c * N[0] - S.x, 2 * c * N[1] - S.y, 2 * c * N[2] - S.z]; for (let k = 0; k < 3; k++) d[k] += (Math.random() + Math.random() - 1) * 0.035; if (d[1] >= -0.02) continue;
    const u = (y - y0) / -d[1], x = px + d[0] * u, z = pz + d[2] * u; if (Math.hypot(x, z) > CUP.R) continue; const fx = (x / (2 * BOX) + 0.5) * size - 0.5, fz = (z / (2 * BOX) + 0.5) * size - 0.5, ix = Math.floor(fx), iz = Math.floor(fz), ax = fx - ix, az = fz - iz;
    for (const [ox, oz, k] of [[0, 0, (1 - ax) * (1 - az)], [1, 0, ax * (1 - az)], [0, 1, (1 - ax) * az], [1, 1, ax * az]]) { const o = (iz + oz) * size + ix + ox; if (o >= 0 && o < a.length) a[o] += w * k; }
  }
  const area = (2 * Math.PI / (n * 4)) * ((y1 - y0) / m), texel = (2 * BOX / size) ** 2, K = [0.06, 0.24, 0.40, 0.24, 0.06], b = new Float32Array(a.length);
  for (const [src, dst, s] of [[a, b, 1], [b, a, size]]) for (let i = 0; i < a.length; i++) { let v = 0; for (let k = -2; k <= 2; k++) v += K[k + 2] * (src[i + k * s] || 0); dst[i] = v; }
  const h = new Uint16Array(a.length); for (let i = 0; i < a.length; i++) h[i] = THREE.DataUtils.toHalfFloat(Math.min(8, a[i] * area / texel));
  const t = new THREE.DataTexture(h, size, size, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

export function liquidGeometry(rings = 96, seg = 192) {
  const p = [0, 0, 0], ix = []; for (let i = 1; i <= rings; i++) { const r = 1 - Math.pow(1 - i / rings, 1.35); /* finest at the wall, where the edge curls up */ for (let j = 0; j < seg; j++) { const a = 2 * Math.PI * j / seg; p.push(r * Math.cos(a), 0, r * Math.sin(a)); } }
  for (let j = 0; j < seg; j++) ix.push(0, 1 + (j + 1) % seg, 1 + j); for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg; ix.push(a, b, a + seg, b, b + seg, a + seg); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, LIQUID_Y, 0), 0.08); return g;
}
/** Grid for one drop: points along the crater's curve, spun around its middle. */
function dropGeometry(n = 2 * DROP.points - 1, seg = 72) { const p = [], ix = []; for (let i = 0; i < n; i++) for (let j = 0; j <= seg; j++) p.push(i / (n - 1) * (DROP.points - 1), 0, 2 * Math.PI * j / seg); for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; }
/** A texture that lives in the liquid's own WebGL layer, made readable for three.js. */
export const borrowed = () => { const t = new THREE.ExternalTexture(); t.colorSpace = THREE.NoColorSpace; return t; };
export function makeLiquid(shared) {
  const v4 = () => ({ value: new THREE.Vector4() }), ext = () => ({ value: borrowed() }), pair = () => ({ value: [new THREE.Vector4(), new THREE.Vector4()] });
  const u = { ...shared, uDye: ext(), uGlow: ext(), uWander: ext(), uSkin: ext(), uSurf: ext(), uDropT: ext(), uFlowTex: ext(), uSpark: { value: null }, uWall: { value: null }, uLit: { value: null }, uDyeN: v4(), uGlowN: v4(), uHit: pair(), uHit2: pair(), uBaseA: v4(), uBaseS: v4(), uPourA: v4(), uPourS: v4(), uInkA: v4(), uInkS: v4(), uSteps: { value: 20 }, uIor: { value: 1.335 }, uGlassCup: { value: 0 }, uAmb: { value: 0.88 }, uCupLight: { value: null }, uClear: { value: 0 }, uOpen: { value: 0 }, uFloat: { value: 0 }, uRodA: v4(), uRodD: { value: new THREE.Vector3(0, 1, 0) }, uMeanTint: { value: new THREE.Vector3(...(() => { const c = SUN_COLOR ? [1.10, 0.98, 0.83] : [1, 1, 1], l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; return c.map((v) => v / l); })()) },
    uMirrorOn: { value: 1 }, uMirror: { value: null }, uBack: { value: null }, uLensR: { value: 0 }, uMicro: { value: 1 }, uActivity: { value: 0 }, uFlowView: { value: 0 }, uFlowN: { value: 128 }, uFloorColor: { value: new THREE.Vector3(0.80, 0.775, 0.73) } };
  const make = (name, uniforms, defines) => new THREE.ShaderMaterial({ name, uniforms, defines, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide }); const mesh = new THREE.Mesh(liquidGeometry(), make('drink', u, {})); mesh.frustumCulled = false; mesh.name = 'drink'; const g = dropGeometry();
  const drops = [0, 1].map((i) => { const m = new THREE.Mesh(g, make('drink-drop', { ...u, uPatch: { value: i } }, { PATCH: 1 })); m.frustumCulled = false; m.visible = false; m.name = 'drink-drop'; return m; }); return { mesh, drops, u };
}
/** How much sun (x) and sky (y) arrives on each spot of the drink, as brightness. The light inside the liquid starts from this. */
export const LIT_FRAG = /* glsl */`
#define texture2D texture
${CUP_GLSL}${SUN_GLSL}${GI_GLSL}${BANDS_GLSL} uniform sampler2D uWall, uSurf; uniform float uCaustics, uMilk, uPorcelain; ${CUPSKY_GLSL} void main() { vec2 xz = (vUv * 2.0 - 1.0) * ${HALF.toFixed(5)}; float r = length(xz); if (r > R_CUP) { xz *= R_CUP / r; r = R_CUP; } vec4 s = textureLod(uSurf, xz / (2.06 * R_CUP) + 0.5, 0.0); vec3 p = vec3(xz.x, ${LIQUID_Y.toFixed(5)} + s.x * 0.001, xz.y), N = normalize(vec3(-s.y, 1.0, -s.z)); float v = uSun * windowLight(p); if (v > 0.001) v *= softShadow(p, vec3(0.0, 1.0, 0.0), ign(gl_FragCoord.xy) * 6.2832);
  // the wall above the drink: lit by the sun and by the drink itself, and white enough to matter within a finger's width of it
  float wall = 0.0, high = max(0.001, ${RIM_Y.toFixed(5)} - p.y), pool = lum(SUN_E) * uSun * SUN_DIR.y * 0.8; for (int i = 0; i < 16; i++) { float a = 6.2831853 * (float(i) + 0.5) / 16.0; vec2 d = vec2(cos(a), sin(a)); float b = dot(xz, d), t = -b + sqrt(max(0.0, b * b + R_CUP * R_CUP - r * r)); vec3 q = vec3(xz.x + d.x * t, p.y + 0.5 * high, xz.y + d.y * t), n = normalize(vec3(-q.x, 0.0, -q.z)); wall += high * high / (high * high + t * t) * (lum(SUN_E) * uSun * windowLight(q) * max(0.0, dot(n, SUN_DIR)) + 0.45 * uMilk * pool); } wall *= 0.5 * 6.2831853 / 16.0 * 0.68 * 0.31830989 * uPorcelain;
  o0 = vec4(lum(SUN_E) * (v * max(0.0, dot(N, SUN_DIR)) + uSun * textureLod(uWall, xz / (2.0 * BOX) + 0.5, 0.0).x * uCaustics * windowLight(p)) * 0.97, lum(cupSky(xz)) * 0.93 + wall * 0.93, wall, 1.0); }`;

/** Light bent by the moving surface, splatted as photons: x lands on the cup floor, y halfway down (for beams in the volume). */
export class FloorCaustics {
  constructor(renderer, size = 256, grid = 300) {
    this.renderer = renderer; const mk = () => new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, colorSpace: THREE.NoColorSpace }); this.rt = mk();
    const n = grid * grid, a = new Float32Array(n * 3 * 2); let k = 0, count = 0; for (let j = 0; j < grid; j++) for (let i = 0; i < grid; i++) { const x = (i + 0.5) / grid * 2 - 1, z = (j + 0.5) / grid * 2 - 1; if (x * x + z * z > 1) continue; count++; for (let l = 0; l < 2; l++) { a[k++] = x; a[k++] = z; a[k++] = l; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a.slice(0, k), 3)); const per = (CUP.R * CUP.R * Math.PI / count) / ((2 * BOX / size) ** 2);
    this.u = { uSurf: { value: null }, uIor: { value: 1.333 }, uSize: { value: 2.4 }, uGain: { value: per / 4.2 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
      vertexShader: `uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${CUP_GLSL} const vec3 L = vec3(${SUN_DIR.x.toFixed(5)}, ${SUN_DIR.y.toFixed(5)}, ${SUN_DIR.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,
      fragmentShader: 'uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }' });
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.points); this.cam = new THREE.Camera();
  }
  render(surf, ior) { const r = this.renderer; this.u.uSurf.value = surf; this.u.uIor.value = ior; r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, false, false); const a = r.autoClear; r.autoClear = false; r.render(this.scene, this.cam); r.autoClear = a; r.setRenderTarget(null); }
  get tex() { return this.rt.texture; }
}

/** Light on the inside of a white cup under a clear drink. Each spot gathers what comes in through the surface and what the rest of the cup throws at it; last frame's result feeds the next bounce. Unrolled: across is the way around, up runs from the middle of the floor to the edge of the drink. */
export const CUPLIGHT_FRAG = /* glsl */`${CUP_GLSL}${DYE_GLSL}${DYE_AT}${MIX_GLSL} uniform sampler2D uLit, uWas, uThin, uLoad, uGlow; uniform vec4 uGlowN; uniform vec3 uSunIn; uniform float uIor, uWhite; const float HALF_ = ${HALF.toFixed(5)};
float slope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 norm(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, slope(q.y))).xzy); }
vec3 trace(vec3 p, vec3 d) { float lo = 0.0, hi = 0.14; for (int i = 0; i < 12; i++) { float m = 0.5 * (lo + hi); vec3 q = p + d * m; if (q.y > 0.0 && q.y < H_CUP && length(q.xz) < cupInnerRadius(q.y)) lo = m; else hi = m; } return p + d * lo; }
/** Light L that sets out from b, as it arrives at a: what the drink takes away is missing, and what cream along the way scatters in is added. */
vec4 fogged(vec3 a, vec3 b, vec4 L) { float l = length(a - b) * 1000.0; vec3 m = 0.5 * (a + b); vec2 c = layered(uThin, uGlowN, m.xz, max(0.0, H_CUP - m.y)).xy; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * l); m = mix(a, b, clamp(0.7 / max(X.y * l, 1e-3), 0.04, 0.5)); return L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, m.xz, max(0.0, H_CUP - m.y)) * 0.0795775; }
/** The same for light L that comes in through the surface at p, where cream may float on top. */
vec4 fromTop(vec3 q, vec3 p, vec4 L) { float up = max(0.12, (p.y - q.y) / max(1e-5, length(p - q))); vec2 c = textureLod(uLoad, p.xz / HALF_ * 0.5 + 0.5, 0.0).xy / up; vec4 S = uPourS * c.x + uInkS * c.y, X = max(uPourA * c.x + uInkA * c.y + S, 1e-6), e = exp(-X); return fogged(q, p, L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, p.xz, 0.002) * 0.0795775); }
vec4 glows(vec3 q) { vec3 n = norm(q); vec2 e = q.xz + uSunIn.xz * (H_CUP - q.y) / uSunIn.y; vec3 up = vec3(e.x, H_CUP, e.y); float sun = length(e) < R_CUP ? textureLod(uLit, e / HALF_ * 0.5 + 0.5, 0.0).x / uSunIn.y * max(0.0, dot(n, uSunIn)) : 0.0; vec2 c = textureLod(uLoad, e / HALF_ * 0.5 + 0.5, 0.0).xy / uSunIn.y, d = layered(uThin, uGlowN, 0.5 * (q.xz + e), max(0.0, 0.5 * (H_CUP - q.y))).xy; vec4 X = (absorbs(d) + scatters(d)) * length(up - q) * 1000.0 + (uPourA + uPourS) * c.x + (uInkA + uInkS) * c.y;
  return uWhite * 0.31830989 * (sun * exp(-X) + textureLod(uWas, vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)), 0.0)); }
void main() { float th = (vUv.x - 0.5) * 6.2831853, t = vUv.y * (R_CUP + H_CUP), lo = 0.0, hi = H_CUP; vec3 q; float r0 = cupInnerRadius(0.0); if (t < r0) q = vec3(cos(th) * t, 0.00012, sin(th) * t); else { for (int i = 0; i < 14; i++) { float m = 0.5 * (lo + hi); if (cupInnerRadius(m) + m < t) lo = m; else hi = m; } float r = cupInnerRadius(lo); q = vec3(cos(th) * r, lo, sin(th) * r); }
  vec3 n = norm(q), a = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0))), b = cross(n, a); q += n * 0.0004; vec4 sum = vec4(0.0); const float K = 56.0;
  for (float i = 0.0; i < K; i++) { float u = (i + 0.5) / K, f = i * 2.39996323, s = sqrt(u); vec3 d = a * (cos(f) * s) + b * (sin(f) * s) + n * sqrt(1.0 - u), p = trace(q, d); vec4 L;
    if (p.y > H_CUP - 0.0004 && d.y > 0.0) { if (uIor * uIor * (1.0 - d.y * d.y) < 1.0) L = fromTop(q, p, vec4(textureLod(uLit, p.xz / HALF_ * 0.5 + 0.5, 0.0).y * 0.31830989 * uIor * uIor)); else { vec3 p2 = trace(vec3(p.x, H_CUP - 0.0006, p.z), vec3(d.x, -d.y, d.z)); L = fogged(q, p, fogged(p, p2, glows(p2))); } }
    else L = fogged(q, p, glows(p)); sum += L; }
  o0 = sum / K * 3.14159265; }`;

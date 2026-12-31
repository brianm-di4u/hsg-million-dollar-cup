// The drink itself. The surface mesh rides the simulated wave map; color comes from marching the refracted view ray
// through the simulated volume, with Kubelka-Munk theory for how cream lightens coffee.
import * as THREE from 'three';
import { SUN_GLSL, SUN_DIR, SUN_COLOR } from './light.js';
import { GI_GLSL, NOISE_GLSL } from './lit.js';
import { ROOM_GLSL } from './room.js';
import { VOLUME_GLSL } from '../physics/volume3d.js';
import { CUP, LIQUID_Y, RIM_Y, BOX, innerRadius } from '../physics/cup.js';

/** Absorption per metre (red, green, blue), scattering per metre, index of refraction, and the added liquid's look. */
export const OPTICS = {
  coffee: { absorb: [200, 335, 590], scatter: 9.6, ior: 1.34, gloss: 1 },
  water: { absorb: [0.4, 0.12, 0.08], scatter: 0, ior: 1.333, gloss: 1 },
  honey: { absorb: [2.6, 11.5, 66], scatter: 2.2, ior: 1.49, gloss: 1 },
  cream: { absorb: [1.2, 4.5, 14], scatter: 1900, ior: 1.35, gloss: 1 }
};
/** What a pour adds: cream in most drinks, espresso in a cup of cream. */
export const POURS = { cream: { absorb: [2.2, 7, 20], scatter: 2400 }, espresso: { absorb: [330, 760, 1500], scatter: 30 } };

export const DRINK_GLSL = /* glsl */`
uniform sampler2D uDye, uFilm, uSurf, uSpark; uniform vec3 uDN; uniform vec2 uDT; uniform vec4 uAbsorb, uPourA; uniform vec4 uTeaA; uniform float uSteps, uFineMix, uIor, uGlassCup, uAmb;
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
// Kubelka-Munk: reflectance of a deep mixture from its absorption and scattering
vec3 deepColor(vec3 K, float S) { vec3 a = K / max(S, 1e-3); return 1.0 + a - sqrt(a * a + 2.0 * a); }
struct March { vec3 color; vec3 left; float depth; };
float wallSlope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 wallNormal(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : q.y > H_CUP - 0.0004 ? vec3(0.0, -1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, wallSlope(q.y))).xzy); }
/** p in cup metres (floor centre at 0), d unit. sunTop and amb are the light entering the surface. */
March marchDrink(vec3 p, vec3 d, float len, vec3 sunTop, vec3 amb, float jitter) {
  March m; m.color = vec3(0.0); m.left = vec3(1.0); float n = uSteps, t0 = 0.0; jitter = mix(0.5, jitter, smoothstep(6.0, 20.0, n)); /* long steps would show the offsets as a weave */ vec3 sunIn = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor);
  for (float i = 0.0; i < n; i++) {
    float q = (i + 1.0) / n, t1 = len * (0.08 * q + 0.92 * q * q * q), dt = t1 - t0; vec3 s = p + d * (t0 + dt * jitter); t0 = t1; float down = max(0.0, H_CUP - s.y);
    vec4 v = vol(uDye, unit(s), uDN, uDT); float fine = textureLod(uFilm, filmUv(s.xz), 0.0).x; float c = mix(fine, v.x, smoothstep(0.0002, 0.0030, down) * uFineMix + (1.0 - uFineMix) * smoothstep(0.004, 0.02, down));
    vec3 K = mix(uAbsorb.rgb, uPourA.rgb, c) + uTeaA.rgb * v.w; float S = mix(uAbsorb.w, uPourA.w, c); vec3 ext = K + S; vec3 step_ = exp(-ext * dt);
    // light reaching this depth: the clear liquid above filters it; cream above shades it
    float above = vol(uDye, unit(vec3(s.x, min(H_CUP, s.y + 0.45 * down + 0.0015), s.z)), uDN, uDT).x; vec3 Ka = mix(uAbsorb.rgb, uPourA.rgb, above) + uTeaA.rgb * v.w; float Sa = mix(uAbsorb.w, uPourA.w, above) * 0.10;
    float beam = textureLod(uSpark, filmUv(s.xz + sunIn.xz * down / max(0.3, sunIn.y)), clamp(4.0 - down * 90.0, 0.0, 4.0)).y;
    vec3 E = sunTop * mix(1.0, beam, clamp(down * 80.0, 0.0, 1.0)) * exp(-(Ka + Sa) * down * 0.75 / max(0.3, sunIn.y)) + amb * exp(-(Ka + Sa) * down * 1.0);
    m.color += m.left * (1.0 - step_) * deepColor(K, S) * E * 0.31830989; m.left *= step_; if (max(m.left.r, m.left.g) < 0.004) break;
  }
  return m;
}
`;

/** What a ray sees once it has left the glass: the saucer, the table or the room. Uses the picture drawn so far. */
export const BEYOND_GLSL = /* glsl */`
uniform mat4 uVP; const float FLOOR_CUP = ${CUP.FLOOR_Y.toFixed(4)};
vec3 drawn(vec3 h, vec3 far, vec3 o, float lod) {
  vec4 c = uVP * vec4(h, 1.0); vec2 s = c.xy / c.w * 0.5 + 0.5, e = min(s, 1.0 - s); float in_ = c.w > 0.0 ? smoothstep(0.0, 0.04, min(e.x, e.y)) : 0.0;
  vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(h)); return mix(mix(wood, textureLod(uBack, s, lod).rgb, in_), far, smoothstep(-0.10, -0.03, o.y));
}
vec3 beyond(vec3 w, vec3 o, float lod) {
  vec3 far = room(o, lod + 1.0), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y, g = w + o * w.y / -o.y; float off = smoothstep(0.0780, 0.0800, length(h.xz)); vec3 a = off < 1.0 ? drawn(h, far, o, lod) : vec3(0.0), b = off > 0.0 ? drawn(g, far, o, lod) : vec3(0.0); c = mix(a, b, off); } // the saucer, then the table past its edge
  return c;
}
/** A ray inside the drink reaches its side at q (cup metres): part of the light passes through bent, the rest is mirrored back in. */
vec3 outside(vec3 q, vec3 t, float lod) {
  vec3 n = wallNormal(q), w = vec3(q.x, q.y + FLOOR_CUP, q.z), o = refract(t, n, uIor), m = reflect(t, n), c = vec3(0.0); float F = 1.0;
  if (dot(o, o) > 0.1) { float ci = abs(dot(t, n)), ct = abs(dot(o, n)) + 1e-4, rs = (uIor * ci - ct) / (uIor * ci + ct), rp = (uIor * ct - ci) / (uIor * ct + ci); F = clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0); c = beyond(w, o, lod) * (1.0 - F); }
  if (F > 0.02) c += beyond(w, m, lod) * F;
  return c;
}`;

const VERT = /* glsl */`
uniform sampler2D uSurf; varying vec3 vWP; varying vec4 vClip; varying float vEdge;
${VOLUME_GLSL}
void main() {
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP;
  float h = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; float wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${CUP.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${LIQUID_Y.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vClip = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position = vClip;
}`;
const FRAG = /* glsl */`
varying vec3 vWP; varying vec4 vClip; varying float vEdge;
uniform float uTime, uMirrorOn, uMicro, uRim, uProc, uCaustics, uNormals, uFoamy, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform vec3 uFloorColor; uniform vec2 uTexel;
${VOLUME_GLSL}
${SUN_GLSL}
${GI_GLSL}
${NOISE_GLSL}
${ROOM_GLSL}
${DRINK_GLSL}
${BEYOND_GLSL}
// very fine wind and convection ripples riding on the simulated waves: a sum of Gerstner (trochoidal) waves
vec2 gerstnerSlope(vec2 p) {
  vec2 g = vec2(0.0); float a = 0.10 + 4.5 * uActivity;
  for (int i = 0; i < 6; i++) { float f = float(i), th = f * 2.4 + 0.7, k = 6.2832 / (0.0052 + 0.0041 * f), w = sqrt(9.81 * k + 5.3e-5 * k * k * k); vec2 d = vec2(cos(th), sin(th)); float amp = 0.0000016 * a * (1.0 + 0.4 * f), ph = k * dot(d, p) - w * uTime * 0.35; float s = sin(ph), Q = 0.55; g -= d * k * amp * s / max(0.35, 1.0 - Q * k * amp * cos(ph) * 40.0); }
  return g * uMicro;
}
float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }
void main() {
  vec2 xz = vWP.xz; vec4 s = surf(xz); vec4 film = textureLod(uFilm, filmUv(xz), 0.0); vec3 V = normalize(cameraPosition - vWP);
  vec2 slope = s.yz / sqrt(1.0 + 0.9 * dot(s.yz, s.yz)) + gerstnerSlope(xz) * (1.0 - film.x * 0.6);
  // foam and dry cocoa roughen the surface
  float foam = film.y, dust = film.z; float dome = foam > 0.0005 ? mix(cells(vec3(xz * 1500.0, 3.0)).x, cells(vec3(xz * 3600.0, 9.0)).x, 0.4) : 0.5; float foamMask = smoothstep(0.10, 0.65, foam + (fbm(vec3(xz * 260.0, 1.0)) - 0.5) * 0.5 * step(0.01, foam));
  float grain = 0.5, dustMask = 0.0; if (dust > 0.004) { // cocoa: grains that clump, blended to their average where they are smaller than a pixel
    float d = dust * (0.55 + 0.9 * fbm(vec3(xz * 420.0, 4.0))) * 2.1, px = max(length(dFdx(xz)), length(dFdy(xz))); for (int i = 0; i < 2; i++) { float f = i == 0 ? 3000.0 : 6100.0; vec2 c = cells(vec3(xz * f, 2.0 + float(i) * 7.0)); float have = step(c.y, d), m = have * (1.0 - smoothstep(0.34, 0.50, c.x * (0.8 + 0.5 * c.y))); m = mix(m, clamp(d, 0.0, 1.0) * 0.66, smoothstep(0.5, 1.6, px * f)); dustMask = max(dustMask, m); grain = mix(grain, c.y / max(d, 0.05), 0.5); } dustMask = max(dustMask, smoothstep(0.75, 1.25, d)); }
  vec3 N = normalize(vec3(-slope.x * uNormals, 1.0, -slope.y * uNormals)); vec3 Nf = N;
  if (uProc > 0.5 && foamMask > 0.0) { vec2 g = vec2(dFdx(dome), dFdy(dome)); vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, N), b = cross(N, dx); float det = dot(dx, a); Nf = normalize(abs(det) * N + 0.00022 * sign(det) * (g.x * a + g.y * b) * foamMask); }
  float phi = ign(gl_FragCoord.xy) * 6.2832; float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP, vec3(0.0, 1.0, 0.0), phi);
  float r = length(xz) / R_CUP; vec3 amb = skyIrradiance(normalize(vec3(-xz.x * 4.0, 1.0, -xz.y * 4.0))) * uAmb * (1.0 - 0.42 * smoothstep(0.45, 1.0, r));
  float cosI = max(0.0, dot(N, SUN_DIR)); vec3 sun = SUN_E * sunV * cosI; vec4 spark = textureLod(uWall, filmUv(xz), 0.0); vec3 wallGlow = SUN_E * uSun * spark.x * uCaustics * windowLight(vWP);
  vec3 sunIn = (sun + wallGlow) * 0.97; float NV = max(0.02, dot(N, V)), F = fresnel(NV, uIor);
  // --- body colour
  vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(xz.x, H_CUP - 0.00002, xz.y); float len = 0.0; { float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; } len = lo; }
  March m = marchDrink(p, T, len, sunIn, amb, fract(phi)); vec3 body = m.color;
  if (max(m.left.r, m.left.g) > 0.005) { // clear drinks show the bottom of the cup, with the light the waves focus on it
    vec3 q = p + T * len; float down = H_CUP - q.y; vec3 si = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor); vec2 e = q.xz + si.xz * down / si.y; vec3 path = exp(-uAbsorb.rgb * down * 1.25);
    float net = mix(1.0, textureLod(uSpark, filmUv(q.xz), 0.0).x, uCaustics); vec3 wl = vec3(e.x, ${LIQUID_Y.toFixed(5)}, e.y); float sv = uSun * windowLight(wl) * (length(e) < R_CUP ? 1.0 : 0.0) * softShadow(wl, vec3(0.0, 1.0, 0.0), phi);
    vec3 fn = normalize(vec3(-q.xz / max(1e-4, length(q.xz)) * smoothstep(0.45, 1.0, length(q.xz) / R_CUP), 0.75).xzy); vec3 floorLit = uFloorColor * 0.31830989 * (SUN_E * sv * net * max(0.0, dot(fn, si)) + amb * 0.75) * path;
    if (uGlassCup > 0.5) floorLit = outside(q, T, 0.8) * 0.92;
    body += m.left * floorLit;
  }
  vec3 col = body;
  if (uFlowView > 0.0) { // vorticity of the surface flow: amber turns one way, blue the other
    vec2 u = filmUv(xz); float e = 1.5 / uFlowN; vec2 a = textureLod(uFlowTex, u + vec2(e, 0.0), 0.0).xy, b = textureLod(uFlowTex, u - vec2(e, 0.0), 0.0).xy, c = textureLod(uFlowTex, u + vec2(0.0, e), 0.0).xy, d = textureLod(uFlowTex, u - vec2(0.0, e), 0.0).xy; float w = ((a.y - b.y) - (c.x - d.x)) / (4.0 * BOX * e), k = 1.0 - exp(-abs(w) / 9.0);
    vec3 tint = w > 0.0 ? mix(vec3(0.95, 0.50, 0.10), vec3(1.0, 0.86, 0.45), k * k) : mix(vec3(0.05, 0.32, 0.85), vec3(0.45, 0.85, 1.0), k * k); col = mix(col, tint * (0.25 + 1.6 * k), uFlowView * k * 0.92); }
  // --- what floats
  if (foamMask > 0.0) { vec3 fcol = mix(mix(vec3(0.46, 0.27, 0.13), vec3(0.93, 0.86, 0.74), clamp(film.x * 1.6, 0.0, 1.0)), vec3(0.95, 0.92, 0.86), uFoamy); float holes = smoothstep(0.05, 0.55, dome); col = mix(col, fcol * 0.31830989 * (SUN_E * sunV * max(0.0, dot(Nf, SUN_DIR) * 0.75 + 0.25) + amb) * mix(0.72, 1.0, holes), foamMask * 0.88); }
  if (dustMask > 0.0) { vec3 dc = mix(vec3(0.046, 0.022, 0.011), vec3(0.074, 0.037, 0.020), grain); col = mix(col, dc * 0.31830989 * (sun + amb), dustMask * 0.93); }
  // --- reflections: the mirrored scene close by, the cup's own wall, then the room
  vec3 Rn = normalize(mix(N, Nf, foamMask * 0.7)), R = reflect(-V, Rn); R.y = abs(R.y); float rough = foamMask * 0.55; float rl = log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.12)); vec3 refl = room(R, max(rough * 6.0, rl));
  vec2 su = vClip.xy / vClip.w * 0.5 + 0.5; vec2 mu = vec2(1.0 - su.x, su.y) + vec2(-dot(slope, normalize(vec2(V.z, -V.x) + 1e-6)), -dot(slope, normalize(-V.xz + 1e-6))) * vec2(0.45, 0.60) * uNormals; float ml = log2(max(1.0, max(length(dFdx(mu)), length(dFdy(mu))) * float(textureSize(uMirror, 0).x))) + 0.7; vec4 mir = textureLod(uMirror, mu, max(rough * 4.0, ml));
  { // analytic wall for when the mirror pass is off
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(CUP.RIM_R * CUP.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wc = uFloorColor * 0.31830989 * (amb * 1.15 + SUN_E * uSun * 0.10); float inWall = (1.0 - smoothstep(${(RIM_Y - 0.0012).toFixed(4)}, ${(RIM_Y + 0.0008).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); vec3 alt = mix(refl, wc, inWall); refl = mix(alt, mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a), uMirrorOn);
  }
  vec3 H = normalize(V + SUN_DIR); float al = mix(0.012, 0.35, rough); al *= al; float nh = max(0.0, dot(N, H)), D = al * al / (3.14159265 * pow(nh * nh * (al * al - 1.0) + 1.0, 2.0)); vec3 glint = SUN_E * sunV * min(D, 9000.0) * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * cosI;
  float gloss = 1.0 - max(foamMask * 0.85, 0.97 * sqrt(dustMask)); col = col * (1.0 - F) + (refl * F) * gloss + min(glint, vec3(60.0)) * gloss;
  // wet edge where the liquid climbs the wall
  col += room(reflect(-V, normalize(vec3(-xz.x, 0.02, -xz.y))), 3.0) * 0.10 * uRim * exp(-vEdge / 0.0009) * (1.0 - foamMask);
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

export function liquidGeometry(rings = 90, seg = 180) {
  const p = [0, 0, 0], ix = []; for (let i = 1; i <= rings; i++) { const r = Math.pow(i / rings, 0.85); for (let j = 0; j < seg; j++) { const a = 2 * Math.PI * j / seg; p.push(r * Math.cos(a), 0, r * Math.sin(a)); } }
  for (let j = 0; j < seg; j++) ix.push(0, 1 + (j + 1) % seg, 1 + j); for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg; ix.push(a, b, a + seg, b, b + seg, a + seg); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, LIQUID_Y, 0), 0.08); return g;
}
export function makeLiquid(shared) {
  const u = { ...shared, uDye: { value: null }, uFilm: { value: null }, uSurf: { value: null }, uSpark: { value: null }, uWall: { value: null }, uDN: { value: new THREE.Vector3() }, uDT: { value: new THREE.Vector2() }, uAbsorb: { value: new THREE.Vector4() }, uPourA: { value: new THREE.Vector4() }, uTeaA: { value: new THREE.Vector4(20, 150, 620, 0) }, uSteps: { value: 20 }, uFineMix: { value: 1 }, uIor: { value: 1.34 }, uGlassCup: { value: 0 }, uAmb: { value: 0.88 },
    uMirrorOn: { value: 1 }, uMirror: { value: null }, uBack: { value: null }, uMicro: { value: 1 }, uFoamy: { value: 0 }, uActivity: { value: 0 }, uFlowView: { value: 0 }, uFlowN: { value: 256 }, uFlowTex: { value: null }, uFloorColor: { value: new THREE.Vector3(0.80, 0.775, 0.73) } };
  const m = new THREE.ShaderMaterial({ name: 'drink', uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide }); const mesh = new THREE.Mesh(liquidGeometry(), m); mesh.frustumCulled = false; mesh.name = 'drink'; return { mesh, u };
}

/** Light bent by the moving surface, splatted as photons: x lands on the cup floor, y halfway down (for beams in the volume). */
export class FloorCaustics {
  constructor(renderer, size = 256, grid = 300) {
    this.renderer = renderer; const mk = () => new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, colorSpace: THREE.NoColorSpace }); this.rt = mk();
    const n = grid * grid, a = new Float32Array(n * 3 * 2); let k = 0, count = 0; for (let j = 0; j < grid; j++) for (let i = 0; i < grid; i++) { const x = (i + 0.5) / grid * 2 - 1, z = (j + 0.5) / grid * 2 - 1; if (x * x + z * z > 1) continue; count++; for (let l = 0; l < 2; l++) { a[k++] = x; a[k++] = z; a[k++] = l; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a.slice(0, k), 3)); const per = (CUP.R * CUP.R * Math.PI / count) / ((2 * BOX / size) ** 2);
    this.u = { uSurf: { value: null }, uIor: { value: 1.333 }, uSize: { value: 2.4 }, uGain: { value: per / 4.2 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
      vertexShader: `uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${VOLUME_GLSL} const vec3 L = vec3(${SUN_DIR.x.toFixed(5)}, ${SUN_DIR.y.toFixed(5)}, ${SUN_DIR.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,
      fragmentShader: 'uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }' });
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.points); this.cam = new THREE.Camera();
  }
  render(surf, ior) { const r = this.renderer; this.u.uSurf.value = surf; this.u.uIor.value = ior; r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, false, false); const a = r.autoClear; r.autoClear = false; r.render(this.scene, this.cam); r.autoClear = a; r.setRenderTarget(null); }
  get tex() { return this.rt.texture; }
}

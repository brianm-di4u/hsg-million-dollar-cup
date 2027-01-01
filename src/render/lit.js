// Gives three's physical material this scene's light: baked indirect light, the sun through the window with its soft
// shadow, light bounced off the drink, and hooks for each material's own detail.
import * as THREE from 'three';
import { SUN_GLSL, SUN_DIR, SUN_COLOR, VIEWS } from './light.js';
import { SH_GLSL } from './room.js';
import { LIQUID_Y, CUP } from '../physics/cup.js';

export const NOISE_GLSL = /* glsl */`
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// h31 at four corners of a cell at once: the same numbers, a quarter of the code, which the Windows compiler would otherwise copy 128 times
vec4 h4(vec4 x, vec4 y, float z) { vec4 k = x * (z + 31.32) + y * (y + 31.32) + z * (x + 31.32); return fract((x + y + 2.0 * k) * (z + k)); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p), a = fract(i * 0.1031), b = fract((i + 1.0) * 0.1031); f = f * f * (3.0 - 2.0 * f); vec4 x = vec2(a.x, b.x).xyxy, y = vec2(a.y, b.y).xxyy, h = mix(h4(x, y, a.z), h4(x, y, b.z), f.z); h.xy = mix(h.xz, h.yw, f.x); return mix(h.x, h.y, f.y); }
float fbm(vec3 p) { float a = 0.5, s = 0.0; int n = p.x < 1e8 ? 4 : 1; /* always 4, but the Windows compiler cannot know that and leaves the loop a loop */ for (int i = 0; i < n; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 wavy(vec3 n, vec3 p, float f, float h) { p *= f; float c = vnoise(p); vec3 g = (vec3(vnoise(p + vec3(0.12, 0, 0)), vnoise(p + vec3(0, 0.12, 0)), vnoise(p + vec3(0, 0, 0.12))) - c) * (h * f / 0.12); return normalize(n - g + n * dot(g, n)); }
// distance to the nearest of a set of scattered points: speckles, bubbles, pores
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 o = vec3(x, y, z), c = i + o; vec3 r = o + vec3(h31(c), h31(c + 17.0), h31(c + 43.0)) - f; float q = dot(r, r); if (q < d) { d = q; id = h31(c + 91.0); } } return vec2(sqrt(d), id); }
`;
const X = VIEWS.lightmap.x, Z = VIEWS.lightmap.z, fl = (v) => { const s = String(v); return /[.e]/.test(s) ? s : s + '.0'; };
export const GI_GLSL = SH_GLSL + /* glsl */`
#ifndef SELF_JUG
#define SELF_JUG 0
#endif
uniform sampler2D uLmTable, uLmJug; uniform vec4 uLmRange; uniform float uGI, uJugDown; uniform vec4 uBounce;
vec3 tableLight(vec3 p) { // light arriving on the table at p, baked; the parked jug's shade fades as it is lifted
  vec2 q = vec2((p.x - (${fl(X[0])})) / ${fl(X[1] - X[0])}, (p.z - (${fl(Z[0])})) / ${fl(Z[1] - Z[0])}); q = clamp(q, 0.004, 0.996);
  vec3 a = texture2D(uLmTable, q).rgb, b = texture2D(uLmJug, q).rgb; return 3.14159265 * mix(a * a * uLmRange.x, b * b * uLmRange.y, SELF_JUG > 0 ? 0.0 : uJugDown);
}
vec3 bounceFromCup(vec3 p, vec3 n) { // color thrown back by the lit surface of the drink. The cup's own wall works it out for itself
  if (length(p.xz) < ${(CUP.RIM_R + 0.0002).toFixed(4)}) return vec3(0.0);
  vec3 d = vec3(0.0, ${LIQUID_Y.toFixed(4)}, 0.0) - p; float l = length(d); float k = max(0.0, dot(n, d / l)) * max(0.0, p.y - ${(LIQUID_Y - 0.002).toFixed(4)}) / l; return uBounce.rgb * k * ${(CUP.R * CUP.R).toFixed(6)} / (l * l + ${(CUP.R * CUP.R).toFixed(6)}) * 3.14159265;
}`;

/** A light breeze. k is the vertex's own weight: about 1 on the herb, 2 and up on the loose edge of the napkin. */
export const SWAY_GLSL = /* glsl */`
vec3 sway(vec3 w, float k, float t) {
  if (k <= 0.0) return vec3(0.0);
  if (k > 1.5) return vec3(0.0, (k - 2.0) * 0.0011 * (0.5 + 0.5 * sin(t * 0.9 + w.x * 34.0 + w.z * 21.0)), 0.0);
  float h = max(0.0, w.y - 0.078), g = 0.55 + 0.45 * sin(t * 0.37) * sin(t * 0.23 + 1.0); vec2 a = vec2(sin(t * 1.3 + w.x * 9.0), cos(t * 1.07 + w.z * 11.0)) * 0.21 * h * h + vec2(0.12 * h * h, 0.05 * h * h);
  return g * k * vec3(a.x, 0.0, a.y) + k * g * smoothstep(0.0, 0.03, h) * 0.0009 * vec3(sin(t * 5.1 + w.z * 90.0), sin(t * 6.3 + w.x * 80.0), cos(t * 4.7 + w.y * 95.0));
}`;
export function makeShared(room, shadow, tex) {
  return { ...shadow.uniforms, uSH: { value: room.sh }, uCupSky: { value: new THREE.Vector3(1, 1, 1) }, uRoom: { value: room.texture }, uLmTable: { value: tex.lmTable }, uLmJug: { value: tex.lmJug }, uLmObj: { value: tex.lmObjects }, uLmRange: { value: new THREE.Vector4(tex.range.lm_table, tex.range.lm_table_jug, tex.range.lm_objects, 0) },
    uGI: { value: 1 }, uDish: { value: new THREE.Vector4(0.80, 0.775, 0.73, 0) }, uJugDown: { value: 1 }, uSpread: { value: 0.0006 } /* how wide a pixel is, a metre away */, uBounce: { value: new THREE.Vector4(0, 0, 0, 0) }, uCard: { value: 1 }, uAbove: { value: null }, uAboveAt: { value: new THREE.Vector4(0, 0, 1, 1) }, uLain: { value: new THREE.Vector4(0, 0, 0, 0) }, uLainUp: { value: new THREE.Vector3(0, 1, 0) }, uTime: { value: 0 }, uTick: { value: 0 }, uWind: { value: 1 }, uRim: { value: 1 }, uSSS: { value: 1 }, uNormals: { value: 1 }, uDecals: { value: 1 }, uCaustics: { value: 1 }, uProc: { value: 1 }, uTexel: { value: new THREE.Vector2(1, 1) }, uVP: { value: new THREE.Matrix4() }, uCandle: { value: new THREE.Vector4(0, 0, 0, 0) } };
}
const LIGHTS = THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunV * sunTint;');
if (!LIGHTS.includes('sunV')) throw new Error('three.js light chunk changed');

/**
 * lm: 'objects' (own light map), 'table' or 'none' (sky light shaded by the table's light map).
 * detail(GLSL): runs once colour, roughness and normal are set. after(GLSL): runs after lighting, may add to reflectedLight.
 */
export function lit(material, shared, { lm = 'none', vertex = '', vertexPars = '', pars = '', detail = '', after = '', specular = '', light = '', world = '', uniforms = {}, spec = 1, self = 0, lift = '', key } = {}) {
  material.envMapIntensity = 1; material.customProgramCacheKey = () => key || material.name;
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uWind;\n${SWAY_GLSL}\nattribute float aBend;\n${lm === 'objects' ? 'attribute vec2 uv1;' : ''}\n${vertexPars}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n vLP = position; vUv0 = uv; ${lm === 'objects' ? 'vLm = uv1;' : 'vLm = vec2(0.0);'}\n${vertex}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0); vec3 n = objectNormal;
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
        #endif
        vWP = (modelMatrix * w).xyz; vWN = normalize(mat3(modelMatrix) * n); vec3 dW = sway(vWP, aBend, uTime) * uWind; ${world} vWP += dW; mvPosition.xyz += mat3(viewMatrix) * dW; gl_Position = projectionMatrix * mvPosition; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uRim, uSSS, uNormals, uDecals, uCaustics, uProc; uniform sampler2D uLmObj; uniform vec2 uTexel; uniform vec4 uCandle;\n#define SELF_JUG ${self}\n${SUN_GLSL}\n${GI_GLSL}\n${NOISE_GLSL}\n
        vec3 bump(vec3 n, float h, float k) { vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, n), b = cross(n, dx); float d = dot(dx, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * uNormals * g); }\n${pars}`)
      .replace('#include <lights_physical_fragment>', `vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float occl = 1.0;\n${detail}\nnormal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normalize((viewMatrix * vec4(mix(normalize(vWN) * faceDirection, wN, 0.25), 0.0)).xyz);
        #endif
        #include <lights_physical_fragment>
        float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP${lift}, normalize(vWN) * faceDirection, ign(gl_FragCoord.xy) * 6.2832); vec3 sunTint = vec3(1.0);\n${light}`)
      .replace('#include <lights_fragment_begin>', LIGHTS)
      .replace('#include <lights_fragment_maps>', `
        vec3 open = skyIrradiance(wN); vec3 tl = tableLight(vWP); vec3 up = skyIrradiance(vec3(0.0, 1.0, 0.0));
        ${self ? 'vec3 baked = open * 0.42 + up * 0.50;' : lm === 'objects' ? 'vec3 lmT = texture2D(uLmObj, vLm).rgb; vec3 baked = 3.14159265 * lmT * lmT * uLmRange.z;' + (key === 'napkin' ? ' if (!gl_FrontFacing) baked = open * 0.30 + up * vec3(0.16, 0.14, 0.12) + SUN_E * SUN_DIR.y * uSun * windowLight(vWP) * vec3(0.045, 0.036, 0.027);' : '') : lm === 'table' ? 'vec3 baked = tl;' : `
        float hi = clamp(vWP.y / 0.09, 0.0, 1.0); vec3 baked = open * mix(clamp(dot(tl, vec3(0.333)) / dot(up, vec3(0.333)), 0.0, 1.2), 1.0, hi * hi) + max(0.0, 0.5 - 0.5 * wN.y) * vec3(0.062, 0.026, 0.012) * (tl + SUN_E * SUN_DIR.y * uSun * windowLight(vWP)) * exp(-vWP.y * 7.0);`}
        vec3 gi = mix(open * 0.14, baked, uGI) + bounceFromCup(vWP, wN) * uGI; irradiance += gi * occl;
        float so = ${fl(spec)} * occl * mix(1.0, clamp(pow(max(0.0, dot(baked, vec3(0.333)) / max(dot(open, vec3(0.333)), 0.05) * 1.1), 1.4), 0.08, 1.0), 0.90 * uGI);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * so;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * so;
        #endif
        ${specular}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n{ vec3 cd = uCandle.xyz - vWP; float c2 = dot(cd, cd) + 0.0004; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.52, 0.16) * uCandle.w * max(0.0, 0.3 + 0.7 * dot(wN, cd * inversesqrt(c2))) / c2 * 0.31830989; }\n${after}`);
  };
  return material;
}
export { SUN_DIR, SUN_COLOR };

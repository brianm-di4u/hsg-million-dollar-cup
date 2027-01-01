// The part of the ice that stands above the drink. Each pixel follows the view into the block, bent, and out of it again: into
// the drink, where it takes on what is there, or back into the air. What lies under the surface is seen by the drink's own shader.
import * as THREE from 'three';
import { SUN_GLSL } from './light.js';
import { NOISE_GLSL } from './lit.js';
import { SH_GLSL, ROOM_GLSL } from './room.js';
import { DRINK_GLSL } from './liquid.js';
import { FRES, GLINT } from './extras.js';
import { BLOCKS, ROUND, ICE_GLSL } from '../physics/ice.js';
import { CUP_GLSL, LIQUID_Y } from '../physics/cup.js';

function block(n = 12) { // a cube with its edges melted round, one unit from middle to side
  const g = new THREE.BoxGeometry(2, 2, 2, n, n, n), p = g.attributes.position, e = 1 - ROUND, v = new THREE.Vector3(), c = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const k of ['x', 'y', 'z']) v[k] = Math.sign(v[k]) * (Math.abs(v[k]) > 0.67 ? e + (Math.abs(v[k]) - 0.66667) * 3 * ROUND : Math.abs(v[k]) / 0.66667 * e); c.copy(v).clampScalar(-e, e); v.sub(c); if (v.lengthSq() > 1e-12) v.setLength(ROUND); v.add(c); p.setXYZ(i, v.x, v.y, v.z); } g.deleteAttribute('uv'); g.deleteAttribute('normal'); return g;
}
const DENTS = `float dents(vec3 p, float s) { return 0.034 * sin(2.3 * p.x + s + 0.8 * p.z) * sin(2.0 * p.y + 1.7 * s) + 0.026 * sin(3.1 * p.z + 2.3 * s) * sin(2.6 * p.x - 1.4 * p.y + s) + 0.011 * sin(7.3 * p.x + p.y * 2.0 + s) * sin(6.1 * p.z - p.y + s); }`; // half a millimetre: what melting leaves of a flat face
export function makeIce(shared, LU) {
  const m = new THREE.ShaderMaterial({ name: 'ice', uniforms: LU,
    vertexShader: /* glsl */`attribute float aWhich; centroid varying vec3 vWP, vAt; varying float vWhich; ${ICE_GLSL} ${DENTS} void main() { int i = int(aWhich + 0.5); { vec3 o = max(abs(position) - 1.0 + ICE_ROUND, 0.0); vAt = position - normalize(sign(position) * o + 1e-6) * dents(position, 2.1 * aWhich + 0.7); } vWhich = aWhich; vWP = uIceAt[i].xyz + vec3(0.0, ${LIQUID_Y.toFixed(5)}, 0.0) + iceOut(i, vAt * uIceAt[i].w); gl_Position = i < uIceN ? projectionMatrix * viewMatrix * vec4(vWP, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: /* glsl */`centroid varying vec3 vWP, vAt; varying float vWhich; uniform vec3 uFloorColor; ${CUP_GLSL} ${SUN_GLSL} ${SH_GLSL} ${ROOM_GLSL} ${NOISE_GLSL} ${DRINK_GLSL} ${FRES} ${GLINT}
const float LEVEL = ${LIQUID_Y.toFixed(5)}, N_ICE = 1.31;
/** The block's skin, a little dented by melting. */
${DENTS}
float skin(vec3 p, float s) { return iceBody(p) + dents(p, s); }
vec3 facing(vec3 p, float s) { vec2 e = vec2(0.02, -0.02); return normalize(e.xyy * skin(p + e.xyy, s) + e.yyx * skin(p + e.yyx, s) + e.yxy * skin(p + e.yxy, s) + e.xxx * skin(p + e.xxx, s)); }
float cloud(vec3 p, float s) { float r = length(p); vec3 d = p / max(r, 0.05); return 1.5 * smoothstep(0.95, 0.25, r) * smoothstep(0.38, 0.72, fbm(d * 5.5 + vec3(0.6 * r) + s)) + 0.5 * smoothstep(0.55, 0.1, r); } // it froze from the outside in and pushed its air ahead of it: threads of bubbles that point to a white heart
vec3 daylight() { return skyIrradiance(vec3(0.0, 1.0, 0.0)) * uAmb; }
/** The drink at w, lit from above: only what comes back out of it. */
vec3 drinkAt(vec3 w, float down) { float c = dyeAt(uDye, w.xz, down).x; return bandsToRGB(bodyReflects(absorbs(c), scatters(c))) * 0.31830989 * (daylight() + SUN_E * SUN_DIR.y * uSun * 0.5 * windowLight(w)); }
/** What a look from w along o meets in the air above the drink: the drink with the room mirrored in it, the wall of the cup, or the room. */
vec3 around(vec3 w, vec3 o, float soft) {
  vec2 p = w.xz, d = o.xz; float A = max(dot(d, d), 1e-6), B = dot(p, d), C = dot(p, p) - R_CUP * R_CUP, s = (-B + sqrt(max(0.0, B * B - A * C))) / A, y = w.y + o.y * s; vec3 wall = uGlassCup > 0.5 ? room(o, soft + 1.0) * 0.85 : uFloorColor * 0.31830989 * daylight() * 0.95;
  vec3 far = mix(wall, room(o, soft), uGlassCup > 0.5 ? smoothstep(-0.02, 0.05, o.y) : smoothstep(-0.0010, 0.0006, y - ${(LIQUID_Y + 0.012).toFixed(5)})); float wide = clamp(0.5 * exp2(soft) / (float(textureSize(uRoom, 0).x) * 0.16), 0.01, 0.6), air = smoothstep(-wide, wide, o.y); /* a round edge inside one pixel looks both up and down: it shows the mean of both, or it turns into a row of dots */ if (air >= 1.0) return min(far, vec3(12.0)); o.y = min(o.y, -0.01);
  float t = max(0.0, w.y - LEVEL) / -o.y; vec3 h = w + o * t; vec3 up = vec3(o.x, -o.y, o.z); float F = 0.02 + 0.98 * pow(1.0 + o.y, 5.0); vec3 low = drinkAt(h, 0.0005) * (1.0 - F) + min(room(up, soft + 1.0), vec3(8.0)) * F; return mix(mix(low, wall, smoothstep(-0.001, 0.001, length(h.xz) - R_CUP)), min(far, vec3(12.0)), air);
}
void main() {
  int i = int(vWhich + 0.5); float a = uIceAt[i].w, seed = 2.1 * vWhich + 0.7; if (vWP.y < LEVEL + surf(vWP.xz).x * 0.001 - 0.0015) discard; vec3 V = normalize(cameraPosition - vWP), v = iceIn(i, V), n = facing(vAt, seed); if (dot(n, v) < 0.02) n = normalize(n + v * (0.02 - dot(n, v))); vec3 N = iceOut(i, n);
  vec3 k = max(abs(vAt) - 1.0 + ICE_ROUND, 0.0) / ICE_ROUND; float bend = min(1.0, 3.0 * (k.x + k.y + k.z - max(k.x, max(k.y, k.z)))) /* on a melted edge, not on a face */, c = dot(n, v), F = fresnel(rim(max(0.03, c), a * ICE_ROUND / max(0.01, bend), vWP), N_ICE), sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.003, SUN_DIR, 0.0); vec3 R = reflect(-V, N); float ang = max(length(dFdx(R)), length(dFdy(R))), soft = log2(max(1.0, ang * float(textureSize(uRoom, 0).x) * 0.16)); vec3 mirror = around(vWP, R, soft);
  vec3 t = refract(-v, n, 1.0 / N_ICE), q = vAt, col = vec3(0.0); float left = 1.0, milky = 0.0;
  for (int b = 0; b < 3; b++) {
    float s = 0.03; for (int k = 0; k < 11; k++) s += clamp(-skin(q + t * s, seed), 0.0, 1.0); vec3 e = q + t * s, m = facing(e, seed), w = uIceAt[i].xyz + vec3(0.0, LEVEL, 0.0) + iceOut(i, e * a);
    { vec3 h = q + t * s * 0.3, g = q + t * s * 0.7; milky += left * s * (0.06 + 0.5 * cloud(h, seed) + 0.5 * cloud(g, seed)); } /* air that froze in last sits in the middle */
    float down = LEVEL + surf(w.xz).x * 0.001 - w.y, wet = smoothstep(-0.0004, 0.0004, down); vec3 o = refract(t, -m, N_ICE); float open_ = dot(o, o) > 0.5 ? 1.0 : 0.0; vec3 out_ = open_ > 0.5 ? iceOut(i, o) : vec3(0.0, 1.0, 0.0); float Fo = mix(1.0, fresnel(max(0.05, dot(o, m)), N_ICE), open_);
    col += left * mix((1.0 - Fo) * around(w, out_, soft + 1.0), drinkAt(w, max(0.0, down)) * exp(-0.012 * down * 1000.0), wet); left *= mix(Fo, 0.0, wet); t = reflect(t, m); q = e - m * 0.02; }
  col += left * 0.25 * daylight(); vec3 white = 0.31830989 * 0.85 * (0.8 * daylight() + 0.2 * skyIrradiance(-N) + SUN_E * sv * 0.45); col = mix(col, white, 1.0 - exp(-milky));
  gl_FragColor = vec4(col * (1.0 - F) + mirror * F + min(glint(N, V, sqrt(0.0016 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, N_ICE), vec3(16.0)), 1.0);
}` });
  const g = new THREE.InstancedBufferGeometry(), b = block(); g.index = b.index; g.setAttribute('position', b.attributes.position); g.setAttribute('aWhich', new THREE.InstancedBufferAttribute(Float32Array.from({ length: BLOCKS }, (_, i) => i), 1)); g.instanceCount = BLOCKS; const mesh = new THREE.Mesh(g, m); mesh.name = 'ice'; mesh.frustumCulled = false; mesh.visible = false; return mesh;
}

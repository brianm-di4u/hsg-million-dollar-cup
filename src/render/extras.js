// Glass, the pouring stream, flying drops, bubbles, tea leaves, dust in the sunbeam and the candle flame.
import * as THREE from 'three';
import { SUN_GLSL, SUN_DIR } from './light.js';
import { NOISE_GLSL } from './lit.js';
import { ROOM_GLSL } from './room.js';
import { SH_GLSL } from './room.js';
import { VOLUME_GLSL } from '../physics/volume3d.js';
import { DRINK_GLSL, BEYOND_GLSL } from './liquid.js';
import { CUP, LIQUID_Y, PROFILE_GLSL } from '../physics/cup.js';

const FRES = 'float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }';
const GLINT = 'vec3 glint(vec3 N, vec3 V, float al, float sv) { vec3 H = normalize(V + SUN_DIR); float nh = max(0.0, dot(N, H)), D = al * al / (3.14159265 * pow(nh * nh * (al * al - 1.0) + 1.0, 2.0)); return SUN_E * sv * min(D, 4000.0) * 0.25 * fresnel(max(0.02, dot(V, H)), 1.5) * max(0.0, dot(N, SUN_DIR)); }';
const VS = /* glsl */`varying vec3 vWP, vWN, vLP; void main() { vec4 p = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
p = modelMatrix * p; vWP = p.xyz; vLP = position; vWN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`;

/** Clear glass in two passes: far walls add their reflections, near walls bend the picture behind them. */
export function glassPair(shared, geo, { tint = [0.985, 0.995, 0.99], thick = 0.0022, frost = 0, glow = 0, solid = '0.0' } = {}) { // solid: GLSL, 1 where the glass is a solid rod (handles bend light like a lens)
  const u = { ...shared, uBack: { value: null }, uTint: { value: new THREE.Vector3(...tint) }, uThick: { value: thick }, uGlow: { value: glow }, uFrost: { value: frost } };
  const frag = (front) => /* glsl */`varying vec3 vWP, vWN, vLP; uniform sampler2D uBack; uniform vec3 uTint; uniform vec2 uTexel; uniform float uThick, uGlow, uFrost, uRim, uTime, uProc; uniform vec4 uCandle;
    ${SUN_GLSL} ${SH_GLSL} ${ROOM_GLSL} ${NOISE_GLSL} ${FRES} ${GLINT} ${PROFILE_GLSL}
    void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float c = max(0.03, dot(N, V)), F = fresnel(c, 1.5); F = mix(0.04, F, uRim); vec3 R = reflect(-V, N); float sv = uSun * windowLight(vWP); if (sv > 0.0) sv *= mix(1.0, softShadow(vWP, SUN_DIR * 3.0, 0.0), 0.7);
      vec3 refl = min(room(R, log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(14.0)); if (R.y < 0.0) refl = mix(refl, vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10 * windowLight(vWP - vec3(0.0, vWP.y, 0.0))), smoothstep(0.0, 0.25, -R.y)); vec3 spec = refl * F * (1.0 - 0.45 * smoothstep(0.62, 0.95, 1.0 - c) * uRim) + min(glint(N, V, 0.03, sv), vec3(16.0));
      spec += vec3(1.0, 0.45, 0.12) * uGlow * uCandle.w * 26.0 * exp(-abs(vWP.y - 0.026) / 0.018) * (0.4 + 0.6 * (1.0 - c));
      ${front ? /* glsl */`float path = uThick / max(0.16, c); vec3 absorb = pow(uTint, vec3(path * 420.0)); vec2 uv = gl_FragCoord.xy * uTexel; vec3 vn = (viewMatrix * vec4(N, 0.0)).xyz; float edge = pow(1.0 - c, 2.2), rod = ${solid}; vec2 off = vn.xy * vec2(uTexel.x / uTexel.y, 1.0) * -mix(0.0025 + 0.030 * edge * edge, 0.085, rod); // walls bend light most near their silhouette
        vec3 back = textureLod(uBack, uv + off, uFrost + edge * 1.5 * (1.0 - rod)).rgb; float smear = uProc * 0.012 * smoothstep(0.52, 0.8, fbm(vLP * vec3(120.0, 40.0, 120.0))); back = mix(back, skyIrradiance(N) * 0.31830989, smear) * (1.0 - mix(0.93, 0.88, rod) * smoothstep(0.42, 0.88, 1.0 - c) * uRim); gl_FragColor = vec4(back * absorb * (1.0 - F) + spec, 1.0);` : 'float dark = 0.05 + 0.72 * pow(1.0 - c, 2.2) * uRim; gl_FragColor = vec4(spec * 0.8, dark);'} }`;
  const base = { uniforms: u, vertexShader: VS, depthWrite: false };
  const back = new THREE.Mesh(geo, new THREE.ShaderMaterial({ ...base, name: 'glass-far', fragmentShader: frag(false), side: THREE.BackSide, transparent: true, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
  const front = new THREE.Mesh(geo, new THREE.ShaderMaterial({ ...base, name: 'glass-near', fragmentShader: frag(true), side: THREE.FrontSide }));
  const solid_ = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false })); solid_.name = 'glass-depth'; // drawn last, for the lens blur: without it glass would blur like whatever stands behind it
  return { back, front, depth: solid_, u };
}

/** The drink as seen through the side of the glass cup. */
export function glassBody(shared, liquidUniforms) {
  const n = 48, seg = 128, p = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= seg; j++) p.push(i / n, 0, 2 * Math.PI * j / seg);
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j; ix.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.045, 0), 0.08);
  const m = new THREE.ShaderMaterial({ name: 'drink-body', uniforms: liquidUniforms, side: THREE.DoubleSide,
    vertexShader: /* glsl */`uniform sampler2D uSurf; varying vec3 vWP, vWN; ${VOLUME_GLSL}
      void main() { float t = position.x, a = position.z; vec2 d = vec2(cos(a), sin(a)); float h = textureLod(uSurf, d * R_CUP / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, y = (1.0 - pow(1.0 - t, 1.6)) * (H_CUP + h), r = cupInnerRadius(y); float s = (cupInnerRadius(y + 0.0003) - cupInnerRadius(max(0.0, y - 0.0003))) / 0.0006; vWN = normalize(vec3(d.x, -min(s, 30.0), d.y)); r += 0.0001; vWP = vec3(d.x * r, ${CUP.FLOOR_Y.toFixed(4)} + y, d.y * r); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,
    fragmentShader: /* glsl */`varying vec3 vWP, vWN; uniform float uCaustics; uniform sampler2D uBack; uniform vec2 uTexel; ${VOLUME_GLSL} ${SUN_GLSL} ${SH_GLSL} ${ROOM_GLSL} ${DRINK_GLSL} ${BEYOND_GLSL} ${FRES}
      void main() { vec3 V = normalize(cameraPosition - vWP); float y = clamp(vWP.y - FLOOR_CUP, 0.0002, H_CUP + 0.004); vec2 d2 = normalize(vWP.xz + 1e-6); vec3 N = normalize(vec3(d2.x, -min(30.0, wallSlope(y)), d2.y)); if (dot(normalize(vWN), V) < 0.0) discard; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(d2.x, 0.0, d2.y) * (cupInnerRadius(y) - 0.00025) + vec3(0.0, min(y, H_CUP - 0.0002), 0.0); float phi = ign(gl_FragCoord.xy); // the wall's exact shape, so the mesh never shows
        float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && q.y < H_CUP && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; }
        float sv = uSun * windowLight(vWP + SUN_DIR * 0.04), side = max(0.0, dot(N, SUN_DIR)) * 0.8 + 0.2; vec3 amb = skyIrradiance(N) * uAmb; March m = marchDrink(p, T, lo, SUN_E * sv * 0.45 * side, amb, phi); vec3 far = outside(p + T * lo, T, 1.0);
        gl_FragColor = vec4(m.color + m.left * far * 0.95, 1.0); }` });
  const mesh = new THREE.Mesh(g, m); mesh.name = 'drink-body'; mesh.frustumCulled = false; return mesh;
}

/** Shared look of flying cream and coffee: opaque where milky, glassy where not. */
const LIQ = (extra, body) => /* glsl */`varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uTintB; uniform float uMilky, uSSS; ${extra} ${SUN_GLSL} ${SH_GLSL} ${ROOM_GLSL} ${FRES} ${GLINT}
void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.004, SUN_DIR, 0.0), nl = dot(N, SUN_DIR); vec3 tint = uTintA; ${body}
  vec3 wrap = max(vec3(0.0), (nl + vec3(0.55, 0.42, 0.30) * uSSS) / (1.0 + vec3(0.55, 0.42, 0.30) * uSSS)); vec3 col = tint * 0.31830989 * (SUN_E * sv * wrap + skyIrradiance(N) * 0.92 + skyIrradiance(-N) * 0.10 * uSSS + SUN_E * sv * max(0.0, -nl) * vec3(0.42, 0.37, 0.29) * uSSS); float F = fresnel(max(0.10, dot(N, V)), 1.35); vec3 R = reflect(-V, N); gl_FragColor = vec4(col * (1.0 - F) + min(room(R, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(5.0)) * F + min(glint(N, V, 0.05, sv), vec3(30.0)), 1.0); }`;

export class Stream {
  constructor(shared) {
    this.lead = 16; this.n = 64 + this.lead; this.seg = 20; const p = [], ix = []; for (let i = 0; i < this.n; i++) for (let j = 0; j <= this.seg; j++) p.push(i / (this.n - 1), 2 * Math.PI * j / this.seg, 0);
    for (let i = 0; i < this.n - 1; i++) for (let j = 0; j < this.seg; j++) { const w = this.seg + 1, a = i * w + j, b = i * w + (j + 1) % this.seg; ix.push(a, b, a + w, b, b + w, a + w); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); this.path = new Float32Array(this.n * 4); this.tex = new THREE.DataTexture(this.path, this.n, 1, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter;
    this.u = { ...shared, uPath: { value: this.tex }, uHead: { value: 1 }, uTail: { value: 0 }, uWave: { value: 0 }, uTintA: { value: new THREE.Vector3(0.95, 0.915, 0.85) }, uTintB: { value: new THREE.Vector3() }, uMilky: { value: 1 } };
    const VSH = /* glsl */`uniform sampler2D uPath; uniform float uHead, uTail, uWave, uTime; varying vec3 vWP, vWN, vLP; vec4 at(float t) { float x = clamp(t, 0.0, 1.0) * ${(this.n - 1).toFixed(1)}, i = min(floor(x), ${(this.n - 2).toFixed(1)}); return mix(texelFetch(uPath, ivec2(int(i), 0), 0), texelFetch(uPath, ivec2(int(i) + 1, 0), 0), x - i); }
      void main() { float t = mix(uTail, uHead, position.x), a = position.y; vec4 q = at(t); float fall = clamp((t * ${(this.n - 1).toFixed(1)} - ${this.lead.toFixed(1)}) / 63.0, 0.0, 1.0); vec3 d = at(t + 0.01).xyz - at(t - 0.01).xyz; d = normalize(d + vec3(0.0, -1e-6, 0.0)); vec3 s = normalize(cross(d, vec3(0.031, 0.02, 1.0))), b = cross(s, d);
        float end = sqrt(clamp(position.x / 0.035, 0.0, 1.0)) * (uHead < 0.999 ? sqrt(max(0.0, 1.0 - pow(max(0.0, position.x - 0.93) / 0.07, 2.0))) : 1.0); float wob = 1.0 + uWave * fall * fall * (0.20 * sin(fall * 46.0 - uTime * 52.0) + 0.10 * sin(fall * 77.0 - uTime * 71.0)); float oval = 1.0 - 0.70 * exp(-fall * 11.0) * cos(2.0 * a) + 0.18 * exp(-fall * 2.5) * sin(fall * 34.0) * cos(2.0 * a); // a sheet leaves the lip and swings between two flat shapes as it falls
        float foot = uHead > 0.999 ? 1.0 + 0.30 * exp(-(1.0 - t) * 42.0) : 1.0; if (uHead > 0.999) q.y -= 0.007 * smoothstep(0.975, 1.0, t); /* the jet dents the surface and goes on below it */ vec3 n = s * cos(a) + b * sin(a); vWN = n; vWP = q.xyz + n * q.w * end * wob * oval * foot; vLP = vec3(t, a, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ name: 'stream', uniforms: this.u, vertexShader: VSH, fragmentShader: LIQ('', '') })); this.mesh.frustumCulled = false; this.mesh.visible = false;
    // the shadow map draws plain shapes; this one is bent into place by its vertex shader, so it brings its own
    const shade = new THREE.Mesh(g, new THREE.ShaderMaterial({ name: 'stream-shade', uniforms: { ...this.u, uSunDir: { value: SUN_DIR } }, vertexShader: VSH, fragmentShader: 'varying vec3 vWP; uniform vec3 uSunDir; void main() { gl_FragColor = vec4(dot(vWP, uSunDir), 0.0, 0.0, 1.0); }', side: THREE.DoubleSide })); shade.frustumCulled = false; this.shade = new THREE.Scene(); this.shade.add(shade);
  }
  /** The falling part comes from the pour; the lead is the tongue of liquid that slides down the spout and over the lip. yaw: the way the jug faces. */
  set(path, head, tail, yaw) {
    const L = this.lead, P = this.path, c = Math.cos(yaw), s = Math.sin(yaw), r = path[3], at = (h) => h <= 0 ? 0 : (L + 63 * h) / (this.n - 1); P.set(path, L * 4);
    for (let i = 0; i < L; i++) { const u = 1 - i / L, back = 0.021 * u; P[i * 4] = path[0] - c * back; P[i * 4 + 1] = path[1] - 0.0002 - 0.0026 * u; P[i * 4 + 2] = path[2] + s * back; P[i * 4 + 3] = r * (1 + 0.6 * u); }
    this.tex.needsUpdate = true; this.u.uTail.value = at(tail); this.u.uHead.value = head >= 1 ? 1 : Math.max(at(head), (L + 1) / (this.n - 1));
  }
}
// A drop of a clear drink is a small lens: follow the ray through the ball, take the room it shows upside down, and dim it by the liquid on the way.
const CLEAR = /* glsl */`
  if (vKind < 0.5 && uClear > 0.5) { vec3 T = refract(-V, N, 0.75); float half_ = max(0.0, dot(-N, T)); vec3 N2 = normalize(N + 2.0 * half_ * T), O = refract(T, -N2, 1.333); if (dot(O, O) < 0.01) O = reflect(T, -N2);
    vec3 seen = O.y > 0.0 ? min(room(O, 2.0), vec3(12.0)) : vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10); seen *= exp(-uAbs * 2.0 * vR * half_);
    gl_FragColor.rgb = seen * (1.0 - F) + min(room(R, 2.0), vec3(8.0)) * F + min(glint(N, V, 0.05, sv), vec3(30.0)); } }`;
export class Drops { // flying droplets, stretched along their path
  constructor(shared, max) {
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.ShaderMaterial({ name: 'drops', uniforms: { ...shared, uTintA: { value: new THREE.Vector3(0.95, 0.915, 0.85) }, uTintB: { value: new THREE.Vector3(0.20, 0.08, 0.025) }, uMilky: { value: 1 }, uAbs: { value: new THREE.Vector3() }, uClear: { value: 1 } }, vertexShader: VS.replace('varying vec3 vWP', 'attribute float aKind; varying float vKind, vR; varying vec3 vWP').replace('void main() {', 'void main() { vKind = aKind; vR = length(instanceMatrix[0].xyz);'), fragmentShader: LIQ('varying float vKind, vR; uniform vec3 uAbs; uniform float uClear;', 'tint = mix(uTintB, uTintA, vKind);').replace(/\}$/, CLEAR) }), max);
    this.kind = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); this.mesh.geometry.setAttribute('aKind', this.kind); this.mesh.count = 0; this.mesh.frustumCulled = false; this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0); this.p = new THREE.Vector3(); this.s = new THREE.Vector3();
  }
  update(D) { for (let i = 0; i < D.n; i++) { const o = i * 8, d = D.d, sp = Math.hypot(d[o + 4], d[o + 5], d[o + 6]), k = 1 + Math.min(0.8, sp * 0.35), r = d[o + 3]; this.v.set(d[o + 4], d[o + 5], d[o + 6]).normalize(); this.q.setFromUnitVectors(this.up, this.v); this.m.compose(this.p.set(d[o], d[o + 1], d[o + 2]), this.q, this.s.set(r / Math.sqrt(k), r * k, r / Math.sqrt(k))); this.mesh.setMatrixAt(i, this.m); this.kind.array[i] = d[o + 7]; } this.mesh.count = D.n; if (D.n) this.mesh.instanceMatrix.needsUpdate = this.kind.needsUpdate = true; }
}
export class BubbleMesh { // thin films: nearly invisible in the middle, bright at the edge
  constructor(shared, liquidUniforms, max) {
    const g = new THREE.SphereGeometry(1, 20, 10, 0, 2 * Math.PI, 0, Math.PI / 2); const b = new THREE.InstancedBufferGeometry(); b.index = g.index; b.setAttribute('position', g.attributes.position); this.at = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); b.setAttribute('aAt', this.at); b.instanceCount = 0; this.g = b;
    this.mesh = new THREE.Mesh(b, new THREE.ShaderMaterial({ name: 'bubbles', uniforms: { ...shared, uSurf: liquidUniforms.uSurf, uFilmC: { value: new THREE.Vector3(0.55, 0.36, 0.2) } }, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aAt; uniform sampler2D uSurf; varying vec3 vWP, vWN; varying float vA; void main() { float h = textureLod(uSurf, aAt.xy / ${(2.06 * CUP.R).toFixed(5)} + 0.5, 0.0).x * 0.001; vA = aAt.w; vWN = position; vWP = vec3(aAt.x, ${LIQUID_Y.toFixed(4)} + h - aAt.z * 0.12, aAt.y) + position * aAt.z * vec3(1.0, 0.86, 1.0) * (0.7 + 0.3 * aAt.w); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,
      fragmentShader: `varying vec3 vWP, vWN; varying float vA; uniform vec3 uFilmC; ${SUN_GLSL} ${SH_GLSL} ${ROOM_GLSL} ${FRES} ${GLINT} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float c = max(0.05, dot(N, V)), F = min(1.0, fresnel(c, 1.33) * 1.9), sv = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0), foot = smoothstep(0.42, 0.0, N.y); float px = length(fwidth(N)); vec3 R = reflect(-V, N), L = min(room(R, 1.0 + log2(max(1.0, px * float(textureSize(uRoom, 0).x) * 0.30))), vec3(6.0)) * F + min(glint(N, V, 0.05 + 0.35 * px, sv), vec3(14.0)); float ring = foot * 0.62 + 0.08; L += uFilmC * 0.31830989 * (SUN_E * sv * 0.7 + skyIrradiance(N)) * ring; gl_FragColor = vec4(L, clamp(F + ring * 0.8, 0.0, 1.0)) * smoothstep(0.0, 0.3, vA); }` }));
    this.mesh.frustumCulled = false;
  }
  update(B) { this.g.instanceCount = B.n; if (B.n) { this.at.array.set(B.d.subarray(0, B.n * 4)); this.at.needsUpdate = true; } this.mesh.visible = B.n > 0; }
}
/** Motes drifting through the sunbeam. Their whole motion is computed on the GPU from the clock. */
export function dust(shared, n = 420) {
  const a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aR', new THREE.BufferAttribute(a, 4));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ name: 'dust', uniforms: { ...shared, uPx: { value: 1000 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: `attribute vec4 aR; uniform float uTime, uPx; varying float vB; ${SUN_GLSL} void main() { vec3 p = vec3(-0.32, 0.01, -0.30) + aR.xyz * vec3(0.66, 0.34, 0.62); float t = uTime * 0.05; p += vec3(sin(t * (1.0 + aR.w) + aR.y * 40.0), 0.6 * sin(t * 1.3 + aR.x * 50.0), cos(t * (0.8 + aR.z) + aR.x * 30.0)) * 0.035; p.x = mod(p.x + 0.33 + t * 0.10 * aR.w, 0.66) - 0.33; vec4 q = viewMatrix * vec4(p, 1.0); float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * aR.w) + aR.z * 90.0), 3.0); float r = 0.00006 + 0.00009 * aR.w; float px = r / -q.z * uPx; gl_PointSize = max(1.6, px * 2.0); vB = uSun * windowLight(p) * tw * min(1.0, px * px * 1.2) * smoothstep(0.08, 0.2, -q.z); gl_Position = projectionMatrix * q; }`,
    fragmentShader: 'varying float vB; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.60) * vB * w * 0.85, 0.0); }' })); m.frustumCulled = false; m.name = 'dust'; return m;
}
export function flame(shared, x, z) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.024), new THREE.ShaderMaterial({ name: 'flame', uniforms: { uTime: shared.uTime, uCandle: shared.uCandle, uAt: { value: new THREE.Vector3(x, 0.0365, z) } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'uniform vec3 uAt; varying vec2 vU; void main() { vU = uv; vec3 f = normalize(cameraPosition - uAt), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uAt + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }',
    fragmentShader: 'uniform float uTime; uniform vec4 uCandle; varying vec2 vU; void main() { vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); p.x += (0.16 * sin(uTime * 7.0 + p.y * 3.0) + 0.09 * sin(uTime * 17.0)) * p.y * p.y; float w = 0.42 * sqrt(max(0.0, p.y)) * pow(max(0.0, 1.0 - p.y), 0.62) * 1.75, d = abs(p.x) / max(w, 1e-3); float body = smoothstep(1.0, 0.45, d), core = smoothstep(0.9, 0.1, d) * smoothstep(0.02, 0.30, p.y); vec3 c = vec3(0.10, 0.18, 0.75) * body * smoothstep(0.30, 0.02, p.y) * 1.4 + mix(vec3(9.0, 3.4, 0.5), vec3(15.0, 9.5, 3.6), core) * body * smoothstep(0.06, 0.32, p.y); gl_FragColor = vec4(c * step(0.0001, uCandle.w), body * 0.35); }' })); m.frustumCulled = false; m.name = 'flame'; return m;
}

/** Tea leaves: simulated on the GPU. They float, soak, sink, and the slow inflow along the floor sweeps them to the middle. */
export class TeaLeaves {
  constructor(renderer, Pass, PingPong, shared, volume, liquidUniforms, size = 16) {
    this.renderer = renderer; this.n = size * size; this.size = size; this.pos = new PingPong(size, size, { type: renderer.extensions.get('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType, filter: THREE.NearestFilter }); this.live = 0;
    const seed = new Float32Array(this.n * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random(); this.seed = new THREE.DataTexture(seed, size, size, THREE.RGBAFormat, THREE.FloatType); this.seed.needsUpdate = true;
    this.pass = new Pass('leaves', VOLUME_GLSL + /* glsl */`uniform sampler2D uPos, uSeed, uVel, uTop; uniform vec3 uVN; uniform vec2 uVT, uDrop; uniform float uDt, uBorn, uFrom, uTo, uTopN;
      void main() { ivec2 g = ivec2(gl_FragCoord.xy); float id = float(g.y * ${size} + g.x); vec4 p = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0);
        if (id >= uFrom && id < uTo) { float a = s.x * 6.2832, r = sqrt(s.y) * 0.020; o0 = vec4(uDrop.x + cos(a) * r, H_CUP - 0.0003, uDrop.y + sin(a) * r, 0.001); vec2 q = o0.xz; float l = length(q); if (l > R_CUP * 0.88) o0.xz *= R_CUP * 0.88 / l; return; }
        if (p.w <= 0.0) { o0 = vec4(0.0); return; } p.w += uDt; float soak = smoothstep(1.5 + 5.0 * s.z, 4.0 + 8.0 * s.z, p.w); vec3 u = unit(p.xyz), h = 0.5 / uVN; vec3 v = vec3(vol(uVel, u + vec3(h.x, 0.0, 0.0), uVN, uVT).x, vol(uVel, u + vec3(0.0, h.y, 0.0), uVN, uVT).y, vol(uVel, u + vec3(0.0, 0.0, h.z), uVN, uVT).z);
        float up = clamp(1.0 - (H_CUP - p.y) / 0.002, 0.0, 1.0); if (up > 0.0) { vec2 t = textureLod(uTop, u.xz, 0.0).xy; v.xz = mix(v.xz, t, up * 0.6); } v.y = v.y * (1.0 - up) - 0.013 * (0.6 + 0.8 * s.w) * soak + 0.002 * (1.0 - soak); vec3 q = p.xyz + v * uDt * (q_drag(p.y)); q.y = clamp(q.y, 0.0007, H_CUP - 0.0003); float r = length(q.xz), lim = cupInnerRadius(max(q.y, 0.0006)) - 0.0008; lim = max(lim, 0.004); if (r > lim) { q.xz *= lim / r; q.y = min(q.y + 0.0, H_CUP - 0.0003); } o0 = vec4(q, p.w); }`.replace('void main', 'float q_drag(float y) { return mix(0.55, 1.0, smoothstep(0.0008, 0.004, y)); }\n      void main'), { uPos: null, uSeed: this.seed, uVel: null, uTop: null, uVN: volume.V.n, uVT: volume.V.t, uDrop: new THREE.Vector2(), uDt: 1 / 60, uBorn: 0, uFrom: -1, uTo: -1, uTopN: 256 });
    const b = new THREE.InstancedBufferGeometry(), nx = 7, nz = 3, p = [], ix = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) p.push(i / nx - 0.5, 0, j / nz - 0.5); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j; ix.push(a, a + 1, a + nz + 1, a + 1, a + nz + 2, a + nz + 1); }
    b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); b.setIndex(ix); const id = new Float32Array(this.n); for (let i = 0; i < this.n; i++) id[i] = i; b.setAttribute('aId', new THREE.InstancedBufferAttribute(id, 1)); b.instanceCount = this.n;
    this.u = { ...liquidUniforms, uPos: { value: null }, uSeed: { value: this.seed } };
    this.mesh = new THREE.Mesh(b, new THREE.ShaderMaterial({ name: 'tea', uniforms: this.u, side: THREE.DoubleSide,
      vertexShader: /* glsl */`attribute float aId; uniform sampler2D uPos, uSeed, uSurf; uniform float uIor; varying vec3 vWP, vWN; varying float vDeep, vS; ${VOLUME_GLSL}
        void main() { ivec2 g = ivec2(int(aId) % ${size}, int(aId) / ${size}); vec4 q = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0); vS = s.x; float L = mix(0.0016, 0.0058, s.z * s.z), W = L * mix(0.26, 0.42, s.w); vec3 p = position * vec3(L, 1.0, W * (1.0 - 1.3 * position.x * position.x * 2.0)); p.y += sin(position.x * 5.0 + s.y * 6.0) * L * 0.09 + position.z * W * 0.5 * sin(s.x * 20.0); vec3 n = normalize(vec3(-cos(position.x * 5.0 + s.y * 6.0) * 0.45, 1.0, -0.5 * sin(s.x * 20.0)));
          float a = s.y * 6.2832 + q.w * 0.15 * (s.x - 0.5), t = (s.w - 0.5) * 1.1 * smoothstep(0.0, 0.004, H_CUP - q.y); mat3 Y = mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)), X = mat3(1.0, 0.0, 0.0, 0.0, cos(t), sin(t), 0.0, -sin(t), cos(t)); p = Y * X * p; vWN = Y * X * n; vec3 w = q.xyz + p; w.y = max(w.y, 0.0003); float down = H_CUP - w.y; vDeep = down;
          float h = textureLod(uSurf, w.xz / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; w.y += ${CUP.FLOOR_Y.toFixed(4)} + h; vWP = w;
          // seen from above, water lifts the picture of what lies in it: move the leaf up to where it appears
          vec3 V = normalize(cameraPosition - w); if (V.y > 0.05 && uGlassOff > 0.5) { float c = V.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); w.y = ${LIQUID_Y.toFixed(4)} + h + 0.00025 - down * 0.02 ; vec2 dir = normalize(V.xz + 1e-6); w.xz += dir * (down * sqrt(max(0.0, 1.0 - ct * ct)) / ct); }
          vec3 V2 = normalize(cameraPosition - w); float near = 0.0; if (uGlassCup > 0.5) { near = 0.115; vec2 up2 = w.xz + V2.xz / max(0.02, V2.y) * down; if (length(up2) < R_CUP * 0.98) { float c = V2.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); w.y += down * (1.0 - c / ct) * 0.9; } else { vec3 side = normalize(vec3(V2.z, 0.0, -V2.x)); w += side * dot(w, side) * 0.24; } }
          gl_Position = q.w > 0.0 ? projectionMatrix * viewMatrix * vec4(w, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); if (near > 0.0) { vec4 n4 = projectionMatrix * viewMatrix * vec4(w + V2 * near, 1.0); gl_Position.z = n4.z / n4.w * gl_Position.w; } }`.replace('uniform float uIor;', 'uniform float uIor; uniform float uGlassCup;\n#define uGlassOff (1.0 - uGlassCup)\n'),
      fragmentShader: /* glsl */`varying vec3 vWP, vWN; varying float vDeep, vS; uniform vec4 uAbsorb, uTeaA; ${SUN_GLSL} ${SH_GLSL} void main() { vec3 N = normalize(vWN); if (N.y < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vec3(vWP.x, ${LIQUID_Y.toFixed(4)}, vWP.z), vec3(0.0, 1.0, 0.0), 0.0); vec3 path = exp(-(uAbsorb.rgb + uAbsorb.w) * vDeep * 2.4); vec3 c = mix(vec3(0.026, 0.013, 0.006), vec3(0.085, 0.045, 0.017), vS) * exp(-uTeaA.rgb * 0.0022); vec3 L = c * 0.31830989 * (SUN_E * sv * (0.25 + 0.75 * max(0.0, dot(N, SUN_DIR))) + skyIrradiance(N)) * path; float a = max(path.r, max(path.g, path.b)); if (a < 0.02) discard; gl_FragColor = vec4(L, smoothstep(0.02, 0.45, a)); }`, transparent: true, depthWrite: false })); this.mesh.frustumCulled = false; this.mesh.visible = false; this.pos.clear(renderer);
  }
  drop(x, z, count = 86) { const from = this.live % this.n; this.pass.u.uFrom.value = from; this.pass.u.uTo.value = Math.min(this.n, from + count); this.pass.u.uDrop.value.set(x, z); this.live = from + count >= this.n ? 0 : from + count; this.any = true; this.mesh.visible = true; }
  /** Points the leaves at a volume with another grid. */
  retarget(volume) { this.pass.set({ uVN: volume.V.n, uVT: volume.V.t }); }
  step(vel, top, dt = 1 / 60) { if (!this.any) return; this.pass.set({ uPos: this.pos.tex, uVel: vel, uTop: top, uDt: dt }).render(this.renderer, this.pos.w); this.pos.swap(); this.pass.u.uFrom.value = this.pass.u.uTo.value = -1; this.u.uPos.value = this.pos.tex; }
  reset() { this.pos.clear(this.renderer); this.any = false; this.live = 0; this.mesh.visible = false; }
}

// Everything after the scene is drawn: ambient occlusion, light shaft and steam, depth of field, bloom, tone curve, grade.
import * as THREE from 'three';
import { Pass, target } from './fullscreen.js';
import { SUN_GLSL } from './light.js';
import { NOISE_GLSL } from './lit.js';
import { SH_GLSL } from './room.js';
import { CUP, LIQUID_Y, RIM_Y } from '../physics/cup.js';

const DEPTH = /* glsl */`
uniform sampler2D uDepth; uniform mat4 uInvProj, uCam; uniform vec2 uNF;
float rawZ(vec2 uv) { return textureLod(uDepth, uv, 0.0).x; }
float viewZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }  // distance in front of the camera
vec3 viewPos(vec2 uv, float d) { vec4 p = uInvProj * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`;
const IGN = 'float ign2(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }';

/** 32-cubed colour grade: a gentle film look (warm highlights, cool deep shadows, soft contrast). */
function gradeLut(n = 32) {
  const d = new Uint8Array(n * n * n * 4), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let b = 0; b < n; b++) for (let g = 0; g < n; g++) for (let r = 0; r < n; r++) {
    let c = [r, g, b].map((v) => v / (n - 1)); const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; const hi = sm(0.45, 1, L), lo = 1 - sm(0, 0.42, L);
    c = c.map((v, i) => v + hi * [0.012, 0.003, -0.012][i] + lo * [-0.004, -0.002, 0.003][i]); c = c.map((v) => { const s = v * v * (3 - 2 * v); return v + 0.22 * (s - v); }); const L2 = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; const sat = 1.07 - 0.10 * hi; c = c.map((v) => L2 + (v - L2) * sat);
    const o = ((b * n + g) * n + r) * 4; for (let i = 0; i < 3; i++) d[o + i] = Math.round(255 * Math.min(1, Math.max(0, c[i]))); d[o + 3] = 255;
  }
  const t = new THREE.Data3DTexture(d, n, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}

export class Post {
  constructor(renderer, shared) {
    this.renderer = renderer; this.shared = shared; this.on = { ao: true, fog: true, dof: true, bloom: true, tone: true, grade: true, grain: true }; this.focus = 0.5; this.aperture = 5.6; this.exposure = 1; this.lut = gradeLut();
    const cam = { uDepth: null, uInvProj: new THREE.Matrix4(), uCam: new THREE.Matrix4(), uNF: new THREE.Vector2() };
    // ground-truth ambient occlusion: horizon search in a few slices, half resolution
    this.pAO = new Pass('gtao', DEPTH + IGN + /* glsl */`
      uniform vec2 uTexel; uniform float uRadius, uProjY, uSlices;
      void main() {
        float d0 = rawZ(vUv); if (d0 >= 1.0) { o0 = vec4(1.0, 0.0, 0.0, 1.0); return; } vec3 P = viewPos(vUv, d0);
        vec2 e = uTexel; vec3 r = viewPos(vUv + vec2(e.x, 0), rawZ(vUv + vec2(e.x, 0))) - P, l = P - viewPos(vUv - vec2(e.x, 0), rawZ(vUv - vec2(e.x, 0))), t = viewPos(vUv + vec2(0, e.y), rawZ(vUv + vec2(0, e.y))) - P, b = P - viewPos(vUv - vec2(0, e.y), rawZ(vUv - vec2(0, e.y)));
        vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)), V = normalize(-P); float vis = 0.0, phi = ign2(gl_FragCoord.xy), pr = min(uRadius * uProjY / -P.z, 0.22);
        for (float s = 0.0; s < uSlices; s++) {
          float a = (s + phi) * 3.14159265 / uSlices; vec2 w = vec2(cos(a), sin(a)); vec3 D = vec3(w, 0.0), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pn = N - ax * dot(N, ax); float pl = length(pn), n = sign(dot(oD, pn)) * acos(clamp(dot(pn, V) / max(pl, 1e-4), -1.0, 1.0)); vec2 h = vec2(-1.0);
          for (int k = 0; k < 2; k++) for (float i = 0.0; i < 5.0; i++) { float q = (i + fract(phi * 7.13 + s * 0.37)) / 5.0; q = q * q + 0.012; vec2 o = w * q * pr * vec2(e.x / e.y, 1.0) * (k == 0 ? 1.0 : -1.0); vec3 S = viewPos(vUv + o, rawZ(vUv + o)) - P; float L = length(S), fall = clamp(1.0 - L * L / (uRadius * uRadius), 0.0, 1.0); h[k] = max(h[k], mix(-1.0, dot(S / max(L, 1e-6), V), fall)); }
          float h1 = n + max(-acos(clamp(h.y, -1.0, 1.0)) - n, -1.5708), h2 = n + min(acos(clamp(h.x, -1.0, 1.0)) - n, 1.5708); vis += pl * 0.25 * (-cos(2.0 * h1 - n) + cos(n) + 2.0 * h1 * sin(n) - cos(2.0 * h2 - n) + cos(n) + 2.0 * h2 * sin(n));
        }
        o0 = vec4(clamp(vis / uSlices, 0.0, 1.0), -P.z, 0.0, 1.0);
      }`, { ...cam, uTexel: new THREE.Vector2(), uRadius: 0.035, uProjY: 1, uSlices: 3 });
    this.pBlur = new Pass('depth-blur', /* glsl */`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`, { uSrc: null, uStep: new THREE.Vector2(), uKeep: 260 });
    // sunbeam and steam: one half-resolution march through the air
    this.pAir = new Pass('air', DEPTH + SUN_GLSL + SH_GLSL + NOISE_GLSL + /* glsl */`
      uniform float uTime, uSteam, uHaze, uSteps, uAirOn, uStir; uniform vec3 uEye;
      float steamAt(vec3 p) {
        float y = p.y - ${(LIQUID_Y + 0.001).toFixed(4)}; if (y < 0.0 || y > 0.24) return 0.0;
        float t = uTime; vec3 q = p; vec2 sway = vec2(sin(y * 19.0 - t * 0.62) + 0.6 * sin(y * 37.0 - t * 1.05 + 1.0), cos(y * 16.0 - t * 0.50) + 0.5 * sin(y * 43.0 - t * 0.9 + 4.0)) * 0.0095 * smoothstep(0.0, 0.11, y) * (0.6 + 4.0 * y); q.xz -= sway;
        float r = length(q.xz), rad = mix(0.044, 0.017, smoothstep(0.0, 0.045, y)) + 0.16 * max(0.0, y - 0.05); float env = exp(-r * r / (rad * rad)) * smoothstep(0.0, 0.014, y) * (1.0 - smoothstep(0.08, 0.235, y)); if (env < 0.004) return 0.0;
        vec3 u = vec3(q.x, y - t * 0.072, q.z) * vec3(62.0, 24.0, 62.0); float tw = y * 26.0 - t * 0.7; u.xz = mat2(cos(tw * 0.35), sin(tw * 0.35), -sin(tw * 0.35), cos(tw * 0.35)) * u.xz; vec3 w = vec3(vnoise(u * 0.7 + 3.0), vnoise(u * 0.7 + 19.0), vnoise(u * 0.7 + 47.0)) - 0.5; float n = fbm(u + w * 2.6);
        float sheet = 1.0 - abs(2.0 * n - 0.94) * 3.6; return env * (pow(max(1e-6, sheet), 2.2) * 1.0 + 0.10 * smoothstep(0.3, 0.7, n));
      }
      float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
      void main() {
        float d = rawZ(vUv); vec3 vp = viewPos(vUv, min(d, 0.9999)); vec3 end = (uCam * vec4(vp, 1.0)).xyz, D = end - uEye; float far = length(D); D /= far; far = min(far, 1.7); float jit = ign(gl_FragCoord.xy), T = 1.0; vec3 L = vec3(0.0); float c = dot(D, SUN_DIR); vec3 sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.0796;
        if (uSteam > 0.001) { // the column above the cup
          vec2 o = uEye.xz, v = D.xz; float R = 0.075, a = dot(v, v) + 1e-6, b = dot(o, v), q = b * b - a * (dot(o, o) - R * R);
          if (q > 0.0) { float s = sqrt(q), t0 = max(0.0, (-b - s) / a), t1 = (-b + s) / a; float y0 = (${LIQUID_Y.toFixed(4)} - uEye.y) / D.y, y1 = (${(LIQUID_Y + 0.24).toFixed(4)} - uEye.y) / D.y; t0 = max(t0, min(y0, y1)); t1 = min(min(t1, max(y0, y1)), far); if (t1 > t0) { float dt = (t1 - t0) / uSteps; for (float i = 0.0; i < uSteps; i++) { vec3 p = uEye + D * (t0 + dt * (i + jit)); float k = steamAt(p) * uSteam * 5.4; if (k > 0.001) { float sv = uSun * windowLight(p) * softOne(p); vec3 l = SUN_E * sv * (0.72 * hg(c, 0.62) + 0.28 * hg(c, -0.15)) + sky; float e = exp(-k * dt); L += T * (1.0 - e) * l; T *= e; } } } }
        }
        if (uAirOn > 0.5) { // dust and moisture in the window light
          float dt = far / 14.0; vec3 s = vec3(0.0); for (float i = 0.0; i < 14.0; i++) { vec3 p = uEye + D * dt * (i + jit); s += SUN_E * uSun * windowLight(p) * softOne(p) * (0.65 + 0.7 * vnoise(p * 13.0 + vec3(uTime * 0.05, -uTime * 0.03, 0.0))); } L += s * dt * uHaze * hg(c, 0.55) * T;
        }
        o0 = vec4(L, T);
      }`.replace('float steamAt', 'float softOne(vec3 p) { vec3 q = shadowUv(p); if (uShadowSet.z < 0.5 || any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0; return textureLod(uShadowMap, q.xy, 0.0).x > q.z + 0.002 ? 0.0 : 1.0; }\n      float steamAt'), { ...cam, uTime: 0, uSteam: 1, uHaze: 0.013, uSteps: 26, uAirOn: 1, uStir: 0, uEye: new THREE.Vector3(), uShadowMap: null, uShadowSpan: null, uShadowSet: null, uSun: 1, uSH: null });
    for (const k of ['uShadowMap', 'uShadowSpan', 'uShadowSet', 'uSun', 'uSH']) this.pAir.u[k] = this.pAir.material.uniforms[k] = shared[k];
    this.pApply = new Pass('apply', DEPTH + /* glsl */`uniform sampler2D uSrc, uAO, uAir; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        vec4 a = textureLod(uAir, vUv, 0.0); o0 = vec4(c * m * a.a + a.rgb, z); }`, { ...cam, uSrc: null, uAO: null, uAir: null, uAOk: 0.75, uHalf: new THREE.Vector2() });
    // thin-lens blur: circle of confusion from the real focus distance and f-number
    const coc = 'uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }'; // x: scale, y: focus, z: limit in uv height
    this.pCoc = new Pass('coc', coc + /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec3 s = vec3(0.0); float w = 0.0, c0 = 0.0, near = 0.0; for (int i = 0; i < 4; i++) { vec4 q = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); float c = coc(q.w), k = 1.0 / (1.0 + max(q.r, max(q.g, q.b)) * 0.25); s += q.rgb * k; w += k; c0 += c * 0.25; near = min(near, c); } o0 = vec4(s / w, near < -0.0008 ? near : c0); }`, { uSrc: null, uTexel: new THREE.Vector2(), uLens: new THREE.Vector4() });
    this.pBokeh = new Pass('bokeh', IGN + /* glsl */`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; float phi = ign2(gl_FragCoord.xy) * 6.2832, mine = abs(c.a); float reach = uMax, tall = float(textureSize(uSrc, 0).y), gap = 6.2832 * reach * tall * tall / uTaps / 1.7;
        for (float i = 1.0; i <= uTaps; i++) { float t = (i - 0.5) / uTaps, area = 2.0 * t, r = t * reach /* closer together near the middle, or a barely blurred bright rim grows hairs */, a = i * 2.39996323 + phi; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, max(0.0, 0.5 * log2(r * gap))); /* each look is as wide as the gap to the next, or a thin bright line shows once per look, as a row of hairs */ float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = area * min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += area * step(r, size); }
        o0 = vec4(s / w, max(smoothstep(0.0009, 0.0026, mine), clamp(fg / uTaps * 5.0, 0.0, 1.0))); }`, { uSrc: null, uAspect: 1, uMax: 0.02, uTaps: 56 });
    this.pTent = new Pass('bokeh-smooth', /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec4 s = vec4(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel * 0.8, 0.0) * float((2 - abs(x)) * (2 - abs(y))); o0 = s / 16.0; }`, { uSrc: null, uTexel: new THREE.Vector2() });
    this.pDown = new Pass('bloom-down', /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`, { uSrc: null, uTexel: new THREE.Vector2(), uFirst: 0 });
    this.pUp = new Pass('bloom-up', /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }`, { uSrc: null, uTexel: new THREE.Vector2() }, { blending: THREE.CustomBlending });
    this.pFinal = new Pass('final', IGN + /* glsl */`
      uniform sampler2D uSrc, uBokeh, uBloom; uniform highp sampler3D uLut; uniform vec4 uOn; uniform vec4 uOn2; uniform float uExposure, uSeed, uAspect; uniform vec2 uTexel;
      // Filmic tone curve in the AgX style: mix the channels a little, bend them, unmix. tools/fit-tone.py fitted these numbers to Blender's own AgX view (mean error 0.2 of 255).
      const float K[17] = float[17](0.00001, 0.00083, 0.00447, 0.01379, 0.03910, 0.08479, 0.15003, 0.24525, 0.38260, 0.55054, 0.69443, 0.80376, 0.88491, 0.94508, 0.99011, 1.02099, 1.02192);
      float bend(float x) { float t = clamp(x, 0.0, 1.0) * 16.0; int i = min(int(t), 15); float f = t - float(i), b = K[i], c = K[i + 1], a = i > 0 ? K[i - 1] : 2.0 * b - c, d = i < 15 ? K[i + 2] : 2.0 * c - b; return b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))); }
      vec3 filmic(vec3 v) {
        const mat3 A = mat3(0.735930, 0.081514, 0.069946, 0.209031, 0.810121, 0.126262, 0.055039, 0.108365, 0.803792), B = mat3(1.326814, -0.095331, -0.104852, -0.251724, 1.120458, -0.166260, -0.075091, -0.025127, 1.271112);
        v = (log2(max(A * v, 1e-9)) + 12.0) / 18.0; return clamp(B * vec3(bend(v.r), bend(v.g), bend(v.b)), 0.0, 1.0); // display-encoded
      }
      void main() {
        vec2 uv = vUv; vec4 s = textureLod(uSrc, uv, 0.0); vec3 c = s.rgb;
        if (uOn.x > 0.5) { vec4 b = textureLod(uBokeh, uv, 0.0); c = mix(c, b.rgb, b.a); }
        if (uOn.y > 0.5) c += textureLod(uBloom, uv, 0.0).rgb * 0.024;
        c *= uExposure; vec2 q = (uv - 0.5) * vec2(uAspect, 1.0); if (uOn2.x > 0.5) c *= 1.0 / pow(1.0 + dot(q, q) * 0.30, 2.0);
        c = uOn.z > 0.5 ? filmic(c) : pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); if (uOn.w > 0.5) c = texture(uLut, c * (31.0 / 32.0) + 0.5 / 32.0).rgb;
        float g = ign2(gl_FragCoord.xy + uSeed * 61.7) + ign2(gl_FragCoord.yx * 1.31 + uSeed * 37.1 + 11.0) - 1.0; c += g * (uOn2.y > 0.5 ? 0.013 * (1.0 - 0.6 * c.g) : 0.003); o0 = vec4(c, 1.0);
      }`, { uSrc: null, uBokeh: null, uBloom: null, uLut: this.lut, uOn: new THREE.Vector4(1, 1, 1, 1), uOn2: new THREE.Vector4(1, 1, 0, 0), uExposure: 1, uSeed: 0, uAspect: 1, uTexel: new THREE.Vector2() });
  }
  resize(w, h) {
    for (const t of this.targets || []) t.dispose(); const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1); this.w = w; this.h = h; this.hw = hw; this.hh = hh; this.ao = target(hw, hh); this.ao2 = target(hw, hh); this.air = target(hw, hh); this.air2 = target(hw, hh); this.main = target(w, h); this.coc = target(hw, hh, { mip: true }); this.bokeh = target(hw, hh); this.bokeh2 = target(hw, hh); this.mips = [];
    for (let i = 0, a = hw, b = hh; i < 6 && Math.min(a, b) > 6; i++, a >>= 1, b >>= 1) this.mips.push(target(a, b)); this.targets = [this.ao, this.ao2, this.air, this.air2, this.main, this.coc, this.bokeh, this.bokeh2, ...this.mips];
  }
  run(src, depth, camera, { time, steam, out = null, taps = 56, airSteps = 26, slices = 3 }) {
    const r = this.renderer, on = this.on, asp = this.w / this.h; const nf = [camera.near, camera.far];
    for (const p of [this.pAO, this.pAir, this.pApply]) { p.u.uDepth.value = depth; p.u.uInvProj.value.copy(camera.projectionMatrixInverse); p.u.uCam.value.copy(camera.matrixWorld); p.u.uNF.value.set(...nf); }
    if (on.ao) { this.pAO.u.uTexel.value.set(1 / this.w, 1 / this.h); this.pAO.set({ uProjY: 0.5 / Math.tan(camera.fov * Math.PI / 360), uSlices: slices }).render(r, this.ao); this.pBlur.set({ uKeep: 260 }); this.pBlur.u.uStep.value.set(1 / this.hw, 0); this.pBlur.set({ uSrc: this.ao.texture }).render(r, this.ao2); this.pBlur.u.uStep.value.set(0, 1 / this.hh); this.pBlur.set({ uSrc: this.ao2.texture }).render(r, this.ao); }
    this.pAir.u.uEye.value.setFromMatrixPosition(camera.matrixWorld); this.pAir.set({ uTime: time, uSteam: on.steam === false ? 0 : steam, uAirOn: on.fog ? 1 : 0, uSteps: airSteps }).render(r, this.air); this.pBlur.set({ uKeep: 0, uSrc: this.air.texture }); this.pBlur.u.uStep.value.set(0.75 / this.hw, 0); this.pBlur.render(r, this.air2); this.pBlur.u.uStep.value.set(0, 0.75 / this.hh); this.pBlur.set({ uSrc: this.air2.texture }).render(r, this.air);
    this.pApply.u.uHalf.value.set(1 / this.hw, 1 / this.hh); this.pApply.set({ uSrc: src, uAO: this.ao.texture, uAir: this.air.texture, uAOk: on.ao ? 0.75 : 0 }).render(r, this.main);
    if (on.dof) { // 24 mm sensor height; blur circle as a share of picture height
      const f = 0.012 / Math.tan(camera.fov * Math.PI / 360), k = f * f / (this.aperture * Math.max(0.02, this.focus - f)) / 0.024 * 0.5; const lim = 0.021; this.pCoc.u.uLens.value.set(k, this.focus, lim, 0); this.pCoc.u.uTexel.value.set(1 / this.w, 1 / this.h); this.pCoc.set({ uSrc: this.main.texture }).render(r, this.coc); this.pBokeh.set({ uSrc: this.coc.texture, uAspect: asp, uMax: lim, uTaps: taps }).render(r, this.bokeh2); this.pTent.u.uTexel.value.set(1 / this.hw, 1 / this.hh); this.pTent.set({ uSrc: this.bokeh2.texture }).render(r, this.bokeh);
    }
    if (on.bloom) { let s = this.main; this.mips.forEach((m, i) => { this.pDown.u.uTexel.value.set(1 / s.width, 1 / s.height); this.pDown.set({ uSrc: s.texture, uFirst: i ? 0 : 1 }).render(r, m); s = m; }); for (let i = this.mips.length - 1; i > 0; i--) { this.pUp.u.uTexel.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.pUp.set({ uSrc: this.mips[i].texture }).render(r, this.mips[i - 1]); } }
    const u = this.pFinal.u; u.uOn.value.set(on.dof ? 1 : 0, on.bloom ? 1 : 0, on.tone ? 1 : 0, on.grade ? 1 : 0); u.uOn2.value.set(on.grain ? 1 : 0, on.grain ? 1 : 0, 0, 0); this.pFinal.set({ uSrc: this.main.texture, uBokeh: this.bokeh.texture, uBloom: this.mips[0].texture, uExposure: this.exposure, uSeed: on.grain ? (time * 60) % 64 | 0 : 0, uAspect: asp }).render(r, out); r.setRenderTarget(null);
  }
}

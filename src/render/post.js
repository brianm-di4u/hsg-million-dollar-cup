// Everything after the scene is drawn: ambient occlusion, light shaft and steam, depth of field, bloom, tone curve, grade.
import * as THREE from 'three';
import { Pass, target, borrowed } from './fullscreen.js';
import { SUN_GLSL } from './light.js';
import { NOISE_GLSL } from './lit.js';
import { GLOW_GLSL, SH_GLSL } from './room.js';
import { CUP, LIQUID_Y, RIM_Y } from '../physics/cup.js';
import { BOX, DAMP_GLSL, FOG_GLSL } from '../liquid/steam.js';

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

export const MOVERS = 4, SHUTTER = 1 / 400 /* s: what a camera needs in sunlight */; const v4s = () => Array.from({ length: MOVERS }, () => new THREE.Vector4());
/** Places within a pixel, evenly spread however many are used (Halton's sequence), from -0.5 to 0.5. */
export const aside = (i) => [2, 3].map((b) => { let f = 1, r = 0; for (let n = i % 16 + 1; n > 0; n = Math.floor(n / b)) { f /= b; r += f * (n % b); } return r - 0.5; });
export class Post {
  constructor(renderer, shared) {
    this.renderer = renderer; this.shared = shared; this.on = { ao: true, keep: true, fog: true, dof: true, bloom: true, tone: true, grade: true, grain: true }; this.focus = 0.5; this.aperture = 5.6; this.exposure = 1; this.lut = gradeLut();
    const cam = { uDepth: null, uInvProj: new THREE.Matrix4(), uCam: new THREE.Matrix4(), uNF: new THREE.Vector2() };
    // ground-truth ambient occlusion: horizon search in a few slices, half resolution
    this.pAO = new Pass('gtao', DEPTH + IGN + /* glsl */`
      uniform vec2 uTexel; uniform float uRadius, uProjY, uSlices, uTick;
      void main() {
        float d0 = rawZ(vUv); if (d0 >= 1.0) { o0 = vec4(1.0, 0.0, 0.0, 1.0); return; } vec3 P = viewPos(vUv, d0);
        vec2 e = uTexel; vec3 r = viewPos(vUv + vec2(e.x, 0), rawZ(vUv + vec2(e.x, 0))) - P, l = P - viewPos(vUv - vec2(e.x, 0), rawZ(vUv - vec2(e.x, 0))), t = viewPos(vUv + vec2(0, e.y), rawZ(vUv + vec2(0, e.y))) - P, b = P - viewPos(vUv - vec2(0, e.y), rawZ(vUv - vec2(0, e.y)));
        vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)), V = normalize(-P); float vis = 0.0, phi = ign2(gl_FragCoord.xy + 5.588238 * uTick), pr = min(uRadius * uProjY / -P.z, 0.22);
        for (float s = 0.0; s < uSlices; s++) {
          float a = (s + phi) * 3.14159265 / uSlices; vec2 w = vec2(cos(a), sin(a)); vec3 D = vec3(w, 0.0), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pn = N - ax * dot(N, ax); float pl = length(pn), n = sign(dot(oD, pn)) * acos(clamp(dot(pn, V) / max(pl, 1e-4), -1.0, 1.0)); vec2 h = vec2(-1.0);
          for (int k = 0; k < 2; k++) for (float i = 0.0; i < 5.0; i++) { float q = (i + fract(phi * 7.13 + s * 0.37)) / 5.0; q = q * q + 0.012; vec2 o = w * q * pr * vec2(e.x / e.y, 1.0) * (k == 0 ? 1.0 : -1.0); vec3 S = viewPos(vUv + o, rawZ(vUv + o)) - P; float L = length(S), fall = clamp(1.0 - L * L / (uRadius * uRadius), 0.0, 1.0); h[k] = max(h[k], mix(-1.0, dot(S / max(L, 1e-6), V), fall)); }
          float h1 = n + max(-acos(clamp(h.y, -1.0, 1.0)) - n, -1.5708), h2 = n + min(acos(clamp(h.x, -1.0, 1.0)) - n, 1.5708); vis += pl * 0.25 * (-cos(2.0 * h1 - n) + cos(n) + 2.0 * h1 * sin(n) - cos(2.0 * h2 - n) + cos(n) + 2.0 * h2 * sin(n));
        }
        o0 = vec4(clamp(vis / uSlices, 0.0, 1.0), -P.z, 0.0, 1.0);
      }`, { ...cam, uTexel: new THREE.Vector2(), uRadius: 0.035, uProjY: 1, uSlices: 3, uTick: 0 });
    this.pBlur = new Pass('depth-blur', /* glsl */`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`, { uSrc: null, uStep: new THREE.Vector2(), uKeep: 260 });
    // sunbeam and steam: one half-resolution march through the air
    this.pAir = new Pass('air', DEPTH + SUN_GLSL + SH_GLSL + GLOW_GLSL + NOISE_GLSL + DAMP_GLSL + FOG_GLSL + /* glsl */`
      uniform sampler2D uPast; uniform float uTime, uHaze, uSteps, uAirOn, uFresh; uniform vec3 uEye; uniform vec4 uSteam; /* the drink's level, warmth of the air at its surface and in the room, 1: it steams */ const float HALF_BOX = ${(BOX.w / 2).toFixed(4)}, TALL_BOX = ${BOX.h.toFixed(4)};
      float steamAt(vec3 p) { // fog in the air over the cup (1/m): droplets of 2 thousandths of a millimetre, so 0.75 m2 of shade for each gram
        vec3 q = vec3(p.x, p.y - uSteam.x, p.z); vec2 e = abs(q.xz) / HALF_BOX; float f = dampAt(q); if (f > 0.004) { /* threads finer than the grid: hot and cool air lie side by side before they mix, and only the damper of them shows */ vec3 w = vec3(q.x, q.y - 0.14 * uTime, q.z); w += 0.006 * (vec3(vnoise(w * 70.0), 0.5, vnoise(w * 70.0 + 31.0)) - 0.5); float n = vnoise(w * vec3(150.0, 48.0, 150.0)) + 0.5 * vnoise(w * vec3(330.0, 110.0, 330.0) + 17.0) - 0.75; f = clamp(f + 0.8 * n * sqrt(f * (1.0 - f)) * smoothstep(0.002, 0.016, q.y), 0.0, 1.0); } return f < 0.004 ? 0.0 : 0.75 * fogOf(f, uSteam.yz) * smoothstep(0.0, 0.004, q.y) * (1.0 - smoothstep(0.70, 1.0, q.y / TALL_BOX)) * (1.0 - smoothstep(0.75, 1.0, max(e.x, e.y)));
      }
      float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
      void main() {
        float d = rawZ(vUv); vec3 vp = viewPos(vUv, min(d, 0.9999)); vec3 end = (uCam * vec4(vp, 1.0)).xyz, D = end - uEye; float far = length(D); D /= far; far = min(far, 1.7); float jit = ign(gl_FragCoord.xy), T = 1.0; vec3 L = vec3(0.0); float c = dot(D, SUN_DIR); vec3 sky = 0.16 * roomGlow(D, 0.0);
        if (uSteam.w > 0.5) { // the air above the cup
          vec3 lo = (vec3(-HALF_BOX, uSteam.x, -HALF_BOX) - uEye) / D, hi = (vec3(HALF_BOX, uSteam.x + TALL_BOX, HALF_BOX) - uEye) / D, near = min(lo, hi), away = max(lo, hi);
          { float t0 = max(max(near.x, near.y), max(near.z, 0.0)), t1 = min(min(away.x, away.y), min(away.z, far)); if (t1 > t0) { float dt = (t1 - t0) / uSteps; for (float i = 0.0; i < uSteps; i++) { vec3 p = uEye + D * (t0 + dt * (i + jit)); float k = steamAt(p); if (k > 0.001) { float sv = uSun * windowLight(p) * softOne(p); vec3 l = SUN_E * sv * (0.8 * hg(c, 0.84) + 0.2 * hg(c, 0.0)) + sky; float e = exp(-k * dt); L += T * (1.0 - e) * l; T *= mix(1.0, e, 0.3); /* droplets send five sixths of the light nearly straight on, so what lies behind is hardly dimmed, and a dark drink under thin steam stays dark. Only the sun, which comes from elsewhere, makes it shine */ } } } }
        }
        if (uAirOn > 0.5) { // dust and moisture in the window light
          float dt = far / 14.0; vec3 s = vec3(0.0); for (float i = 0.0; i < 14.0; i++) { vec3 p = uEye + D * dt * (i + jit); s += SUN_E * uSun * windowLight(p) * softOne(p) * (0.65 + 0.7 * vnoise(p * 13.0 + vec3(uTime * 0.05, -uTime * 0.03, 0.0))); } L += s * dt * uHaze * hg(c, 0.55) * T;
        }
        o0 = vec4(L, T); if (uFresh < 1.0) o0 = mix(textureLod(uPast, vUv, 0.0), o0, uFresh); // a few pictures together hide the steps of the march; more would smear what drifts
      }`.replace('float steamAt', 'float softOne(vec3 p) { vec3 q = shadowUv(p); if (uShadowSet.z < 0.5 || any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0; return textureLod(uShadowMap, q.xy, 0.0).x > q.z + 0.002 ? 0.0 : 1.0; }\n      float steamAt'), { ...cam, uTime: 0, uPast: null, uFresh: 1, uSteam: new THREE.Vector4(), uDamp: borrowed(), uDampN: new THREE.Vector4(1, 1, 1, 1), uHaze: 0.013, uSteps: 26, uAirOn: 1, uEye: new THREE.Vector3(), uShadowMap: null, uShadowSpan: null, uShadowSet: null, uSun: 1, uSH: null, uTick: 0 }); this.pAO.u.uTick = this.pAO.material.uniforms.uTick = shared.uTick;
    for (const k of ['uShadowMap', 'uShadowSpan', 'uShadowSet', 'uSun', 'uSH', 'uTick']) this.pAir.u[k] = this.pAir.material.uniforms[k] = shared[k];
    this.pApply = new Pass('apply', DEPTH + /* glsl */`uniform sampler2D uSrc, uAO; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        o0 = vec4(c * m, z); }`, { ...cam, uSrc: null, uAO: null, uAOk: 0.75, uHalf: new THREE.Vector2() });
    // Pictures averaged over time. Each is drawn a fraction of a pixel aside and with another pattern of noise, so the mean is sharp and clean. What was there before is looked up where it was
    // (it moves with the camera), and may not lie outside what is there now, so nothing leaves a trail. After Karis 2014 and Salvi 2016; the sharp look-up is a Catmull-Rom curve in five looks (Jimenez 2016).
    this.pKeep = new Pass('keep', DEPTH + /* glsl */`uniform sampler2D uSrc, uWas; uniform mat4 uNow, uBefore; uniform vec2 uPx; uniform float uMix; uniform vec4 uStir; /* uStir: how much of each new picture counts where the drink moves, which the look-back knows nothing of; its level; how far out it reaches */
      vec3 pack(vec3 c) { c /= 1.0 + max(c.r, max(c.g, c.b)); return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); } vec3 unpack(vec3 y) { vec3 c = max(vec3(y.x + y.y - y.z, y.x + y.z, y.x - y.y - y.z), 0.0); return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.002); }
      vec4 sharp(vec2 uv) { vec2 p = uv / uPx, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w = w1 + w2, a = (c - 1.0) * uPx, b = (c + w2 / w) * uPx, d = (c + 2.0) * uPx; vec4 s = textureLod(uWas, b, 0.0) * w.x * w.y; float k = w.x * w.y;
        s += textureLod(uWas, vec2(b.x, a.y), 0.0) * w.x * w0.y; s += textureLod(uWas, vec2(a.x, b.y), 0.0) * w0.x * w.y; s += textureLod(uWas, vec2(d.x, b.y), 0.0) * w3.x * w.y; s += textureLod(uWas, vec2(b.x, d.y), 0.0) * w.x * w3.y; k += w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y; return max(s / k, 0.0); }
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); if (uMix >= 1.0) { o0 = c; return; } vec3 m = vec3(0.0), v = vec3(0.0), y0 = pack(c.rgb); float near = 1e9, last = 0.0; vec2 at = vUv; for (int i = 0; i < 9; i++) { vec2 u = vUv + vec2(i % 3 - 1, i / 3 - 1) * uPx; vec4 q = textureLod(uSrc, u, 0.0); vec3 y = pack(q.rgb); m += y; v += y * y; last = max(last, q.a); if (q.a < near) { near = q.a; at = u; } } m /= 9.0; v = sqrt(max(v / 9.0 - m * m, 0.0));
        vec4 P = vec4(viewPos(at, rawZ(at)), 1.0), a = uNow * P, b = uBefore * P; float part = uMix; if (uStir.x > part) { vec3 w = (uCam * P).xyz; if (length(w.xz) < uStir.z && w.y > uStir.y - 0.008 && w.y < uStir.y + 0.045) part = uStir.x; } vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w), was = vUv - go; float moved = length(go / uPx); if (any(greaterThan(abs(was - 0.5), vec2(0.5)))) { o0 = c; return; }
        vec4 h = sharp(was); vec3 y = pack(h.rgb), room = v * mix(1.4, 1.0, min(1.0, moved)) + 0.002, d = y - m, e = abs(d) / room; float over = max(e.x, max(e.y, e.z)); if (over > 1.0) y = m + d / over; /* towards the mean of what is there now */ o0 = vec4(unpack(mix(y, y0, part)), 1.0 / mix(1.0 / max(clamp(h.a, near, last), 1e-3), 1.0 / max(c.a, 1e-3), part)); /* 1 / depth averages to the share that each side of an edge has in the pixel */
      }`, { ...cam, uSrc: null, uWas: null, uNow: new THREE.Matrix4(), uBefore: new THREE.Matrix4(), uPx: new THREE.Vector2(), uMix: 1, uStir: new THREE.Vector4() });
    // Blur of what moves while the shutter is open (1/120 s, half of each picture's time, as film cameras have it). Drops, the rod, the jug and the stream are told to it as capsules on the screen with the way each end goes; the camera's own motion comes from the depth.
    this.pSweep = new Pass('sweep', DEPTH + IGN + /* glsl */`uniform sampler2D uSrc; uniform mat4 uNow, uBefore; uniform float uAspect, uShare; uniform vec2 uPx; uniform int uCount; uniform vec4 uEnds[${MOVERS}], uGo[${MOVERS}], uSize[${MOVERS}];
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); float phi = ign2(gl_FragCoord.xy); vec4 P = vec4(viewPos(vUv, rawZ(vUv)), 1.0), a = uNow * P, b = uBefore * P; vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w) * uShare; float far = length(go / uPx); if (far > 0.8) { vec4 s = vec4(0.0); for (int i = 0; i < 8; i++) s += textureLod(uSrc, clamp(vUv + go * ((float(i) + phi) / 8.0 - 0.5), uPx, 1.0 - uPx), 0.0); c = vec4(s.rgb / 8.0, c.a); }
        vec2 p = vec2(vUv.x * uAspect, vUv.y); for (int i = 0; i < uCount; i++) {
          vec2 A = uEnds[i].xy, l = uEnds[i].zw - A; float h = clamp(dot(p - A, l) / max(dot(l, l), 1e-9), 0.0, 1.0); vec2 v = mix(uGo[i].xy, uGo[i].zw, h), q = p - A - h * l; float s = clamp(dot(q, v) / max(dot(v, v), 1e-12), -0.5, 0.5); if (length(q - s * v) > uSize[i].x * 1.2) continue;
          vec3 on = vec3(0.0), off = vec3(0.0); float n = 0.0, z = mix(uSize[i].y, uSize[i].z, h); for (int j = 0; j < 12; j++) { vec2 u = p - v * ((float(j) + phi) / 12.0 - 0.5); vec4 t = textureLod(uSrc, vec2(u.x / uAspect, u.y), 0.0); if (abs(t.a - z) < uSize[i].w) { on += t.rgb; n += 1.0; } else off += t.rgb; }
          if (n < 0.5) continue; bool mine = abs(c.a - z) < uSize[i].w; vec3 back = !mine ? c.rgb : n < 11.5 ? off / (12.0 - n) : on / n; c = vec4(mix(back, on / n, n / 12.0), n > 6.0 ? z : c.a);
        }
        o0 = c;
      }`, { ...cam, uSrc: null, uNow: this.pKeep.u.uNow.value, uBefore: this.pKeep.u.uBefore.value, uAspect: 1, uShare: 0.5, uPx: new THREE.Vector2(), uCount: 0, uEnds: v4s(), uGo: v4s(), uSize: v4s() });
    // thin-lens blur: circle of confusion from the real focus distance and f-number
    const coc = 'uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }'; // x: scale, y: focus, z: limit in uv height
    this.pCoc = new Pass('coc', coc + /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec4 q[4]; float c[4], near = 0.0, far = -1.0; for (int i = 0; i < 4; i++) { q[i] = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); c[i] = coc(q[i].w); near = min(near, c[i]); far = max(far, c[i]); } float to = near < -0.0008 ? near : far, w = 0.0; bool away = near >= -0.0008 && far > 0.0008; if (away) for (int i = 0; i < 4; i++) if (c[i] > 0.0008) to = min(to, c[i]); vec3 s = vec3(0.0); // where an edge runs through, only what is blurred goes in: the sharp side is taken from the full picture. Of two things out of focus both count, or a thin far rim is there in one pixel and gone in the next
        for (int i = 0; i < 4; i++) { float k = (away ? step(0.0008, c[i]) + 1e-4 : exp(-abs(c[i] - to) * 2500.0)) / (1.0 + max(q[i].r, max(q[i].g, q[i].b)) * 0.25); s += q[i].rgb * k; w += k; } o0 = vec4(s / w, to); }`, { uSrc: null, uTexel: new THREE.Vector2(), uLens: new THREE.Vector4() });
    this.pBokeh = new Pass('bokeh', IGN + /* glsl */`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; /* the same pattern for every pixel: turned at random, a thin bright line came out as a comb */ float mine = abs(c.a); float reach = uMax, tall = float(textureSize(uSrc, 0).y), gap = 6.2832 * reach * tall * tall / uTaps / 1.7;
        for (float i = 1.0; i <= uTaps; i++) { float t = (i - 0.5) / uTaps, area = 2.0 * t, r = t * reach /* closer together near the middle, or a barely blurred bright rim grows hairs */, a = i * 2.39996323; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, max(0.0, 0.5 * log2(r * gap))); /* each look is as wide as the gap to the next, or a thin bright line shows once per look, as a row of hairs */ float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = area * min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += area * step(r, size); }
        o0 = vec4(s / w, clamp(fg / uTaps * 5.0, 0.0, 1.0)); /* a: how much of something nearer spreads over this spot */ }`, { uSrc: null, uAspect: 1, uMax: 0.02, uTaps: 56 });
    // The blurred colours reach one cell into what is sharp, so that beside an edge no sharp colour is mixed in
    this.pTent = new Pass('bokeh-smooth', /* glsl */`uniform sampler2D uSrc, uCoc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); float a = 0.0, w = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vUv + vec2(x, y) * uTexel; vec4 q = textureLod(uSrc, u, 0.0); float t = float((2 - abs(x)) * (2 - abs(y))), k = t * (0.01 + smoothstep(0.0004, 0.0020, abs(textureLod(uCoc, u, 0.0).a)) + q.a); s += q.rgb * k; w += k; a += q.a * t; } o0 = vec4(s / w, a / 16.0); }`, { uSrc: null, uCoc: null, uTexel: new THREE.Vector2() });
    this.pDown = new Pass('bloom-down', /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`, { uSrc: null, uTexel: new THREE.Vector2(), uFirst: 0 });
    this.pUp = new Pass('bloom-up', /* glsl */`uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }`, { uSrc: null, uTexel: new THREE.Vector2() }, { blending: THREE.CustomBlending });
    this.pFinal = new Pass('final', IGN + coc + /* glsl */`
      uniform sampler2D uSrc, uBokeh, uBloom, uAir; uniform highp sampler3D uLut; uniform vec4 uOn; uniform vec4 uOn2; uniform float uExposure, uSeed, uAspect; uniform vec2 uTexel;
      // Filmic tone curve in the AgX style: mix the channels a little, bend them, unmix. tools/fit-tone.py fitted these numbers to Blender's own AgX view (mean error 0.2 of 255).
      const float K[17] = float[17](0.00001, 0.00083, 0.00447, 0.01379, 0.03910, 0.08479, 0.15003, 0.24525, 0.38260, 0.55054, 0.69443, 0.80376, 0.88491, 0.94508, 0.99011, 1.02099, 1.02192);
      float bend(float x) { float t = clamp(x, 0.0, 1.0) * 16.0; int i = min(int(t), 15); float f = t - float(i), b = K[i], c = K[i + 1], a = i > 0 ? K[i - 1] : 2.0 * b - c, d = i < 15 ? K[i + 2] : 2.0 * c - b; return b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))); }
      vec3 filmic(vec3 v) {
        const mat3 A = mat3(0.735930, 0.081514, 0.069946, 0.209031, 0.810121, 0.126262, 0.055039, 0.108365, 0.803792), B = mat3(1.326814, -0.095331, -0.104852, -0.251724, 1.120458, -0.166260, -0.075091, -0.025127, 1.271112);
        v = (log2(max(A * v, 1e-9)) + 12.0) / 18.0; return clamp(B * vec3(bend(v.r), bend(v.g), bend(v.b)), 0.0, 1.0); // display-encoded
      }
      float chance(uint k) { uvec2 p = uvec2(gl_FragCoord.xy); uint h = p.x * 374761393u + p.y * 668265263u + (uint(uSeed) * 7u + k) * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; h = (h ^ (h >> 15)) * 2654435761u; return float(h ^ (h >> 16)) / 4294967295.0; }
      void main() {
        vec2 uv = vUv; vec4 s = textureLod(uSrc, uv, 0.0); vec3 c = s.rgb;
        if (uOn.x > 0.5) { vec4 b = textureLod(uBokeh, uv, 0.0); float lo = 1.0 / s.a, hi = lo, mid = lo; for (int i = 0; i < 4; i++) { float d = 1.0 / textureLod(uSrc, uv + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * uTexel, 0.0).a; lo = min(lo, d); hi = max(hi, d); } float far = smoothstep(0.0009, 0.0026, abs(coc(1.0 / lo))), near = smoothstep(0.0009, 0.0026, abs(coc(1.0 / hi))); /* a pixel on an edge is blurred by the share of it that is blurred, not all or nothing: that would leave a row of dots */
          c = mix(c, b.rgb, max(b.a, hi - lo > 0.02 * hi ? mix(far, near, (mid - lo) / (hi - lo)) : smoothstep(0.0009, 0.0026, abs(coc(s.a))))); }
        { vec4 a = textureLod(uAir, uv, 0.0); c = c * a.a + a.rgb; } /* steam hangs where the lens is focused: mixed in any earlier, it would be blurred along with the room behind it */
        if (uOn.y > 0.5) c += textureLod(uBloom, uv, 0.0).rgb * 0.024;
        c *= uExposure; vec2 q = (uv - 0.5) * vec2(uAspect, 1.0); if (uOn2.x > 0.5) c *= 1.0 / pow(1.0 + dot(q, q) * 0.30, 2.0);
        c = uOn.z > 0.5 ? filmic(c) : pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); if (uOn.w > 0.5) c = texture(uLut, c * (31.0 / 32.0) + 0.5 / 32.0).rgb;
        float g = chance(1u) + chance(2u) - 1.0; /* truly random: an ordered pattern shows as a weave */ c += g * (uOn2.y > 0.5 ? 0.013 * (1.0 - 0.6 * c.g) : 0.003); o0 = vec4(c, 1.0);
      }`, { uSrc: null, uBokeh: null, uBloom: null, uAir: null, uLens: this.pCoc.u.uLens.value, uLut: this.lut, uOn: new THREE.Vector4(1, 1, 1, 1), uOn2: new THREE.Vector4(1, 1, 0, 0), uExposure: 1, uSeed: 0, uAspect: 1, uTexel: new THREE.Vector2() });
  }
  resize(w, h) {
    for (const t of this.targets || []) t.dispose(); const hw = Math.max(1, w >> 1), hh = Math.max(1, h >> 1); this.w = w; this.h = h; this.hw = hw; this.hh = hh; this.ao = target(hw, hh); this.ao2 = target(hw, hh); this.air = target(hw, hh); this.air2 = target(hw, hh); this.airs = [target(hw, hh), target(hw, hh)]; this.main = target(w, h); this.kept = this.on.keep === false ? null : [target(w, h), target(w, h)]; this.count = 0; this.swept = this.on.keep === false ? null : target(w, h); this.coc = target(hw, hh, { mip: true }); this.bokeh = target(hw, hh); this.bokeh2 = target(hw, hh); this.mips = [];
    for (let i = 0, a = hw, b = hh; i < 6 && Math.min(a, b) > 6; i++, a >>= 1, b >>= 1) this.mips.push(target(a, b)); this.targets = [...(this.kept || []), ...(this.swept ? [this.swept] : []), this.ao, this.ao2, this.air, this.air2, ...this.airs, this.main, this.coc, this.bokeh, this.bokeh2, ...this.mips];
  }
  run(src, depth, camera, { time, steam = null, out = null, lens = null, movers = [], stir = null, taps = 56, airSteps = 26, slices = 3 }) {
    const r = this.renderer, on = this.on, asp = this.w / this.h; const nf = [camera.near, camera.far];
    for (const p of [this.pAO, this.pAir, this.pApply]) { p.u.uDepth.value = depth; p.u.uInvProj.value.copy(camera.projectionMatrixInverse); p.u.uCam.value.copy(camera.matrixWorld); p.u.uNF.value.set(...nf); }
    if (on.ao) { this.pAO.u.uTexel.value.set(1 / this.w, 1 / this.h); this.pAO.set({ uProjY: 0.5 / Math.tan(camera.fov * Math.PI / 360), uSlices: slices }).render(r, this.ao); this.pBlur.set({ uKeep: 260 }); this.pBlur.u.uStep.value.set(1 / this.hw, 0); this.pBlur.set({ uSrc: this.ao.texture }).render(r, this.ao2); this.pBlur.u.uStep.value.set(0, 1 / this.hh); this.pBlur.set({ uSrc: this.ao2.texture }).render(r, this.ao); }
    this.pAir.u.uEye.value.setFromMatrixPosition(camera.matrixWorld); { const a = this.pAir.u; a.uSteam.value.w = 0; if (steam && on.steam !== false) { a.uSteam.value.set(steam.level, steam.warm, steam.room, 1); a.uDampN.value.fromArray(steam.size); } } this.pAir.set({ uTime: time, uAirOn: on.fog ? 1 : 0, uSteps: airSteps, uPast: this.airs[0].texture, uFresh: on.keep && lens && this.count ? (this.shift > 0.5 ? 0.75 : 0.4) : 1 }).render(r, this.airs[1]); this.airs.reverse(); this.pBlur.set({ uKeep: 0, uSrc: this.airs[0].texture }); this.pBlur.u.uStep.value.set(0.75 / this.hw, 0); this.pBlur.render(r, this.air2); this.pBlur.u.uStep.value.set(0, 0.75 / this.hh); this.pBlur.set({ uSrc: this.air2.texture }).render(r, this.air);
    this.pApply.u.uHalf.value.set(1 / this.hw, 1 / this.hh); this.pApply.set({ uSrc: src, uAO: this.ao.texture, uAOk: on.ao ? 0.75 : 0 }).render(r, this.main); let pic = this.main;
    if (on.keep && this.kept && lens) {
      const now = this.now ||= new THREE.Matrix4(), was = this.was ||= new THREE.Matrix4(), K = this.pKeep.u, v = this.spot ||= new THREE.Vector3(); now.multiplyMatrices(lens, camera.matrixWorldInverse); if (!this.count) was.copy(now); K.uNow.value.copy(lens); K.uBefore.value.multiplyMatrices(was, camera.matrixWorld); for (const p of [this.pKeep, this.pSweep]) { p.u.uDepth.value = depth; p.u.uInvProj.value.copy(camera.projectionMatrixInverse); p.u.uNF.value.set(...nf); p.u.uPx.value.set(1 / this.w, 1 / this.h); }
      K.uCam.value.copy(camera.matrixWorld); K.uStir.value.set(...(stir || [0, 0, 0]), 0); this.pKeep.set({ uSrc: pic.texture, uWas: this.kept[0].texture, uMix: Math.max(1 / (this.count + 1), 0.07) }).render(r, this.kept[1]); this.kept.reverse(); pic = this.kept[0]; this.count++; v.set(0, LIQUID_Y, 0).applyMatrix4(now); const x = v.x, y = v.y; v.set(0, LIQUID_Y, 0).applyMatrix4(was); const far = 0.25 * Math.hypot((x - v.x) * this.w, (y - v.y) * this.h); was.copy(now); this.shift = far;
      if (movers.length || far > 0.5) { const q = this.pSweep.u, n = Math.min(MOVERS, movers.length), side = asp; for (let i = 0; i < n; i++) { const m = movers[i], at = (p, d) => { v.set(p[0] + d[0] * SHUTTER, p[1] + d[1] * SHUTTER, p[2] + d[2] * SHUTTER).applyMatrix4(now); return [(v.x * 0.5 + 0.5) * side, v.y * 0.5 + 0.5]; }, none = [0, 0, 0], deep = (p) => -v.set(...p).applyMatrix4(camera.matrixWorldInverse).z, a = at(m.a, none), b = at(m.b, none), a1 = at(m.a, m.va), b1 = at(m.b, m.vb), za = deep(m.a), zb = deep(m.b); q.uEnds.value[i].set(...a, ...b); q.uGo.value[i].set(a1[0] - a[0], a1[1] - a[1], b1[0] - b[0], b1[1] - b[1]); q.uSize.value[i].set(m.r * lens.elements[5] / 2 / Math.max(0.03, Math.min(za, zb)), za, zb, m.r * 1.6 + 0.002); }
        this.pSweep.set({ uSrc: pic.texture, uAspect: asp, uCount: n }).render(r, this.swept); pic = this.swept; }
    }
    if (on.dof) { // 24 mm sensor height; blur circle as a share of picture height
      const f = 0.012 / Math.tan(camera.fov * Math.PI / 360), k = f * f / (this.aperture * Math.max(0.02, this.focus - f)) / 0.024 * 0.5; const lim = 0.021; this.pCoc.u.uLens.value.set(k, this.focus, lim, 0); this.pCoc.u.uTexel.value.set(1 / this.w, 1 / this.h); this.pCoc.set({ uSrc: pic.texture }).render(r, this.coc); this.pBokeh.set({ uSrc: this.coc.texture, uAspect: asp, uMax: lim, uTaps: taps }).render(r, this.bokeh2); this.pTent.u.uTexel.value.set(1 / this.hw, 1 / this.hh); this.pTent.set({ uSrc: this.bokeh2.texture, uCoc: this.coc.texture }).render(r, this.bokeh);
    }
    if (on.bloom) { let s = pic; this.mips.forEach((m, i) => { this.pDown.u.uTexel.value.set(1 / s.width, 1 / s.height); this.pDown.set({ uSrc: s.texture, uFirst: i ? 0 : 1 }).render(r, m); s = m; }); for (let i = this.mips.length - 1; i > 0; i--) { this.pUp.u.uTexel.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.pUp.set({ uSrc: this.mips[i].texture }).render(r, this.mips[i - 1]); } }
    const u = this.pFinal.u; u.uOn.value.set(on.dof ? 1 : 0, on.bloom ? 1 : 0, on.tone ? 1 : 0, on.grade ? 1 : 0); u.uOn2.value.set(on.grain ? 1 : 0, on.grain ? 1 : 0, 0, 0); this.pFinal.u.uTexel.value.set(1 / this.w, 1 / this.h); this.pFinal.set({ uSrc: pic.texture, uBokeh: this.bokeh.texture, uBloom: this.mips[0].texture, uAir: this.air.texture, uExposure: this.exposure, uSeed: on.grain ? (time * 60) % 64 | 0 : 0, uAspect: asp }).render(r, out); r.setRenderTarget(null);
  }
}

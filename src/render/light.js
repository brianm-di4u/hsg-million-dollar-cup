// Sunlight through a window: direction, the frame's shadow, a contact-hardening soft shadow map, and photon caustics.
import * as THREE from 'three';
import VIEWS from './views.json';
export { VIEWS };
const rad = Math.PI / 180, S = VIEWS.sun, W = VIEWS.window, az = S.azimuth * rad, el = S.elevation * rad;
export const SUN_DIR = new THREE.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
export const SUN_X = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az));
export const SUN_Y = new THREE.Vector3().crossVectors(SUN_X, SUN_DIR); if (SUN_Y.y < 0) SUN_Y.negate();
export const SUN_COLOR = new THREE.Vector3(...S.color).multiplyScalar(S.irradiance);
const f = (x) => { const s = String(+(+x).toFixed(6)); return /[.e]/.test(s) ? s : s + '.0'; }, v3 = (v) => `vec3(${f(v.x)}, ${f(v.y)}, ${f(v.z)})`;

/** The window the sun shines through, as seen from the cup in direction d: x the panes, y the frame around and between them. It is 1.7 m away. */
export const WINDOW_GLSL = /* glsl */`vec2 windowSeen(vec3 d) {
  float k = dot(d, ${v3(SUN_DIR)}); if (k < 0.3) return vec2(0.0); vec2 q = vec2(dot(d, ${v3(SUN_X)}), dot(d, ${v3(SUN_Y)})) * 1.7 / k; const float b = 0.004, f = 0.055;
  vec2 lo = vec2(${f(W.s[0])}, ${f(W.t[0])}), hi = vec2(${f(W.s[1])}, ${f(W.t[1])}), i = smoothstep(lo - b, lo + b, q) * (1.0 - smoothstep(hi - b, hi + b, q)), o = smoothstep(lo - f - b, lo - f + b, q) * (1.0 - smoothstep(hi + f - b, hi + f + b, q)); float a = i.x * i.y;
  ${W.bars.map((c) => `a *= smoothstep(${f(W.half)} - b, ${f(W.half)} + b, abs(q.x - ${f(c)}));`).join(' ')} ${W.rails.map((c) => `a *= smoothstep(${f(W.half)} - b, ${f(W.half)} + b, abs(q.y - ${f(c)}));`).join(' ')} return vec2(a, o.x * o.y); }`;

/** GLSL shared by every lit surface. sunAt(p, n) is the share of the sun that reaches a point, with a soft edge that widens with distance. */
export const SUN_GLSL = /* glsl */`
const vec3 SUN_DIR = ${v3(SUN_DIR)}; const vec3 SUN_X = ${v3(SUN_X)}; const vec3 SUN_Y = ${v3(SUN_Y)}; const vec3 SUN_E = ${v3(SUN_COLOR)};
uniform highp sampler2D uShadowMap; uniform vec4 uShadowSpan; uniform vec4 uShadowSet; uniform float uSun; uniform vec4 uDish; /* the saucer: how much light it throws back, taken over its whole top; w: which one (see M.saucer) */
// the window frame is 1.7 m away, so its shadow has a soft edge about 1.5 cm wide
float windowLight(vec3 p) {
  vec2 q = vec2(dot(p, SUN_X), dot(p, SUN_Y)); const float b = 0.015;
  float a = smoothstep(${f(W.s[0])} - b, ${f(W.s[0])} + b, q.x) * (1.0 - smoothstep(${f(W.s[1])} - b, ${f(W.s[1])} + b, q.x)) * smoothstep(${f(W.t[0])} - b, ${f(W.t[0])} + b, q.y) * (1.0 - smoothstep(${f(W.t[1])} - b, ${f(W.t[1])} + b, q.y));
  ${W.bars.map((c) => `a *= 1.0 - (smoothstep(${f(c - W.half)} - b, ${f(c - W.half)} + b, q.x) - smoothstep(${f(c + W.half)} - b, ${f(c + W.half)} + b, q.x));`).join('\n  ')}
  ${W.rails.map((c) => `a *= 1.0 - (smoothstep(${f(c - W.half)} - b, ${f(c - W.half)} + b, q.y) - smoothstep(${f(c + W.half)} - b, ${f(c + W.half)} + b, q.y));`).join('\n  ')}
  return a;
}
uniform float uTick; // another pattern for every picture, where pictures are averaged over time (Post.pKeep)
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p + 5.588238 * uTick, vec2(0.06711056, 0.00583715)))); }
vec2 spiral(float i, float n, float phi) { float t = i * 2.39996323 + phi; return sqrt((i + 0.5) / n) * vec2(cos(t), sin(t)); }
// uShadowSpan: xy centre, z half width (m), w texel (m). uShadowSet: x taps, y tangent of the sun's radius, z on, w hard
vec3 shadowUv(vec3 p) { return vec3((vec2(dot(p, SUN_X), dot(p, SUN_Y)) - uShadowSpan.xy) / (2.0 * uShadowSpan.z) + 0.5, dot(p, SUN_DIR)); }
float softShadow(vec3 p, vec3 n, float phi) {
  if (uShadowSet.z < 0.5) return 1.0;
  vec3 q = shadowUv(p + n * (uShadowSpan.w * 1.4 + 0.0002)); if (any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0;
  float bias = 0.00035 + uShadowSpan.w * 1.2, k = 1.0 / (2.0 * uShadowSpan.z), taps = uShadowSet.x;
  if (uShadowSet.w > 0.5) return textureLod(uShadowMap, q.xy, 0.0).x > q.z + bias ? 0.0 : 1.0;
  // find what blocks the light nearby; the gap between blocker and surface sets the width of the penumbra
  float sum = 0.0, cnt = 0.0, look = uShadowSet.y * 0.32;
  for (float i = 0.0; i < 12.0; i++) { float d = textureLod(uShadowMap, q.xy + spiral(i, 12.0, phi) * look * k, 0.0).x - q.z; if (d > bias) { sum += d; cnt++; } }
  if (cnt < 0.5) return 1.0;
  float w = max(uShadowSet.y * sum / cnt, uShadowSpan.w * 2.0), lit = 0.0;
  for (float i = 0.0; i < taps; i++) { vec2 o = spiral(i, taps, phi) * w; lit += 1.0 - smoothstep(0.0, uShadowSpan.w * 1.5 + w * 0.25, textureLod(uShadowMap, q.xy + o * k, 0.0).x - q.z - bias - length(o) * 0.9); }
  return lit / taps;
}
`;

/** Depth of the scene as the sun sees it. Height towards the sun is stored directly, in metres. */
export class SunShadow {
  constructor(renderer, size, swayGlsl) {
    this.renderer = renderer; this.half = 0.30; this.center = new THREE.Vector2(0.01, 0.055);
    this.rt = new THREE.WebGLRenderTarget(size, size, { type: renderer.extensions.get('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.uniforms = { uShadowMap: { value: this.rt.texture }, uShadowSpan: { value: new THREE.Vector4(this.center.x, this.center.y, this.half, 2 * this.half / size) }, uShadowSet: { value: new THREE.Vector4(18, Math.tan(0.5 * S.angle * rad), 1, 0) }, uSun: { value: 1 } };
    const c = this.camera = new THREE.OrthographicCamera(-this.half, this.half, this.half, -this.half, 0.1, 3); const mid = SUN_X.clone().multiplyScalar(this.center.x).addScaledVector(SUN_Y, this.center.y);
    const m = new THREE.Matrix4().makeBasis(SUN_X, SUN_Y, new THREE.Vector3().crossVectors(SUN_X, SUN_Y)); this.flip = new THREE.Vector3().crossVectors(SUN_X, SUN_Y).dot(SUN_DIR) < 0;
    if (this.flip) { m.makeBasis(SUN_X.clone().negate(), SUN_Y, SUN_DIR); c.left = this.half; c.right = -this.half; }
    c.quaternion.setFromRotationMatrix(m); c.position.copy(mid).addScaledVector(SUN_DIR, 1.5); c.updateProjectionMatrix(); c.updateMatrixWorld();
    this.material = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uSunDir: { value: SUN_DIR }, uTime: { value: 0 }, uWind: { value: 1 } }, fragmentShader: 'varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }',
      vertexShader: `varying float vH; attribute float aBend; uniform vec3 uSunDir; uniform float uTime, uWind; ${swayGlsl}
      void main() { vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      p = modelMatrix * p; p.xyz += sway(p.xyz, aBend, uTime) * uWind; vH = dot(p.xyz, uSunDir); gl_Position = projectionMatrix * viewMatrix * p; }` });
    this.material.defaultAttributeValues.aBend = [0];
  }
  /** Draws every object on `layer`, then `own`: a scene whose shapes bring their own height material. */
  render(scene, layer, own) {
    const r = this.renderer, was = scene.overrideMaterial, bg = scene.background, env = scene.environment; this.camera.layers.set(layer); scene.overrideMaterial = this.material; scene.background = null; scene.environment = null;
    r.setRenderTarget(this.rt); const gl = r.getContext(), a = r.autoClear; r.state.buffers.depth.setMask(true); r.state.buffers.color.setMask(true); gl.clearBufferfv(gl.COLOR, 0, [-9, 0, 0, 1]); gl.clearBufferfv(gl.DEPTH, 0, [1]); r.autoClear = false; r.render(scene, this.camera); scene.overrideMaterial = was; if (own) { this.camera.layers.enableAll(); r.render(own, this.camera); } r.autoClear = a; scene.background = bg; scene.environment = env; r.setRenderTarget(null);
  }
}

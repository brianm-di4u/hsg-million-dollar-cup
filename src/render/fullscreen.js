// Small helper for GPU passes that run through three.js, so that three keeps track of all WebGL state.
import * as THREE from 'three';
const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
export const VERT = /* glsl */`
in vec3 position; out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
export const HEAD = /* glsl */`precision highp float; precision highp int; precision highp sampler2D; uniform float uDither;
// GPUs round down when they store half floats, which would quietly drain mass and energy a little at every step.
// store() rounds to a representable value up or down at random, so the average stays right.
vec4 store(vec4 v) {
  // The gap between neighbouring half floats comes straight from the exponent bits. exp2 and log2 are allowed to
  // be off by a hair, and then every stored value lands just below a half float and loses a whole step: about 3% a second.
  uvec4 e = (floatBitsToUint(max(abs(v), vec4(6.2e-5))) & 0x7f800000u) - 0x05000000u; vec4 ulp = uintBitsToFloat(e), inv = uintBitsToFloat(0x7f000000u - e); vec3 p = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973) + uDither); p += dot(p, p.yzx + 33.33);
  return floor(v * inv + fract((p.xxyx + p.yzzz) * p.zyxy)) * ulp;
}
`;
/** Shared by every pass; the simulation changes it each step. */
export const dither = { value: 0 };

const live = new Set();
/** A scene that holds every pass, so three.js can compile them all at once. */
export const everyPass = () => { const s = new THREE.Scene(); for (const p of live) s.add(new THREE.Mesh(tri, p.material)); return s; };

export class Pass {
  constructor(name, frag, uniforms = {}, { blending = null, outputs = 1, defines = {} } = {}) {
    const outs = outputs === 1 ? 'layout(location = 0) out vec4 o0;\n' : Array.from({ length: outputs }, (_, i) => `layout(location = ${i}) out vec4 o${i};\n`).join('');
    this.u = {}; for (const k in uniforms) this.u[k] = { value: uniforms[k] }; this.u.uDither = dither;
    this.material = new THREE.RawShaderMaterial({
      name, glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;\n' + VERT, fragmentShader: HEAD + outs + 'in vec2 vUv;\n' + frag,
      uniforms: this.u, defines, depthTest: false, depthWrite: false, blending: blending || THREE.NoBlending, transparent: !!blending
    });
    if (blending === THREE.CustomBlending) { this.material.blendSrc = THREE.OneFactor; this.material.blendDst = THREE.OneFactor; this.material.blendEquation = THREE.AddEquation; }
    this.mesh = new THREE.Mesh(tri, this.material); this.mesh.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.scene.matrixWorldAutoUpdate = false; live.add(this);
  }
  set(values) { for (const k in values) { const u = this.u[k]; if (!u) throw new Error(`${this.material.name}: no uniform ${k}`); const v = values[k]; u.value = v; } return this; }
  /** Without a target it draws into the one that is set. */
  render(renderer, target) {
    const auto = renderer.autoClear; renderer.autoClear = false;
    if (target !== undefined) renderer.setRenderTarget(target); renderer.render(this.scene, cam); renderer.autoClear = auto;
  }
  dispose() { this.material.dispose(); live.delete(this); }
}

export function target(w, h, { type = THREE.HalfFloatType, format = THREE.RGBAFormat, filter = THREE.LinearFilter, count = 1, wrap = THREE.ClampToEdgeWrapping, mip = false } = {}) {
  return new THREE.WebGLRenderTarget(w, h, {
    type, format, magFilter: filter, minFilter: mip ? THREE.LinearMipmapLinearFilter : filter, wrapS: wrap, wrapT: wrap, depthBuffer: false, stencilBuffer: false, generateMipmaps: mip, count, colorSpace: THREE.NoColorSpace
  });
}
export class PingPong {
  constructor(w, h, o) { this.r = target(w, h, o); this.w = target(w, h, o); }
  swap() { const t = this.r; this.r = this.w; this.w = t; }
  get tex() { return this.r.texture; }
  clear(renderer) { for (const t of [this.r, this.w]) { renderer.setRenderTarget(t); renderer.setClearColor(0, 0); renderer.clear(true, false, false); } }
  dispose() { this.r.dispose(); this.w.dispose(); }
}
/** A texture that the liquid's own WebGL layer made, for three.js to read. */
export const borrowed = () => { const t = new THREE.ExternalTexture(); t.colorSpace = THREE.NoColorSpace; return t; };

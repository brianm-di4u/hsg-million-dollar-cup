// The room: one CC0 photograph gives the light, the reflections and the background.
import * as THREE from 'three';
import { Pass, target } from './fullscreen.js';

const DECODE = 'vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; o0 = vec4(c / max(1.0 - max(c.r, max(c.g, c.b)), 0.012), 1.0);';
/** Irradiance as nine spherical-harmonic colors, integrated from a small copy of the picture. */
export function shFromImage(img, wood) {
  const W = 128, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data;
  const sh = Array.from({ length: 9 }, () => [0, 0, 0]);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const th = Math.PI * (j + 0.5) / H, ph = ((i + 0.5) / W - 0.5) * 2 * Math.PI, X = Math.sin(th) * Math.cos(ph), Y = Math.cos(th), Z = Math.sin(th) * Math.sin(ph), dw = Math.sin(th) * (Math.PI / H) * (2 * Math.PI / W);
    const low = wood && Y < 0, o = (j * W + i) * 4, e = low ? wood : [d[o], d[o + 1], d[o + 2]].map((v) => (v / 255) ** 2), k = low ? 1 : 1 / Math.max(1 - Math.max(...e), 0.012), b = [0.282095, 0.488603 * Y, 0.488603 * Z, 0.488603 * X, 1.092548 * X * Y, 1.092548 * Y * Z, 0.315392 * (3 * Z * Z - 1), 1.092548 * X * Z, 0.546274 * (X * X - Y * Y)];
    for (let q = 0; q < 9; q++) for (let r = 0; r < 3; r++) sh[q][r] += e[r] * k * b[q] * dw;
  }
  // convolve with the cosine lobe and fold the basis constants in, so the shader only needs multiply-adds
  const A = [Math.PI, 2.094395, 2.094395, 2.094395, 0.785398, 0.785398, 0.785398, 0.785398, 0.785398], B = [0.282095, 0.488603, 0.488603, 0.488603, 1.092548, 1.092548, 0.315392, 1.092548, 0.546274];
  return sh.map((v, q) => new THREE.Vector3(...v).multiplyScalar(A[q] * B[q]));
}
export const SH_GLSL = /* glsl */`
uniform vec3 uSH[9];
vec3 skyIrradiance(vec3 n) { return max(vec3(0.0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3.0 * n.z * n.z - 1.0) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }`;
export const ROOM_GLSL = /* glsl */`
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }`;

/** Light the wood throws back up. Surfaces that face down see the table, not the floor of the photographed room. */
const WOOD = [0.140, 0.075, 0.040], SUNLIT = [3.38, 2.70, 1.98];
export function makeRoom(renderer, img, small) {
  const t = new THREE.Texture(img); t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  const rt = target(img.width, img.height, { mip: true, wrap: THREE.RepeatWrapping }); rt.texture.wrapT = THREE.ClampToEdgeWrapping; rt.texture.mapping = THREE.EquirectangularReflectionMapping;
  const p = new Pass('room-decode', 'uniform sampler2D uSrc; void main() {' + DECODE + '}', { uSrc: t }); p.render(renderer, rt); renderer.setRenderTarget(null); p.dispose(); t.dispose();
  const sky = shFromImage(small || img), up = [0, 1, 2].map((c) => { const k = (v) => v.getComponent(c); return k(sky[0]) + k(sky[1]) - k(sky[6]) - k(sky[8]); }), wood = up.map((e, c) => WOOD[c] * (e + SUNLIT[c]) / Math.PI);
  const half = target(1024, 512, { wrap: THREE.RepeatWrapping }); half.texture.wrapT = THREE.ClampToEdgeWrapping; half.texture.mapping = THREE.EquirectangularReflectionMapping; const q = new Pass('room-over-table', 'uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }', { uSrc: rt.texture, uWood: new THREE.Vector3(...wood) }); q.render(renderer, half); renderer.setRenderTarget(null); q.dispose();
  const g = new THREE.PMREMGenerator(renderer), ck = renderer.debug.checkShaderErrors; renderer.debug.checkShaderErrors = false; const env = g.fromEquirectangular(half.texture); renderer.debug.checkShaderErrors = ck; g.dispose(); // three.js's own filter shaders make the Windows compiler print harmless rounding notes half.dispose();
  return { texture: rt.texture, env: env.texture, sh: shFromImage(small || img, wood), dispose() { rt.dispose(); env.dispose(); } };
}

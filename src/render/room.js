// The room: one CC0 photograph gives the light, the reflections and the background.
import * as THREE from 'three';
import { Pass, target } from './fullscreen.js';
import { SUN_DIR, SUN_X, SUN_Y, WINDOW_GLSL } from './light.js';

// The photograph has a wall where the sun comes from. The window whose bars fall on the table goes in there, with hazy sky behind it, so that everything shiny mirrors the light that it is lit by
// Outside there is a tree with the sun beside it, and a hedge below. It is far away, so it takes no sun from the table
const OUTDOORS = `float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec3 outdoors(vec3 d, float off) { vec2 q = vec2(dot(d, SX), dot(d, SY)) / max(0.05, dot(d, SZ)) * 57.3; /* degrees from the sun, to the right and up */ float big = n2(q * 0.16 + 3.0) + 0.5 * n2(q * 0.37 + 9.0), leaf = n2(q * 0.95) * 0.5 + n2(q * 2.1 + 5.0) * 0.32 + n2(q * 4.6 + 1.0) * 0.18, tree = 0.62 * q.x + 0.78 * q.y - 6.5 + 7.0 * (big - 0.75), hedge = -q.y - 9.5 + 3.0 * (big - 0.75), t = max(tree, hedge);
  float shut = smoothstep(-3.0, 5.0, t + 9.0 * (leaf - 0.5)); vec3 sky = vec3(0.94, 1.0, 1.08) + vec3(1.0, 0.92, 0.80) * 2.4 * exp(-off / 0.11), green = mix(vec3(0.045, 0.060, 0.022), vec3(0.30, 0.36, 0.10), leaf * leaf * 1.5 * exp(-max(t, 0.0) * 0.06)); return mix(sky, green, shut); }`;
const DECODE = `vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; c /= max(1.0 - max(c.r, max(c.g, c.b)), 0.012); float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)); vec2 w = windowSeen(d) * step(0.001, uSky);
  float off = acos(clamp(dot(d, vec3(${SUN_DIR.toArray().map((v) => v.toFixed(6)).join(', ')})), -1.0, 1.0)); c = mix(mix(c, vec3(0.250, 0.228, 0.195), w.y) /* white-painted wood in the light of the room */, outdoors(d, off) * uSky, w.x); o0 = vec4(c, 1.0);`;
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
const float CARD_E = 1.3;
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }
/** The room as the lens gathers it from one point of a mirror: it takes in a small cone of directions (ang: half its width), and what is far away blurs while the mirror itself is sharp. */
vec3 roomLens(vec3 d, float lod, float ang) {
  float px = ang * float(textureSize(uRoom, 0).x) * 0.15915494; vec3 one = room(d, lod); bool wide = px > 0.3 && exp2(lod) < 2.5 * px; if (wide) { vec3 a = normalize(vec3(-d.z, 0.0, d.x) + vec3(1e-5, 0.0, 0.0)), b = cross(d, a), c = vec3(0.0); lod = max(lod, log2(max(1.0, px * 0.62)));
  for (int i = 0; i < 8; i++) { float t = float(i) * 0.7853982, r = (i & 1) == 0 ? 0.42 : 0.86; c += room(normalize(d + ang * r * (cos(t) * a + sin(t) * b)), lod) * ((i & 1) == 0 ? 0.42 : 0.58); } one = c * 0.25; } return one;
}
/** A white card stands in front of the glass cup, just out of the picture, as a food photographer would place it: without it the side that faces the camera only sees the dark of the room. xyz: light on a surface facing n. */
const vec3 CARD = vec3(0.330, 0.270, 0.905); vec3 cardLight(vec3 n) { float k = max(0.0, (dot(n, CARD) + 0.25) / 1.25); return vec3(1.0, 0.975, 0.93) * CARD_E * k * k; }
vec3 cardSeen(vec3 d) { float k = dot(d, CARD); if (k < 0.3) return vec3(0.0); vec3 a = normalize(vec3(CARD.z, 0.0, -CARD.x)), b = cross(CARD, a); vec2 q = abs(vec2(dot(d, a), dot(d, b)) / k); vec2 s = 1.0 - smoothstep(vec2(0.36, 0.26), vec2(0.42, 0.32), q); return vec3(1.0, 0.975, 0.93) * CARD_E * 1.1 * s.x * s.y; }`;

/** Light the wood throws back up. Surfaces that face down see the table, not the floor of the photographed room. */
const WOOD = [0.140, 0.075, 0.040], SUNLIT = [3.38, 2.70, 1.98];
export function makeRoom(renderer, img, small, window_ = 1.55) {
  const t = new THREE.Texture(img); t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  const rt = target(img.width, img.height, { mip: true, wrap: THREE.RepeatWrapping }); rt.texture.wrapT = THREE.ClampToEdgeWrapping; rt.texture.mapping = THREE.EquirectangularReflectionMapping;
  const p = new Pass('room-decode', 'uniform sampler2D uSrc; uniform float uSky; ' + WINDOW_GLSL + OUTDOORS.replace(/S([XYZ])\b/g, (m, k) => { const v = { X: SUN_X, Y: SUN_Y, Z: SUN_DIR }[k]; return `vec3(${v.toArray().map((q) => q.toFixed(6)).join(', ')})`; }) + ' void main() {' + DECODE + '}', { uSrc: t, uSky: window_ }); p.render(renderer, rt); renderer.setRenderTarget(null); p.dispose(); t.dispose();
  const sky = shFromImage(small || img), up = [0, 1, 2].map((c) => { const k = (v) => v.getComponent(c); return k(sky[0]) + k(sky[1]) - k(sky[6]) - k(sky[8]); }), wood = up.map((e, c) => WOOD[c] * (e + SUNLIT[c]) / Math.PI);
  const half = target(1024, 512, { wrap: THREE.RepeatWrapping }); half.texture.wrapT = THREE.ClampToEdgeWrapping; half.texture.mapping = THREE.EquirectangularReflectionMapping; const q = new Pass('room-over-table', 'uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }', { uSrc: rt.texture, uWood: new THREE.Vector3(...wood) }); q.render(renderer, half); renderer.setRenderTarget(null); q.dispose();
  const g = new THREE.PMREMGenerator(renderer), ck = renderer.debug.checkShaderErrors; renderer.debug.checkShaderErrors = false; const env = g.fromEquirectangular(half.texture); renderer.debug.checkShaderErrors = ck; g.dispose(); // three.js's own filter shaders make the Windows compiler print harmless rounding notes 
  half.dispose();
  return { texture: rt.texture, env: env.texture, sh: shFromImage(small || img, wood), dispose() { rt.dispose(); env.dispose(); } };
}

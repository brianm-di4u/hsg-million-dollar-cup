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
/** What a mist of small drops sends on along d out of the light of the whole room (g: how far forward they scatter it): brighter before a window than before a wall. */
export const GLOW_GLSL = /* glsl */`vec3 roomGlow(vec3 d, float g) { vec3 a = uSH[0] * 0.31831, b = (uSH[1] * d.y + uSH[2] * d.z + uSH[3] * d.x) * 0.477465, c = (uSH[4] * d.x * d.y + uSH[5] * d.y * d.z + uSH[6] * (3.0 * d.z * d.z - 1.0) + uSH[7] * d.x * d.z + uSH[8] * (d.x * d.x - d.y * d.y)) * 1.273240; return max(0.2 * a, a + g * b + g * g * c); }`;
export const ROOM_GLSL = /* glsl */`
uniform float uCard; // 1: the white card stands there
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }
/** The room as the lens gathers it from one point of a mirror: it takes in a small cone of directions (ang: half its width), and what is far away blurs while the mirror itself is sharp. */
vec3 roomLens(vec3 d, float lod, float ang) {
  float px = ang * float(textureSize(uRoom, 0).x) * 0.15915494; vec3 one = room(d, lod); bool wide = px > 0.3 && exp2(lod) < 2.5 * px; if (wide) { vec3 a = normalize(vec3(-d.z, 0.0, d.x) + vec3(1e-5, 0.0, 0.0)), b = cross(d, a), c = vec3(0.0); lod = max(lod, log2(max(1.0, px * 0.62)));
  for (int i = 0; i < 8; i++) { float t = float(i) * 0.7853982, r = (i & 1) == 0 ? 0.42 : 0.86; c += room(normalize(d + ang * r * (cos(t) * a + sin(t) * b)), lod) * ((i & 1) == 0 ? 0.42 : 0.58); } one = c * 0.25; } return one;
}
/** A white card stands in front of the glass cup, just out of the picture, as a food photographer would place it: without it the side that faces the camera only sees the dark of the room. xyz: light on a surface facing n. */
const vec3 CARD = vec3(0.330, 0.270, 0.905); vec3 cardLight(vec3 n) { float k = max(0.0, (dot(n, CARD) + 0.54) / 1.54); return vec3(1.03, 1.0, 0.95) * 1.69 * uCard * k * smoothstep(0.0, 0.4, k); } // what gets into the drink through the side of the glass: read off an exact render, where the glass spreads it further round than a bare surface would see
vec3 cardSeen(vec3 d) { float k = dot(d, CARD); if (k < 0.3) return vec3(0.0); vec3 a = normalize(vec3(CARD.z, 0.0, -CARD.x)), b = cross(CARD, a); vec2 q = abs(vec2(dot(d, a), dot(d, b)) / k); vec2 s = 1.0 - smoothstep(vec2(0.36, 0.26), vec2(0.42, 0.32), q); return vec3(1.0, 0.975, 0.93) * 3.3 * uCard * s.x * s.y; }`;

/** The table, saucer, napkin and beans as seen from straight above (stage.js draws it): what glass mirrors and bends of them. xz: where, width: how many metres of it one pixel shows. w: 0 past the edge of that picture. */
export const FROM_ABOVE = /* glsl */`
uniform sampler2D uAbove; uniform vec4 uAboveAt; // centre x and z, 1 / its width in metres, its pixels
vec4 fromAbove(vec2 xz, float width) { vec2 u = vec2(xz.x - uAboveAt.x, uAboveAt.y - xz.y) * uAboveAt.z + 0.5, e = min(u, 1.0 - u); return vec4(textureLod(uAbove, u, log2(max(1.0, width * uAboveAt.z * uAboveAt.w))).rgb, smoothstep(0.0, 0.04, min(e.x, e.y))); }`;
export const ABOVE_GLSL = FROM_ABOVE + /* glsl */`
uniform vec4 uLain; uniform vec3 uLainUp; // the rod while it lies on the saucer's edge: its tip, w: 1 if it does, and the way it points
/** The brass rod as a ray from w along d meets it before len, spreading by ang radians. It lies well above the saucer and the table, so a picture of them from above cannot hold it. */
vec3 rodLying(vec3 w, vec3 d, float len, float ang, vec3 behind) {
  if (uLain.w < 0.5) return behind; vec3 o = w - uLain.xyz; float td = dot(d, uLainUp), od = dot(o, uLainUp); vec3 a = d - td * uLainUp, b = o - od * uLainUp; float s = -dot(a, b) / max(dot(a, a), 1e-5), h = od + td * s, k = clamp(h, 0.0036, 0.1272);
  vec3 c = uLain.xyz + uLainUp * k, g; if (h != k) s = -dot(d, w - c); if (s <= 0.0 || s > len) return behind; g = w + d * s - c; float R = max(0.0019, sqrt(max(max(1.296e-5 - (k - 0.0036) * (k - 0.0036), 1.6e-5 - (k - 0.1272) * (k - 0.1272)), 0.0))), q = length(g), px = max(1e-5, ang * s), cover = clamp((min(q + 0.5 * px, R) - max(q - 0.5 * px, -R)) / px, 0.0, 1.0); if (cover <= 0.0) return behind;
  vec3 n = normalize(g - d * sqrt(max(0.0, R * R - q * q))); if (h == k) n = normalize(n - dot(n, uLainUp) * uLainUp); vec3 r = reflect(d, n), light = r.y > 0.0 ? min(room(r, 4.0), vec3(8.0)) : fromAbove(c.xz + r.xz * c.y / max(0.05, -r.y), 0.004).rgb; light *= mix(1.0, 0.35, smoothstep(0.0, -0.6, dot(normalize(c.xz), r.xz))); /* that side of it faces the dark drink */
  float sv = uSun * windowLight(c); if (sv > 0.0) { sv *= softShadow(c, SUN_DIR * 3.0, 0.0); float nh = max(0.0, dot(n, normalize(SUN_DIR - d))), f = nh * nh * (0.0025 - 1.0) + 1.0; light += SUN_E * sv * min(0.0025 / (3.14159265 * f * f) * 0.25, 2.0) * step(0.0, dot(n, SUN_DIR)); }
  return mix(behind, vec3(0.86, 0.63, 0.30) * light, cover);
}
/** What a ray sees that leaves w downwards along d, spreading by ang radians: the saucer or the table, with the room's sheen on top of it. far: what it sees beyond. */
vec3 downOnTable(vec3 w, vec3 d, float ang, vec3 far) {
  if (d.y > -0.004) return far; float s = max(0.0, w.y - 0.0095) / -d.y; vec2 h = w.xz + d.xz * s;
  for (int i = 0; i < 4; i++) { float r = length(h), t = clamp((r - 0.040) / 0.0395, 0.0, 1.0), up = t > 0.0 && t < 1.0 ? 0.2228 * (0.3 + 1.4 * t) * dot(h, d.xz) / r : 0.0; s = max(0.0, s - (w.y + d.y * s - 0.0094 - 0.0088 * t * (0.3 + 0.7 * t)) / min(d.y - up, 0.5 * d.y)); h = w.xz + d.xz * s; } /* the saucer rises nine millimetres toward its edge: four steps of Newton's method find where the ray meets it */
  float dish = 1.0 - smoothstep(0.0796, 0.0806, length(h)); if (dish < 0.5) { s = w.y / -d.y; h = w.xz + d.xz * s; }
  vec4 a = fromAbove(h, ang * s / max(0.08, -d.y)); vec3 up = vec3(d.x, -d.y, d.z); bool matt = uDish.w > 0.1 && uDish.w < 0.5; /* seen this flat, a surface of roughness 0.47 throws back not half of what a smooth one does, and no picture of the window */ float f = 0.04 + 0.96 * pow(1.0 + d.y, 5.0); return rodLying(w, d, s, ang, mix(far, a.rgb + min(room(up, mix(5.0, matt ? 6.0 : 3.0, dish)) + cardSeen(up), vec3(8.0)) * f * mix(0.38, matt ? 0.4 : 0.9 - 0.45 * uDish.w, dish), a.w * smoothstep(0.004, 0.03, -d.y)));
}`;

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

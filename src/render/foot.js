// The foot of the glass cup is solid glass, thick enough to bend light like a lens and mirror it inside. What is seen in it is followed through its real outline.
import * as THREE from 'three';
import { CUP, innerRadius } from '../physics/cup.js';
const smooth = (p, n) => { const q = [p[0], ...p, p.at(-1)], o = []; for (let i = 1; i < q.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]]; o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); } o.push(p.at(-1)); return o; };
/** Corners of the outline, [radius, height] in metres (art-src/blender/build_scene.py, cup): the outside from the bowl down and in to the axis, then the inside from the axis out and up. */
export function outline() {
  const FY = 0.0082, FR = 0.029, ins = Array.from({ length: 41 }, (_, i) => { const y = CUP.INNER_H * (1 - Math.cos(Math.PI / 2 * i / 40)); return [i ? innerRadius(y) : 0, CUP.FLOOR_Y + y]; });
  const bowl = []; for (let i = 3; i < 24; i++) { const a = ins[i - 1], b = ins[i + 1], x = b[0] - a[0], y = b[1] - a[1], L = Math.hypot(x, y), th = 0.0040 - 0.0016 * (i / 40) ** 0.8, p = [ins[i][0] + y / L * th, ins[i][1] - x / L * th]; if (p[1] > CUP.FLOOR_Y - 0.001 && p[0] > FR + 0.003) bowl.push(p); }
  const low = [[FR + 0.0016, bowl[0][1] - 0.0022], [FR + 0.0006, FY + 0.0028], [FR + 0.0002, FY + 0.0008], [FR - 0.0008, FY], [FR - 0.0024, FY + 0.00002], [FR - 0.0034, FY + 0.0009], [FR - 0.0044, FY + 0.0032], [FR - 0.008, FY + 0.0044], [0, FY + 0.0047]];
  return { out: [...bowl.filter((_, i) => i % 3 === 0).slice(1).reverse(), ...smooth([bowl[0], ...low], 2)], ins: [0, 2, 4, 6, 9, 12, 16, 20].map((i) => ins[i]), join: bowl[0][1] };
}
const O = outline(), rows = (p) => p.map(([r, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], x = b[0] - a[0], z = b[1] - a[1], L = Math.hypot(x, z); return new THREE.Vector4(r, y, r < 1e-6 ? 0 : -z / L, r < 1e-6 ? Math.sign(x) : x / L); }); // with the way out of the glass at each corner
export const FOOT = [...rows(O.out), ...rows(O.ins)], SPLIT = O.out.length - 1, JOIN = O.join;
/** Needs beyond(), uVP and uBack. p: where the look enters the glass (world), t: its way inside, own: what lies straight behind. */
export const FOOT_GLSL = /* glsl */`uniform vec4 uFoot[${FOOT.length}]; uniform float uDrinkIor;
vec3 drawnAt(vec3 p) { vec4 v = uVP * vec4(p, 1.0); return textureLod(uBack, clamp(v.xy / v.w * 0.5 + 0.5, 0.001, 0.999), 1.0).rgb; }
vec3 throughFoot(vec3 p, vec3 t, vec3 own) {
  vec3 sum = vec3(0.0); float left = 1.0;
  for (int b = 0; b < 5; b++) if (left > 0.02) {
    float best = 1.0, inside = 0.0, A = dot(t.xz, t.xz), B = dot(p.xz, t.xz), C = dot(p.xz, p.xz); vec2 n = vec2(0.0, -1.0);
    for (int i = 0; i < ${FOOT.length - 1}; i++) if (i != ${SPLIT}) {
      vec4 a = uFoot[i], c = uFoot[i + 1]; float dy = c.y - a.y; if (abs(dy) < 1e-5) dy = 1e-5; float k = (c.x - a.x) / dy, m = a.x - k * a.y, e = m + k * p.y, qa = A - k * k * t.y * t.y, qb = B - k * t.y * e, q = qb * qb - qa * (C - e * e);
      if (q > 0.0 && abs(qa) > 1e-9) { vec2 s = (-qb + vec2(-1.0, 1.0) * sqrt(q)) / qa, y = p.y + t.y * s, f = (y - a.y) / dy, ok = step(vec2(2e-5), s) * step(vec2(0.0), f) * step(f, vec2(1.0)) * step(vec2(-1e-6), m + k * y); s = mix(vec2(1.0), s, ok); float d = min(s.x, s.y); if (d < best) { best = d; n = mix(a.zw, c.zw, s.x < s.y ? f.x : f.y); inside = i > ${SPLIT} ? 1.0 : 0.0; } }
    }
    if (best > 0.99) { sum += left * (b == 0 ? own : drawnAt(p + t * 0.003)); left = 0.0; } // up between the walls, where it soon ends in the drink
    else {
      p += t * best; vec3 o = normalize(vec3(p.xz / max(length(p.xz), 1e-5) * n.x, n.y).xzy); float c = max(0.02, dot(t, o)), eta = inside > 0.5 ? 1.5 / uDrinkIor : 1.5, k = 1.0 - eta * eta * (1.0 - c * c), F = 1.0;
      if (k > 0.0) { k = sqrt(k); float r = (eta * c - k) / (eta * c + k), q = (eta * k - c) / (eta * k + c); F = 0.5 * (r * r + q * q); vec3 w; if (inside > 0.5) w = drawnAt(p); else w = beyond(p, normalize(eta * t + (k - eta * c) * o), 0.6); sum += left * (1.0 - F) * w; }
      left *= F * 0.99; t = normalize(t - 2.0 * dot(t, o) * o); p -= o * 1e-5;
    }
  }
  return sum + left * drawnAt(p); /* still caught inside after five turns: it leaks out about there */
}`;

// The body of the drink: an incompressible 3D Boussinesq solver (semi-Lagrangian transport with a MacCormack correction,
// pressure projection by Chebyshev-weighted Jacobi sweeps) on a grid packed into one 2D texture, one tile per horizontal
// slice. Velocities sit on cell faces, so the projection removes divergence exactly up to the pressure error.
//
// Unlike the flat surface layer, this one has a third axis, so vortices can stretch, cream can plunge, spread over the
// floor and rise again as it warms, and spinning liquid drives the slow inflow along the floor that gathers tea leaves.
import * as THREE from 'three';
import { Pass, PingPong, target, dither } from '../render/fullscreen.js';
import { CUP, PROFILE_GLSL } from './cup.js';

export const VOLUME_GLSL = /* glsl */`
#define R_CUP ${CUP.R.toFixed(5)}
#define H_CUP ${CUP.DEPTH.toFixed(5)}
#define BOX ${CUP.RIM_R.toFixed(5)}
${PROFILE_GLSL}
// p is 0..1 over the box: x and z across the cup, y from the floor to the surface. n is the grid, t the tile counts.
// A macro, because ANGLE's Direct3D compiler mixes textures up when one function receives different samplers.
vec3 volAt(vec3 p, vec3 n) { float y = clamp(p.y * n.y - 0.5, 0.0, n.y - 1.0); return vec3(floor(y), min(floor(y) + 1.0, n.y - 1.0), y - floor(y)); }
// The half keeps the division away from whole numbers: with inexact division, 6 / 6 can come out just under 1 and pick the wrong tile.
vec2 volTile(float j, vec3 p, vec3 n, vec2 t) { float row = floor((j + 0.5) / t.x); return (clamp(p.xz * n.xz, vec2(0.5), n.xz - 0.5) + vec2(j - row * t.x, row) * n.xz) / (n.xz * t); }
#define vol(S_, P_, N_, T_) mix(textureLod(S_, volTile(volAt(P_, N_).x, P_, N_, T_), 0.0), textureLod(S_, volTile(volAt(P_, N_).y, P_, N_, T_), 0.0), volAt(P_, N_).z)
ivec2 cell(ivec3 c, ivec3 n, int tx) { return ivec2(c.x + (c.y % tx) * n.x, c.z + (c.y / tx) * n.z); }
vec3 metres(vec3 p) { return vec3((p.x - 0.5) * 2.0 * BOX, p.y * H_CUP, (p.z - 0.5) * 2.0 * BOX); }
vec3 unit(vec3 m) { return vec3(m.x / (2.0 * BOX) + 0.5, m.y / H_CUP, m.z / (2.0 * BOX) + 0.5); }
bool liquidAt(vec3 m) { return length(m.xz) < cupInnerRadius(m.y); }
`;
const CELL = /* glsl */`
uniform vec3 uN; uniform vec2 uT;
void here(out ivec3 c, out vec3 p, out vec3 m) {
  ivec2 g = ivec2(gl_FragCoord.xy); ivec3 n = ivec3(uN);
  c = ivec3(g.x % n.x, g.x / n.x + (g.y / n.z) * int(uT.x), g.y % n.z);
  p = (vec3(c) + 0.5) / uN; m = metres(p);
}
`;
// face velocities: component i of a texel lives on the lower face of its cell in direction i
const FACE = /* glsl */`
uniform sampler2D uVel; uniform vec3 uVN; uniform vec2 uVT;
vec3 flow(vec3 p) {
  vec3 h = 0.5 / uVN;
  vec3 v = vec3(vol(uVel, p + vec3(h.x, 0.0, 0.0), uVN, uVT).x, vol(uVel, p + vec3(0.0, h.y, 0.0), uVN, uVT).y, vol(uVel, p + vec3(0.0, 0.0, h.z), uVN, uVT).z);
  v.y *= clamp((1.0 - p.y) * uVN.y, 0.0, 1.0); // nothing crosses the surface
  return v;
}
const vec3 INV = vec3(1.0 / (2.0 * BOX), 1.0 / H_CUP, 1.0 / (2.0 * BOX));
vec3 keep(vec3 p) { vec3 m = metres(clamp(p, vec3(0.0), vec3(1.0))); float r = length(m.xz), lim = cupInnerRadius(max(m.y, 0.0004)) * 0.995; if (r > lim) m.xz *= lim / r; return unit(m); }
vec3 trace(vec3 p, float dt) { vec3 a = keep(p - 0.5 * dt * flow(p) * INV); return keep(p - dt * flow(a) * INV); }
`;
export function atlas(nx, ny, nz, maxW = 4096) {
  let tx = Math.ceil(Math.sqrt(ny * nz / nx)); while (ny % tx && tx < ny) tx++;
  if (tx * nx > maxW) tx = Math.floor(maxW / nx);
  return { n: new THREE.Vector3(nx, ny, nz), t: new THREE.Vector2(tx, Math.ceil(ny / tx)), w: nx * tx, h: nz * Math.ceil(ny / tx) };
}

/**
 * Weights that make M Jacobi sweeps act as one Chebyshev polynomial over the error modes in [lo, 2]. What is left of an
 * error swings between +r and -r over that range. The pressure starts from the step before, so an error of -r comes back as
 * r + sqrt(r + r^2): above r = 1/3 it grows at every step until the flow tears itself apart. Few sweeps therefore get a
 * larger lo, which keeps r at 0.2. The widest modes below lo are only ever damped, just more slowly.
 */
export function chebyshev(M, lo = 0.012) {
  const c = Math.cosh(Math.acosh(5) / M); lo = Math.max(lo, 2 * (c - 1) / (c + 1));
  const w = Array.from({ length: M }, (_, i) => 2 / (2 + lo - (2 - lo) * Math.cos(Math.PI * (2 * i + 1) / (2 * M))));
  // big and small steps are interleaved so rounding error cannot grow on the way
  let order = [0]; while (order.length < M) { const n = order.length * 2; order = order.flatMap((k) => [k, n - 1 - k]); }
  return order.filter((k) => k < M).map((k) => w[M - 1 - k]);
}

export class VolumeSolver {
  constructor(renderer, { grid = [96, 48, 96], dye = [128, 64, 128], iterations = 24 } = {}) {
    this.renderer = renderer; this.weights = chebyshev(iterations); this.dt = 1 / 60;
    const V = this.V = atlas(...grid), D = this.D = atlas(...dye);
    const canFloat = !!renderer.extensions.get('EXT_color_buffer_float');
    const near = { filter: THREE.NearestFilter };
    this.vel = new PingPong(V.w, V.h); this.velHat = target(V.w, V.h);
    this.prs = new PingPong(V.w, V.h, { ...near, type: canFloat ? THREE.FloatType : THREE.HalfFloatType, format: canFloat ? THREE.RedFormat : THREE.RGBAFormat });
    this.div = target(V.w, V.h, near); this.mask = target(V.w, V.h, near);
    this.dye = new PingPong(D.w, D.h); this.dyeHat = target(D.w, D.h);
    const ft = { ...near, type: canFloat ? THREE.FloatType : THREE.HalfFloatType };
    this.sumA = target(Math.ceil(D.w / 16), Math.ceil(D.h / 16), ft); this.massBefore = target(1, 1, ft); this.massAfter = target(1, 1, ft);
    const g = { uN: V.n, uT: V.t }, d = { uN: D.n, uT: D.t }, face = { uVel: null, uVN: V.n, uVT: V.t };
    const SKIP = 'ivec3 c; vec3 p, m; here(c, p, m); if (!liquidAt(m)) { o0 = vec4(0.0); return; }';
    // which cells hold liquid, and which of their six neighbours do
    this.pMask = new Pass('vol-mask', VOLUME_GLSL + CELL + /* glsl */`
      bool wet(ivec3 c) { ivec3 n = ivec3(uN); if (any(lessThan(c, ivec3(0))) || any(greaterThanEqual(c, n))) return false; return liquidAt(metres((vec3(c) + 0.5) / uN)); }
      void main() { ${SKIP} ivec3 e = ivec3(1, 0, 0);
        int b = (wet(c + e.xyy) ? 1 : 0) | (wet(c - e.xyy) ? 2 : 0) | (wet(c + e.yxy) ? 4 : 0) | (wet(c - e.yxy) ? 8 : 0) | (wet(c + e.yyx) ? 16 : 0) | (wet(c - e.yyx) ? 32 : 0);
        o0 = vec4(1.0, float(b), 0.0, 0.0); }`, g);
    // --- transport of the dye: forward trace, then MacCormack correction clamped to the values it came from
    this.pHat = new Pass('vol-hat', VOLUME_GLSL + CELL + FACE + /* glsl */`
      uniform sampler2D uSrc; uniform float uDt;
      void main() { ${SKIP} o0 = vol(uSrc, trace(p, uDt), uN, uT); }`, { ...d, ...face, uSrc: null, uDt: 0 });
    this.pMac = new Pass('vol-mac', VOLUME_GLSL + CELL + FACE + /* glsl */`
      uniform sampler2D uSrc, uHat; uniform vec4 uDecay; uniform float uDt;
      void main() { ${SKIP}
        vec3 b = trace(p, uDt), f = trace(p, -uDt);
        vec4 fwd = vol(uHat, p, uN, uT), r = fwd + 0.5 * (vol(uSrc, p, uN, uT) - vol(uHat, f, uN, uT)), lo = fwd, hi = fwd;
        vec3 h = 0.5 / uN;
        for (int i = 0; i < 4; i++) { vec3 s = vec3((i & 1) * 2 - 1, (i & 2) - 1, ((i ^ (i >> 1)) & 1) * 2 - 1); vec4 q = vol(uSrc, b + s * h, uN, uT); lo = min(lo, q); hi = max(hi, q); }
        o0 = clamp(r, lo, hi) * uDecay;
      }`, { ...d, ...face, uSrc: null, uHat: null, uDt: 0, uDecay: new THREE.Vector4(1, 1, 1, 1) });
    // --- transport of momentum, one face component at a time
    const comp = /* glsl */`
      const vec3 E[3] = vec3[3](vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, 1.0));
      float lid(vec4 v, vec3 p, int i) { return i == 1 ? v.y * clamp((1.0 - p.y) * uN.y, 0.0, 1.0) : v[i]; }
      #define at(S_, Q_, I_) lid(vol(S_, (Q_) + 0.5 * E[I_] / uN, uN, uT), Q_, I_)`;
    this.pVelHat = new Pass('vol-vel-hat', VOLUME_GLSL + CELL + FACE + comp + /* glsl */`
      uniform float uDt;
      void main() { ${SKIP} vec3 r = vec3(0.0); for (int i = 0; i < 3; i++) { vec3 q = p - 0.5 * E[i] / uN; r[i] = at(uVel, trace(q, uDt), i); } o0 = store(vec4(r, 0.0)); }`, { ...g, ...face, uDt: 0 });
    this.pVelMac = new Pass('vol-vel-mac', VOLUME_GLSL + CELL + FACE + comp + /* glsl */`
      uniform sampler2D uHat; uniform float uDt;
      void main() { ${SKIP}
        vec3 res = vec3(0.0);
        for (int i = 0; i < 3; i++) {
          vec3 q = p - 0.5 * E[i] / uN, b = trace(q, uDt), f = trace(q, -uDt);
          float fwd = at(uHat, q, i), r = fwd + 0.5 * (at(uVel, q, i) - at(uHat, f, i)), lo = fwd, hi = fwd;
          for (int k = 0; k < 4; k++) { vec3 s = vec3((k & 1) * 2 - 1, (k & 2) - 1, ((k ^ (k >> 1)) & 1) * 2 - 1); float w = at(uVel, b + s * 0.5 / uN, i); lo = min(lo, w); hi = max(hi, w); }
          res[i] = clamp(r, lo, hi);
        }
        o0 = store(vec4(res, 0.0));
      }`, { ...g, ...face, uHat: null, uDt: 0 });
    this.pForce = new Pass('vol-force', VOLUME_GLSL + CELL + /* glsl */`
      uniform sampler2D uVel, uDye, uTop, uMask; uniform vec3 uDN; uniform vec2 uDT; uniform float uDt, uTopRate, uTopN, uNu;
      uniform vec4 uBuoy, uRodA, uRodB, uRodP, uJet, uJetV; uniform vec3 uRodV;
      // distance to the strip the tilted rod swept during this step, at the height of p
      float rodDist(vec3 p) {
        float t = (p.y - uRodA.y) / max(uRodB.y - uRodA.y, 1e-4), k = clamp(t, 0.0, 1.2); vec2 a = mix(uRodA.xz, uRodB.xz, k), b = a - uRodP.xy, d = b - a, q = p.xz - a;
        float h = length(q - d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0)); return t < 0.0 ? length(vec2(h, p.y - uRodA.y)) : h;
      }
      float push(int i, vec3 m, float v) {
        float down = H_CUP - m.y;
        // x: cream, y: chill carried by the cream, z: chill from the cooling surface, w: tea
        if (i == 1) v += uDt * 9.81 * dot(vol(uDye, unit(m), uDN, uDT), uBuoy);
        else if (uTopRate > 0.0) { // the surface layer drags the top of the volume along
          float top = textureLod(uTop, m.xz / (2.0 * BOX) + 0.5 + (i == 0 ? vec2(0.5, 0.0) : vec2(0.0, 0.5)) / uTopN, 0.0)[i / 2];
          v = mix(v, top, (1.0 - exp(-uTopRate * uDt)) * exp(-down / 0.006));
        }
        // the stirring rod is solid: liquid inside it moves with it
        if (uRodB.w > 0.0) v = mix(v, uRodV[i], (1.0 - smoothstep(uRodA.w * 0.8, uRodA.w * 2.1, rodDist(m))) * uRodB.w);
        // a pour carries its momentum down in a widening cone, slowing as it drags liquid along
        if (uJet.w > 0.0) {
          float w = uJet.w + 0.13 * down, d = length(m.xz - uJet.xy - uJetV.xz * down / max(0.1, -uJetV.y));
          v = mix(v, uJetV[i] * min(1.0, uJet.w * 2.2 / w), clamp(exp(-0.5 * d * d / (w * w)) * exp(-down / uJet.z) * uJetV.w, 0.0, 1.0));
        }
        float gap = max(0.0, min(m.y, cupInnerRadius(m.y) - length(m.xz))), bl = max(0.0006, sqrt(uNu * 0.35));
        v *= 1.0 - (1.0 - exp(-uDt * uNu / (bl * bl) * 6.0)) * exp(-gap / (bl * 1.6)); // friction at wall and floor
        return clamp(v, -1.6, 1.6);
      }
      void main() {
        ivec3 c; vec3 p, m; here(c, p, m); ivec2 g = ivec2(gl_FragCoord.xy); vec2 k = texelFetch(uMask, g, 0).xy; if (k.x < 0.5) { o0 = vec4(0.0); return; }
        int b = int(k.y + 0.5); vec3 v = texelFetch(uVel, g, 0).xyz, h = vec3(BOX, 0.5 * H_CUP, BOX) / uN;
        o0 = store(vec4((b & 2) != 0 ? push(0, m - vec3(h.x, 0.0, 0.0), v.x) : 0.0, (b & 8) != 0 ? push(1, m - vec3(0.0, h.y, 0.0), v.y) : 0.0, (b & 32) != 0 ? push(2, m - vec3(0.0, 0.0, h.z), v.z) : 0.0, 0.0));
      }`, { ...g, uDN: D.n, uDT: D.t, uVel: null, uDye: null, uTop: null, uMask: this.mask.texture, uDt: 0, uTopRate: 0, uTopN: 256, uNu: 1e-6, uBuoy: new THREE.Vector4(),
      uRodA: new THREE.Vector4(), uRodB: new THREE.Vector4(), uRodP: new THREE.Vector4(), uRodV: new THREE.Vector3(), uJet: new THREE.Vector4(), uJetV: new THREE.Vector4() });
    const AT = 'ivec2 g = ivec2(gl_FragCoord.xy); vec2 k = texelFetch(uMask, g, 0).xy; if (k.x < 0.5) { o0 = vec4(0.0); return; } ivec3 n = ivec3(uN); ivec3 c = ivec3(g.x % n.x, g.x / n.x + (g.y / n.z) * int(uT.x), g.y % n.z), e = ivec3(1, 0, 0); int b = int(k.y + 0.5);';
    this.pVisc = new Pass('vol-visc', VOLUME_GLSL + CELL + /* glsl */`
      uniform sampler2D uVel, uStart, uMask; uniform float uAlpha; vec3 q(ivec3 c) { return texelFetch(uVel, cell(c, ivec3(uN), int(uT.x)), 0).xyz; }
      void main() { ${AT} vec3 o = q(c), s = ((b & 1) != 0 ? q(c + e.xyy) : vec3(0.0)) + ((b & 2) != 0 ? q(c - e.xyy) : vec3(0.0)) + ((b & 4) != 0 ? q(c + e.yxy) : (c.y == n.y - 1 ? o : vec3(0.0))) + ((b & 8) != 0 ? q(c - e.yxy) : vec3(0.0)) + ((b & 16) != 0 ? q(c + e.yyx) : vec3(0.0)) + ((b & 32) != 0 ? q(c - e.yyx) : vec3(0.0));
        o0 = vec4((texelFetch(uStart, g, 0).xyz + uAlpha * s) / (1.0 + 6.0 * uAlpha) * vec3((b & 2) != 0, (b & 8) != 0, (b & 32) != 0), 0.0); }`, { ...g, uVel: null, uStart: null, uMask: this.mask.texture, uAlpha: 0 });
    this.pDiv = new Pass('vol-div', VOLUME_GLSL + CELL + /* glsl */`
      uniform sampler2D uVel, uMask; uniform vec3 uH; vec3 q(ivec3 c) { return texelFetch(uVel, cell(c, ivec3(uN), int(uT.x)), 0).xyz; }
      void main() { ${AT} vec3 v = q(c), r = vec3((b & 1) != 0 ? q(c + e.xyy).x : 0.0, (b & 4) != 0 ? q(c + e.yxy).y : 0.0, (b & 16) != 0 ? q(c + e.yyx).z : 0.0); o0 = vec4(dot((r - v) / uH, vec3(1.0)), 0.0, 0.0, 0.0); }`,
      { ...g, uVel: null, uMask: this.mask.texture, uH: new THREE.Vector3() });
    const nb = 'uniform sampler2D uP, uMask; float P(ivec3 c) { return texelFetch(uP, cell(c, ivec3(uN), int(uT.x)), 0).x; }';
    this.pJac = new Pass('vol-jacobi', VOLUME_GLSL + CELL + nb + /* glsl */`
      uniform sampler2D uDiv; uniform vec3 uW; uniform float uOmega;
      void main() { ${AT} float o = texelFetch(uP, g, 0).x;
        vec3 s = vec3(((b & 1) != 0 ? P(c + e.xyy) - o : 0.0) + ((b & 2) != 0 ? P(c - e.xyy) - o : 0.0), ((b & 4) != 0 ? P(c + e.yxy) - o : 0.0) + ((b & 8) != 0 ? P(c - e.yxy) - o : 0.0), ((b & 16) != 0 ? P(c + e.yyx) - o : 0.0) + ((b & 32) != 0 ? P(c - e.yyx) - o : 0.0));
        o0 = vec4(o + uOmega * (dot(s, uW) - texelFetch(uDiv, g, 0).x) / (2.0 * (uW.x + uW.y + uW.z)), 0.0, 0.0, 1.0);
      }`, { ...g, uP: null, uDiv: null, uMask: this.mask.texture, uW: new THREE.Vector3(), uOmega: 1 });
    this.pGrad = new Pass('vol-grad', VOLUME_GLSL + CELL + nb + /* glsl */`
      uniform sampler2D uVel; uniform vec3 uH;
      void main() { ${AT} float o = texelFetch(uP, g, 0).x; vec3 v = texelFetch(uVel, g, 0).xyz;
        o0 = store(vec4((b & 2) != 0 ? v.x - (o - P(c - e.xyy)) / uH.x : 0.0, (b & 8) != 0 ? v.y - (o - P(c - e.yxy)) / uH.y : 0.0, (b & 32) != 0 ? v.z - (o - P(c - e.yyx)) / uH.z : 0.0, 0.0)); }`,
      { ...g, uP: null, uVel: null, uMask: this.mask.texture, uH: new THREE.Vector3() });
    // --- the drink moves over to this grid when the quality level changes
    this.pCarry = new Pass('vol-carry', VOLUME_GLSL + CELL + FACE + `
      void main() { ${SKIP} vec3 h = 0.5 / uN; o0 = store(vec4(flow(p - vec3(h.x, 0.0, 0.0)).x, flow(p - vec3(0.0, h.y, 0.0)).y, flow(p - vec3(0.0, 0.0, h.z)).z, 0.0)); }`, { ...g, ...face });
    this.pCarryDye = new Pass('vol-carry-dye', VOLUME_GLSL + CELL + `uniform sampler2D uSrc; uniform vec3 uSN; uniform vec2 uST; void main() { ${SKIP} o0 = store(vol(uSrc, p, uSN, uST)); }`, { ...d, uSrc: null, uSN: null, uST: null });
    // --- mass audit: the amounts before and after transport are summed on the GPU, and the next pass makes up the difference
    this.pSum = new Pass('vol-sum', /* glsl */`uniform sampler2D uSrc; uniform float uTap;
      void main() { ivec2 z = textureSize(uSrc, 0), b = ivec2(gl_FragCoord.xy) * 16; vec4 s = vec4(0.0);
        for (int y = 0; y < 16; y++) for (int x = 0; x < 16; x++) { ivec2 q = b + ivec2(x, y); if (q.x < z.x && q.y < z.y) s += texelFetch(uSrc, q, 0); } o0 = s / uTap; }`, { uSrc: null, uTap: 256 });
    this.pTotal = new Pass('vol-total', /* glsl */`uniform sampler2D uSrc;
      void main() { ivec2 z = textureSize(uSrc, 0); vec4 s = vec4(0.0); for (int y = 0; y < z.y; y++) for (int x = 0; x < z.x; x++) s += texelFetch(uSrc, ivec2(x, y), 0); o0 = s / float(z.x * z.y) * 64.0; }`, { uSrc: null });
    this.pAdd = new Pass('vol-add', VOLUME_GLSL + CELL + /* glsl */`
      uniform sampler2D uSrc, uBefore, uAfter; uniform vec4 uAdd[8], uEnd[8], uCol[8]; uniform int uCount; uniform float uDt, uCool, uTime; uniform vec4 uDecay;
      float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float r = 0.0; for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, k >> 2); vec3 w = mix(1.0 - f, f, o); r += w.x * w.y * w.z * hash(i + o); } return r; }
      void main() { ${SKIP}
        vec4 s = texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0), was = texelFetch(uBefore, ivec2(0), 0), now = texelFetch(uAfter, ivec2(0), 0);
        s *= mix(vec4(1.0), clamp(was / max(now, vec4(1e-7)), 0.9, 1.1), vec4(greaterThan(was, vec4(1e-6)))) * uDecay;
        for (int i = 0; i < uCount; i++) { vec3 d = uEnd[i].xyz - uAdd[i].xyz, q = m - uAdd[i].xyz; q -= d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0); s += uCol[i] * exp(-0.5 * dot(q, q) / (uAdd[i].w * uAdd[i].w)); }
        // the surface sheds heat, which makes thin cold plumes that stir a resting cup
        if (uCool > 0.0) s.z += uCool * uDt * exp(-(H_CUP - m.y) / 0.0012) * smoothstep(0.35, 0.75, noise(vec3(m.x * 150.0, uTime * 0.35, m.z * 150.0)));
        o0 = store(clamp(s, vec4(0.0), vec4(1.0, 1.4, 1.0, 1.0)));
      }`, { ...d, uSrc: null, uBefore: this.massBefore.texture, uAfter: this.massAfter.texture, uAdd: vec4s(), uEnd: vec4s(), uCol: vec4s(), uCount: 0, uDt: 0, uCool: 0, uTime: 0, uDecay: new THREE.Vector4(1, 1, 1, 1) });
    this.h = new THREE.Vector3(2 * CUP.RIM_R / V.n.x, CUP.DEPTH / V.n.y, 2 * CUP.RIM_R / V.n.z);
    this.wts = new THREE.Vector3(1 / this.h.x ** 2, 1 / this.h.y ** 2, 1 / this.h.z ** 2);
    this.buoy = new THREE.Vector4(); this.nu = 0.42e-6; this.cool = 0; this.time = 0; this.pending = [];
    this.rod = null; this.jet = null; this.reset();
  }
  reset() {
    for (const p of [this.vel, this.prs, this.dye]) p.clear(this.renderer);
    this.pMask.render(this.renderer, this.mask); this.pending.length = 0; this.renderer.setRenderTarget(null);
  }
  /** Takes over the motion and the dyes of a solver with another grid. */
  adopt(old) {
    const r = this.renderer; this.pCarry.set({ uVel: old.vel.tex, uVN: old.V.n, uVT: old.V.t }).render(r, this.vel.w); this.vel.swap();
    this.pCarryDye.set({ uSrc: old.dye.tex, uSN: old.D.n, uST: old.D.t }).render(r, this.dye.w); this.dye.swap(); this.time = old.time; this.pending = old.pending; r.setRenderTarget(null);
  }
  /** Density anomaly per unit of (cream, cream chill, surface chill, tea), as upward acceleration in g. */
  setBuoyancy(cream, chill, skin, tea) { this.buoy.set(cream, chill, skin, tea); }
  /** Queues dye along the line a to b (metres from the inner floor's centre) with a Gaussian radius; amounts are peak values. */
  add(a, b, radius, amounts) { this.pending.push([a, b, radius, amounts]); }
  _sum(tex, into) { this.pSum.set({ uSrc: tex }).render(this.renderer, this.sumA); this.pTotal.set({ uSrc: this.sumA.texture }).render(this.renderer, into); }
  step(topVelocity, topSize) {
    const r = this.renderer, dt = this.dt; this.time += dt; dither.value = (dither.value + 0.61803) % 1;
    this.pVelHat.set({ uVel: this.vel.tex, uDt: dt }).render(r, this.velHat);
    this.pVelMac.set({ uVel: this.vel.tex, uHat: this.velHat.texture, uDt: dt }).render(r, this.vel.w); this.vel.swap();
    const f = this.pForce, u = f.u;
    f.set({ uVel: this.vel.tex, uDye: this.dye.tex, uTop: topVelocity || null, uTopN: topSize || 1, uTopRate: topVelocity ? 7 : 0, uDt: dt, uNu: this.nu }); u.uBuoy.value.copy(this.buoy);
    const rod = this.rod, j = this.jet; u.uRodB.value.w = 0; u.uJet.value.w = 0;
    if (rod) { u.uRodA.value.set(rod.ax, rod.ay, rod.az, rod.r); u.uRodB.value.set(rod.bx, rod.by, rod.bz, 1); u.uRodV.value.set(rod.vx, 0, rod.vz); u.uRodP.value.set(rod.vx * dt, rod.vz * dt, 0, 0); }
    if (j) { u.uJet.value.set(j.x, j.z, j.depth, j.r); u.uJetV.value.set(j.vx || 0, -j.speed, j.vz || 0, j.gain ?? 0.6); }
    f.render(r, this.vel.w); this.vel.swap();
    const alpha = this.nu * dt / (this.h.x * this.h.x);
    if (alpha > 0.05) { // thick liquids: implicit viscosity
      this.pVisc.set({ uStart: this.vel.tex, uAlpha: alpha }); const start = this.vel.r; let a = this.velHat, b = this.vel.w;
      for (let i = 0; i < 14; i++) { this.pVisc.set({ uVel: i ? b.texture : start.texture }).render(r, a); const t = a; a = b; b = t; }
      if (b === this.velHat) { this.pVisc.set({ uVel: b.texture }).render(r, a); } this.vel.swap();
    }
    this.pDiv.set({ uVel: this.vel.tex, uH: this.h }).render(r, this.div);
    this.pJac.set({ uDiv: this.div.texture, uW: this.wts });
    for (const w of this.weights) { this.pJac.set({ uP: this.prs.tex, uOmega: w }).render(r, this.prs.w); this.prs.swap(); }
    this.pGrad.set({ uP: this.prs.tex, uVel: this.vel.tex, uH: this.h }).render(r, this.vel.w); this.vel.swap();
    this._sum(this.dye.tex, this.massBefore);
    this.pHat.set({ uVel: this.vel.tex, uSrc: this.dye.tex, uDt: dt }).render(r, this.dyeHat);
    this.pMac.set({ uVel: this.vel.tex, uSrc: this.dye.tex, uHat: this.dyeHat.texture, uDt: dt }).render(r, this.dye.w); this.dye.swap();
    this._sum(this.dye.tex, this.massAfter);
    const batch = this.pending.splice(0, 8), q = this.pAdd.u;
    batch.forEach(([a, b, rad, col], i) => { q.uAdd.value[i].set(a[0], a[1], a[2], rad); q.uEnd.value[i].set(b[0], b[1], b[2], 0); q.uCol.value[i].fromArray(col); });
    // the cream's chill fades as heat spreads (heat diffuses about a hundred times faster than milk fat)
    q.uDecay.value.set(1, Math.exp(-dt / 7), Math.exp(-dt / 5), 1);
    this.pAdd.set({ uSrc: this.dye.tex, uCount: batch.length, uDt: dt, uCool: this.cool, uTime: this.time }).render(r, this.dye.w); this.dye.swap();
    r.setRenderTarget(null);
  }
  dispose() { for (const k of Object.keys(this)) if (this[k]?.dispose && k !== 'renderer') this[k].dispose(); }
}
const vec4s = () => Array.from({ length: 8 }, () => new THREE.Vector4());

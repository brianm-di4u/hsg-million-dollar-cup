// The sharp surface flow: 2D incompressible Navier-Stokes on cell faces, 256 squared or finer, plus a finer film texture
// that carries what floats: x cream, y foam, z cocoa, w spare. The equations and the spin-down law come from the
// Million-Dollar Cup exhibit's solver (SAMPLES.md); in a flat layer there is no axis for vortices to stretch along, which
// is why Ladyzhenskaya could prove in 1959 that this version of the equations never breaks down.
import * as THREE from 'three';
import { Pass, PingPong, target } from '../render/fullscreen.js';
import { VOLUME_GLSL, chebyshev } from './volume3d.js';
import { CUP, BOX, innerRadius } from './cup.js';

const RW = innerRadius(CUP.DEPTH);
const FLAT = VOLUME_GLSL + /* glsl */`
#define RW ${RW.toFixed(5)}
uniform sampler2D uVel; uniform float uVN;
vec2 flat2(vec2 uv) { return vec2(textureLod(uVel, uv + vec2(0.5 / uVN, 0.0), 0.0).x, textureLod(uVel, uv + vec2(0.0, 0.5 / uVN), 0.0).y); }
vec2 hold(vec2 uv) { vec2 m = (uv - 0.5) * 2.0 * BOX; float r = length(m); return r > RW * 0.996 ? m * (RW * 0.996 / r) / (2.0 * BOX) + 0.5 : uv; }
`;
export class SurfaceFlow {
  constructor(renderer, volume, { size = 256, film = 1024, iterations = 24 } = {}) {
    this.renderer = renderer; this.volume = volume; this.size = size; this.filmSize = film; this.dt = 1 / 60;
    this.weights = chebyshev(iterations, 0.004); this.h = 2 * BOX / size; this.nu = 0.42e-6; this.confine = 0; this.rod = null; this.pushes = []; this.adds = []; this.tick = 0;
    const canFloat = !!renderer.extensions.get('EXT_color_buffer_float'), near = { filter: THREE.NearestFilter };
    this.vel = new PingPong(size, size); this.velHat = target(size, size); this.div = target(size, size, near);
    this.prs = new PingPong(size, size, { ...near, type: canFloat ? THREE.FloatType : THREE.HalfFloatType, format: canFloat ? THREE.RedFormat : THREE.RGBAFormat });
    this.film = new PingPong(film, film); this.filmHat = target(film, film); this.read = target(64, 64, { type: canFloat ? THREE.FloatType : THREE.HalfFloatType, filter: THREE.NearestFilter });
    this.vel64 = new Float32Array(64 * 64 * 4); this._buf = canFloat ? new Float32Array(64 * 64 * 4) : new Uint16Array(64 * 64 * 4);
    const base = { uVel: null, uVN: size };
    const CELL2 = /* glsl */`
      uniform float uH; bool wet(ivec2 c) { return length((vec2(c) + 0.5) * uH - BOX) < RW; }
      const ivec2 X = ivec2(1, 0), Y = ivec2(0, 1);`;
    const tr = 'uniform float uDt; vec2 trace(vec2 q, float dt) { vec2 a = hold(q - 0.5 * dt * flat2(q) / (2.0 * BOX)); return hold(q - dt * flat2(a) / (2.0 * BOX)); }';
    this.pHat = new Pass('flow-hat', FLAT + CELL2 + tr + /* glsl */`
      void main() { vec2 h = vec2(0.5 / uVN, 0.0); vec2 a = vUv - h.xy, b = vUv - h.yx; o0 = store(vec4(textureLod(uVel, trace(a, uDt) + h.xy, 0.0).x, textureLod(uVel, trace(b, uDt) + h.yx, 0.0).y, 0.0, 0.0)); }`, { ...base, uDt: 0, uH: this.h });
    this.pMac = new Pass('flow-mac', FLAT + CELL2 + tr + /* glsl */`
      uniform sampler2D uHat; uniform vec4 uRod, uRodV, uPush[8], uPushV[8]; uniform int uCount; uniform float uDrag, uConfine;
      float curl(vec2 u) { float e = 1.0 / uVN; vec2 r = flat2(u + vec2(e, 0.0)), l = flat2(u - vec2(e, 0.0)), t = flat2(u + vec2(0.0, e)), b = flat2(u - vec2(0.0, e)); return ((r.y - l.y) - (t.x - b.x)) / (2.0 * uH); }
      void main() {
        ivec2 c = ivec2(gl_FragCoord.xy); bvec2 face = bvec2(wet(c) && wet(c - X), wet(c) && wet(c - Y)); vec2 res = vec2(0.0);
        for (int i = 0; i < 2; i++) {
          if (!face[i]) continue;
          vec2 e = i == 0 ? vec2(0.5 / uVN, 0.0) : vec2(0.0, 0.5 / uVN), q = vUv - e, b = trace(q, uDt), f = trace(q, -uDt);
          float fwd = textureLod(uHat, vUv, 0.0)[i], v = fwd + 0.5 * (textureLod(uVel, vUv, 0.0)[i] - textureLod(uHat, f + e, 0.0)[i]), lo = fwd, hi = fwd;
          for (int k = 0; k < 4; k++) { float w = textureLod(uVel, b + e + (vec2(k & 1, k >> 1) - 0.5) / uVN, 0.0)[i]; lo = min(lo, w); hi = max(hi, w); }
          v = clamp(v, lo, hi) * exp(-uDrag * uDt); vec2 m = (q - 0.5) * 2.0 * BOX;
          if (uConfine > 0.0) { float d = 1.5 / uVN; vec2 g = vec2(abs(curl(q + vec2(d, 0.0))) - abs(curl(q - vec2(d, 0.0))), abs(curl(q + vec2(0.0, d))) - abs(curl(q - vec2(0.0, d)))); float L = length(g); if (L > 1.0) { g /= L; float w = clamp(curl(q), -60.0, 60.0); v += uDt * uConfine * (i == 0 ? g.y * w : -g.x * w); } }
          if (uRodV.w > 0.0) { vec2 a = uRod.xy, s = uRod.zw - a, t = m - a; float d = length(t - s * clamp(dot(t, s) / max(dot(s, s), 1e-10), 0.0, 1.0)); v = mix(v, uRodV[i], 1.0 - smoothstep(uRodV.z * 0.7, uRodV.z * 1.7, d)); }
          for (int k = 0; k < uCount; k++) { vec2 t = m - uPush[k].xy; float w = exp(-0.5 * dot(t, t) / (uPush[k].z * uPush[k].z)); v += (uPushV[k].xy[i] + uPushV[k].z * t[i] / uPush[k].z) * w; }
          float gap = RW - length(m); v *= 1.0 - exp(-max(gap, 0.0) / 0.0006); res[i] = clamp(v, -1.5, 1.5);
        }
        o0 = store(vec4(res, 0.0, 0.0));
      }`, { ...base, uHat: null, uDt: 0, uH: this.h, uDrag: 0, uConfine: 0, uRod: new THREE.Vector4(), uRodV: new THREE.Vector4(), uPush: v4(8), uPushV: v4(8), uCount: 0 });
    this.pVisc = new Pass('flow-visc', FLAT + CELL2 + /* glsl */`uniform sampler2D uStart; uniform float uAlpha;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 s = vec2(0.0); for (int k = 0; k < 4; k++) { ivec2 d = k == 0 ? X : k == 1 ? -X : k == 2 ? Y : -Y; if (wet(c + d)) s += texelFetch(uVel, c + d, 0).xy; }
        o0 = vec4((texelFetch(uStart, c, 0).xy + uAlpha * s) / (1.0 + 4.0 * uAlpha) * vec2(wet(c - X), wet(c - Y)), 0.0, 0.0); }`, { ...base, uStart: null, uAlpha: 0, uH: this.h });
    this.pDiv = new Pass('flow-div', FLAT + CELL2 + 'void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 v = texelFetch(uVel, c, 0).xy; o0 = vec4(((wet(c + X) ? texelFetch(uVel, c + X, 0).x : 0.0) - v.x + (wet(c + Y) ? texelFetch(uVel, c + Y, 0).y : 0.0) - v.y) / uH, 0.0, 0.0, 0.0); }', { ...base, uH: this.h });
    this.pJac = new Pass('flow-jacobi', FLAT + CELL2 + /* glsl */`uniform sampler2D uP, uDiv; uniform float uOmega;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } float o = texelFetch(uP, c, 0).x, s = 0.0;
        if (wet(c + X)) s += texelFetch(uP, c + X, 0).x - o; if (wet(c - X)) s += texelFetch(uP, c - X, 0).x - o; if (wet(c + Y)) s += texelFetch(uP, c + Y, 0).x - o; if (wet(c - Y)) s += texelFetch(uP, c - Y, 0).x - o;
        o0 = vec4(o + uOmega * 0.25 * (s - texelFetch(uDiv, c, 0).x * uH * uH), 0.0, 0.0, 1.0); }`, { ...base, uP: null, uDiv: null, uOmega: 1, uH: this.h });
    this.pGrad = new Pass('flow-grad', FLAT + CELL2 + /* glsl */`uniform sampler2D uP;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 v = texelFetch(uVel, c, 0).xy; float o = texelFetch(uP, c, 0).x; o0 = store(vec4(wet(c - X) ? v.x - (o - texelFetch(uP, c - X, 0).x) / uH : 0.0, wet(c - Y) ? v.y - (o - texelFetch(uP, c - Y, 0).x) / uH : 0.0, 0.0, 0.0)); }`, { ...base, uP: null, uH: this.h });
    this.pRead = new Pass('flow-read', FLAT + 'void main() { o0 = vec4(flat2(vUv), 0.0, 1.0); }', base);
    this.pCarry = new Pass('flow-carry', FLAT + CELL2 + 'uniform float uN; void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 h = vec2(0.5 / uN, 0.0); o0 = store(vec4(flat2(vUv - h.xy).x * float(wet(c - X)), flat2(vUv - h.yx).y * float(wet(c - Y)), 0.0, 0.0)); }', { ...base, uN: size, uH: this.h });
    this.pCarryFilm = new Pass('film-carry', 'uniform sampler2D uSrc; void main() { o0 = store(textureLod(uSrc, vUv, 0.0)); }', { uSrc: null });
    // --- the film
    const over = /* glsl */`
      uniform sampler2D uVol; uniform vec3 uWN; uniform vec2 uWT; uniform float uShare;
      vec2 drift(vec2 u) { vec3 h = 0.5 / uWN, p = vec3(u.x, 1.0 - h.y, u.y); vec2 a = flat2(u); if (uShare <= 0.0) return a; vec2 b = vec2(vol(uVol, p + vec3(h.x, 0.0, 0.0), uWN, uWT).x, vol(uVol, p + vec3(0.0, 0.0, h.z), uWN, uWT).z); return a + uShare * (b - a); }
      uniform float uDt; vec2 trace(vec2 q, float dt) { vec2 a = hold(q - 0.5 * dt * drift(q) / (2.0 * BOX)); return hold(q - dt * drift(a) / (2.0 * BOX)); }`;
    const vw = { uVol: null, uWN: volume.V.n, uWT: volume.V.t, uShare: 0.6 };
    this.pFilmHat = new Pass('film-hat', FLAT + over + 'uniform sampler2D uSrc; void main() { if (length((vUv - 0.5) * 2.0 * BOX) > RW * 1.02) { o0 = vec4(0.0); return; } o0 = store(textureLod(uSrc, trace(vUv, uDt), 0.0)); }', { ...base, ...vw, uSrc: null, uDt: 0 });
    this.pFilm = new Pass('film', FLAT + over + /* glsl */`
      uniform sampler2D uSrc, uHat, uBulk; uniform vec3 uBN; uniform vec2 uBT; uniform float uN, uFade; uniform vec4 uA[8], uB[8], uC[8]; uniform int uCount;
      void main() {
        vec2 m = (vUv - 0.5) * 2.0 * BOX; if (length(m) > RW * 1.02) { o0 = vec4(0.0); return; }
        vec2 b = trace(vUv, uDt); vec4 fwd = textureLod(uHat, vUv, 0.0), s = fwd + 0.5 * (textureLod(uSrc, vUv, 0.0) - textureLod(uHat, trace(vUv, -uDt), 0.0)), lo = fwd, hi = fwd;
        for (int k = 0; k < 4; k++) { vec4 w = textureLod(uSrc, b + (vec2(k & 1, k >> 1) - 0.5) / uN, 0.0); lo = min(lo, w); hi = max(hi, w); }
        s = clamp(s, lo, hi);
        // liquid that rises replaces the film with what it brings; still liquid only diffuses
        vec3 p = vec3(vUv.x, 1.0 - 1.5 / uWN.y, vUv.y); float up = vol(uVol, p, uWN, uWT).y, below = vol(uBulk, vec3(vUv.x, 1.0 - 2.0 / uBN.y, vUv.y), uBN, uBT).x;
        s.x += (below - s.x) * (1.0 - exp(-uDt * (max(0.0, up) / 0.0015 + 0.22 + 14.0 * max(0.0, -up))));
        s.y *= exp(-uDt * uFade);
        for (int i = 0; i < uCount; i++) { vec2 d = uB[i].xy - uA[i].xy, q = m - uA[i].xy; q -= d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0); float w = exp(-0.5 * dot(q, q) / (uA[i].z * uA[i].z)); s = mix(s, max(s, uC[i]), w * uA[i].w); }
        o0 = store(clamp(s, vec4(0.0), vec4(1.0)));
      }`, { ...base, ...vw, uSrc: null, uHat: null, uBulk: null, uBN: volume.D.n, uBT: volume.D.t, uDt: 0, uN: film, uFade: 0.03, uA: v4(8), uB: v4(8), uC: v4(8), uCount: 0 });
    this.reset();
  }
  reset() { for (const p of [this.vel, this.prs, this.film]) p.clear(this.renderer); this.pushes.length = this.adds.length = 0; this.vel64.fill(0); this.renderer.setRenderTarget(null); }
  /** Takes over the flow and the film of a solver with another grid. */
  adopt(old) {
    const r = this.renderer; this.pCarry.set({ uVel: old.vel.tex, uVN: old.size }).render(r, this.vel.w); this.vel.swap(); this.pCarryFilm.set({ uSrc: old.film.tex }).render(r, this.film.w); this.film.swap();
    this.vel64.set(old.vel64); this.pushes = old.pushes; this.adds = old.adds; r.setRenderTarget(null);
  }
  /** Pushes the surface at (x, z): velocity (vx, vz), plus `spread` m/s outward from the centre. */
  push(x, z, radius, vx, vz, spread = 0) { this.pushes.push([x, z, radius, vx, vz, spread]); }
  /** Lays film along a line: amounts are (cream, foam, cocoa, spare), opacity 0..1. */
  lay(a, b, radius, amounts, opacity = 1) { this.adds.push([a, b, radius, amounts, opacity]); }
  step() {
    const r = this.renderer, dt = this.dt, V = this.volume;
    this.pHat.set({ uVel: this.vel.tex, uDt: dt }).render(r, this.velHat);
    const m = this.pMac, u = m.u, rod = this.rod; m.set({ uVel: this.vel.tex, uHat: this.velHat.texture, uDt: dt, uDrag: Math.sqrt(this.nu * 6) / CUP.DEPTH, uConfine: this.confine });
    u.uRodV.value.w = 0; if (rod) { u.uRod.value.set(rod.x - rod.vx * dt, rod.z - rod.vz * dt, rod.x, rod.z); u.uRodV.value.set(rod.vx, rod.vz, rod.r, 1); }
    const ps = this.pushes.splice(0, 8); ps.forEach((p, i) => { u.uPush.value[i].set(p[0], p[1], p[2], 0); u.uPushV.value[i].set(p[3], p[4], p[5], 0); }); u.uCount.value = ps.length;
    m.render(r, this.vel.w); this.vel.swap();
    const alpha = this.nu * dt / (this.h * this.h);
    if (alpha > 0.05) {
      const start = this.vel.r; let a = this.velHat, b = this.vel.w; this.pVisc.set({ uStart: start.texture, uAlpha: alpha });
      for (let i = 0; i < 21; i++) { this.pVisc.set({ uVel: i ? b.texture : start.texture }).render(r, a); const t = a; a = b; b = t; }
      if (b === this.velHat) this.pVisc.set({ uVel: b.texture }).render(r, a); this.vel.swap();
    }
    this.pDiv.set({ uVel: this.vel.tex }).render(r, this.div); this.pJac.set({ uDiv: this.div.texture });
    for (const w of this.weights) { this.pJac.set({ uP: this.prs.tex, uOmega: w }).render(r, this.prs.w); this.prs.swap(); }
    this.pGrad.set({ uVel: this.vel.tex, uP: this.prs.tex }).render(r, this.vel.w); this.vel.swap();
    const f = this.pFilm, w = f.u; this.pFilmHat.set({ uVel: this.vel.tex, uVol: V.vel.tex, uSrc: this.film.tex, uDt: dt }).render(r, this.filmHat);
    const add = this.adds.splice(0, 8); add.forEach((q, i) => { w.uA.value[i].set(q[0][0], q[0][1], q[2], q[4]); w.uB.value[i].set(q[1][0], q[1][1], 0, 0); w.uC.value[i].fromArray(q[3]); });
    f.set({ uVel: this.vel.tex, uVol: V.vel.tex, uBulk: V.dye.tex, uSrc: this.film.tex, uHat: this.filmHat.texture, uDt: dt, uCount: add.length }).render(r, this.film.w); this.film.swap();
    r.setRenderTarget(null);
  }
  /** Copies the flow to the CPU without stalling the GPU; vel64 (m/s) is a few frames old. */
  readback() { if (!this._busy) this.settled = this._readback(); }
  async _readback() {
    this._busy = true; const r = this.renderer; this.pRead.set({ uVel: this.vel.tex }).render(r, this.read); r.setRenderTarget(null);
    try { await r.readRenderTargetPixelsAsync(this.read, 0, 0, 64, 64, this._buf); if (this._buf instanceof Uint16Array) for (let i = 0; i < this._buf.length; i++) this.vel64[i] = THREE.DataUtils.fromHalfFloat(this._buf[i]); else this.vel64.set(this._buf); } catch { /* context lost */ }
    this._busy = false;
  }
  /** Surface velocity at (x, z) from the last readback. */
  sample(x, z, out) {
    const fx = Math.min(62.999, Math.max(0, (x / (2 * BOX) + 0.5) * 64 - 0.5)), fz = Math.min(62.999, Math.max(0, (z / (2 * BOX) + 0.5) * 64 - 0.5)), i = Math.floor(fx), j = Math.floor(fz), a = fx - i, b = fz - j, v = this.vel64, o = (j * 64 + i) * 4;
    for (let c = 0; c < 2; c++) out[c] = (v[o + c] * (1 - a) + v[o + 4 + c] * a) * (1 - b) + (v[o + 256 + c] * (1 - a) + v[o + 260 + c] * a) * b; return out;
  }
  dispose() { for (const k of Object.keys(this)) if (this[k]?.dispose && k !== 'renderer' && k !== 'volume') this[k].dispose(); }
}
const v4 = (n) => Array.from({ length: n }, () => new THREE.Vector4());

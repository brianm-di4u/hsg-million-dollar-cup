// Turns the wave modes into a height map on the GPU, and adds the slow parts of the surface: the dip of a vortex and the
// meniscus at the wall. Output texels: x height (m), y and z slope, w Laplacian (for caustics). Covers [-R, R] squared.
import * as THREE from 'three';
import { Pass, target } from '../render/fullscreen.js';
import { CUP, G } from './cup.js';

const N = 64;
/** Pressure of the surface flow, solved on a coarse grid: a spinning liquid is lower where the pressure is lower. */
export class FlowDip {
  constructor(R) {
    this.R = R; this.h = 2 * R / N; this.p = new Float32Array(N * N); this.out = new Float32Array(N * N); this.rhs = new Float32Array(N * N);
    this.in = new Uint8Array(N * N); this.cells = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) < N / 2 - 0.5) { this.in[j * N + i] = 1; this.cells++; }
    // flat lists for the relaxation: the wet cells, their neighbours (or themselves at the wall) and the wall's share
    this.idx = new Int32Array(this.cells); this.nb = new Int32Array(this.cells * 4); this.wall = new Float32Array(this.cells); this.src = new Float32Array(this.cells);
    let k = 0;
    for (let o = 0; o < N * N; o++) if (this.in[o]) {
      const x = o % N + 0.5 - N / 2, z = Math.floor(o / N) + 0.5 - N / 2, r = Math.hypot(x, z);
      [[-1, -1, 0], [1, 1, 0], [-N, 0, -1], [N, 0, 1]].forEach(([q, nx, nz], e) => { const w = this.in[o + q]; this.nb[k * 4 + e] = w ? o + q : o; if (!w) this.wall[k] += this.h * Math.max(0, (nx * x + nz * z) / r); });
      this.idx[k++] = o;
    }
    this.tex = new THREE.DataTexture(this.out, N, N, THREE.RedFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter;
  }
  /** vel: 64 x 64 x 4 array of (vx, vz, ...) in solver units; scale turns it into m/s. */
  update(vel, scale, dt, sweeps = 24) {
    const { p, rhs, h } = this, IN = this.in, v = (i, c) => vel[i * 4 + c] * scale;
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
      const o = j * N + i; if (!IN[o]) continue;
      const l = IN[o - 1] ? o - 1 : o, r = IN[o + 1] ? o + 1 : o, d = IN[o - N] ? o - N : o, u = IN[o + N] ? o + N : o;
      const ux = (v(r, 0) - v(l, 0)) / (2 * h), uz = (v(u, 0) - v(d, 0)) / (2 * h), wx = (v(r, 1) - v(l, 1)) / (2 * h), wz = (v(u, 1) - v(d, 1)) / (2 * h);
      rhs[o] = -(ux * ux + wz * wz + 2 * uz * wx) / G; // Laplacian of the head p / (rho g)
    }
    // the wall condition is the centripetal balance dp/dr = v_theta^2 / (g r), carried by a ghost value outside the cup
    const { idx, nb, wall, src } = this, n = idx.length, om = 1.7;
    for (let k = 0; k < n; k++) {
      const o = idx[k], i = o % N, j = (o - i) / N, x = (i + 0.5 - N / 2) * h, z = (j + 0.5 - N / 2) * h, r = Math.hypot(x, z) || 1;
      const vt = (-z * v(o, 0) + x * v(o, 1)) / r; src[k] = wall[k] * vt * vt / (G * r) - h * h * rhs[o];
    }
    for (let s = 0; s < sweeps; s++) for (let k = 0, q = 0; k < n; k++, q += 4) { const o = idx[k]; p[o] += om * (0.25 * (p[nb[q]] + p[nb[q + 1]] + p[nb[q + 2]] + p[nb[q + 3]] + src[k]) - p[o]); }
    let mean = 0; for (let o = 0; o < N * N; o++) if (IN[o]) mean += p[o]; mean /= this.cells;
    const k = 1 - Math.exp(-dt * 14); let low = 0;
    for (let o = 0; o < N * N; o++) if (IN[o]) { p[o] -= mean; const t = Math.max(-0.014, Math.min(0.010, p[o])); this.out[o] += (t - this.out[o]) * k; low = Math.min(low, this.out[o]); }
    this._extend(); this.depth = -low; this.tex.needsUpdate = true;
  }
  _extend() { // copy the wall value outward so filtering at the edge stays clean
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; if (this.in[o]) continue; const x = i + 0.5 - N / 2, z = j + 0.5 - N / 2, s = (N / 2 - 1.3) / Math.hypot(x, z); this.out[o] = this.out[Math.floor(z * s + N / 2) * N + Math.floor(x * s + N / 2)]; }
  }
  adopt(old) { this.p.set(old.p); this.out.set(old.out); this.depth = old.depth; this.tex.needsUpdate = true; }
  reset() { this.p.fill(0); this.out.fill(0); this.tex.needsUpdate = true; }
}

export class SurfaceMap {
  constructor(renderer, modes, size = 384) {
    this.renderer = renderer; this.modes = modes; this.dip = new FlowDip(CUP.R);
    const w = modes.radial, h = modes.mMax + 1;
    this.coef = new THREE.DataTexture(modes.coef, w, h, THREE.RGBAFormat, THREE.FloatType); this.coef.minFilter = this.coef.magFilter = THREE.NearestFilter;
    const canFloat = !!renderer.extensions.get('EXT_color_buffer_float');
    const type = canFloat ? THREE.FloatType : THREE.HalfFloatType;
    this.raw = target(size, size, { type, filter: THREE.NearestFilter }); this.map = target(size, size, { type: THREE.HalfFloatType });
    this.size = size;
    this.pSum = new Pass('surface-sum', /* glsl */`
      uniform sampler2D uCoef, uDip; uniform float uR; uniform vec4 uMen;
      float dip(vec2 uv) { // cubic B-spline over the 64 x 64 pressure grid
        vec2 q = uv * 64.0 - 0.5, i = floor(q), f = q - i; vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3; float s = 0.0;
        for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 w = vec2(x == 0 ? w0.x : x == 1 ? w1.x : x == 2 ? w2.x : w3.x, y == 0 ? w0.y : y == 1 ? w1.y : y == 2 ? w2.y : w3.y); s += w.x * w.y * texelFetch(uDip, clamp(ivec2(i) + ivec2(x - 1, y - 1), ivec2(0), ivec2(63)), 0).x; }
        return s;
      }
      void main() {
        vec2 q = (vUv * 2.0 - 1.0) * 1.03; float r = min(length(q), 1.0); vec2 dir = length(q) > 1e-5 ? normalize(q) : vec2(1.0, 0.0);
        ivec2 z = textureSize(uCoef, 0); float x = r * float(z.x - 1); int i = min(int(x), z.x - 2); float f = x - float(i);
        float dr = uR / float(z.x - 1); float c = 1.0, s = 0.0, h = 0.0;
        for (int m = 0; m < z.y; m++) {
          vec4 a = texelFetch(uCoef, ivec2(i, m), 0), b = texelFetch(uCoef, ivec2(i + 1, m), 0); vec2 cs = vec2(c, s);
          float p0 = dot(a.xy, cs), p1 = dot(b.xy, cs), t0 = dot(a.zw, cs) * dr, t1 = dot(b.zw, cs) * dr; // Hermite in radius: value and slope are both exact
          float f2 = f * f, f3 = f2 * f; h += p0 * (2.0 * f3 - 3.0 * f2 + 1.0) + t0 * (f3 - 2.0 * f2 + f) + p1 * (3.0 * f2 - 2.0 * f3) + t1 * (f3 - f2);
          float n = c * dir.x - s * dir.y; s = s * dir.x + c * dir.y; c = n;
        }
        o0 = vec4(h + dip(dir * r * 0.5 + 0.5) + uMen.x * exp(-(1.0 - r) * uR / uMen.y), 0.0, 0.0, 1.0);
      }`, { uCoef: this.coef, uDip: this.dip.tex, uR: CUP.R, uMen: new THREE.Vector4(0.0016, 0.0023, 0, 0) });
    this.pNormal = new Pass('surface-normal', /* glsl */`
      uniform sampler2D uSrc; uniform float uH; float h(ivec2 p) { return texelFetch(uSrc, clamp(p, ivec2(0), textureSize(uSrc, 0) - 1), 0).x; }
      void main() { ivec2 p = ivec2(gl_FragCoord.xy); ivec2 e = ivec2(1, 0); float c = h(p), l = h(p - e.xy), r = h(p + e.xy), d = h(p - e.yx), u = h(p + e.yx);
        o0 = vec4(c * 1000.0, (r - l) / (2.0 * uH), (u - d) / (2.0 * uH), (l + r + d + u - 4.0 * c) / (uH * uH)); }`, { uSrc: this.raw.texture, uH: 2.06 * CUP.R / size });
  }
  /** Texture: height in millimetres (half floats keep more precision that way), slopes, Laplacian. uv = p / (2.06 R) + 0.5. */
  update() {
    this.modes.synthesize(); this.coef.needsUpdate = true;
    this.pSum.render(this.renderer, this.raw); this.pNormal.render(this.renderer, this.map); this.renderer.setRenderTarget(null);
  }
  get tex() { return this.map.texture; }
  dispose() { for (const o of [this.coef, this.dip.tex, this.raw, this.map, this.pSum, this.pNormal]) o.dispose(); }
}

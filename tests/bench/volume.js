import * as THREE from 'three';
import { VolumeSolver, VOLUME_GLSL } from '../../src/physics/volume3d.js';
import { Pass } from '../../src/render/fullscreen.js';
import { CUP } from '../../src/physics/cup.js';
const r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true, powerPreference: 'high-performance' });
r.setPixelRatio(1); r.setSize(1280, 960, false); const gl = r.getContext();
const q = new URLSearchParams(location.search); const s = new VolumeSolver(r, q.get('small') ? { grid: [64, 32, 64], dye: [96, 48, 96] } : {});
const view = new Pass('slice', VOLUME_GLSL + `uniform sampler2D uDye, uVel; uniform vec3 uN, uVN; uniform vec2 uT, uVT; uniform int uMode;
void main(){ vec2 a = vUv; vec3 p = uMode == 0 ? vec3(a.x, a.y, 0.5) : vec3(a.x, 1.0 - a.y * 0.5, a.y); if (uMode == 1) p = vec3(a.x, 0.985, 1.0 - a.y); vec3 m = metres(p); if (!liquidAt(m)) { o0 = vec4(0.35,0.35,0.35,1.0); return; }
 if (uMode == 2) { p = vec3(a.x, a.y, 0.5); m = metres(p); if (!liquidAt(m)) { o0 = vec4(0.35,0.35,0.35,1.0); return; } vec3 v = vol(uVel, p, uVN, uVT).xyz; o0 = vec4(v * 3.0 + 0.5, 1.0); return; }
 vec3 T = vec3(1.0); float n = 40.0; if (uMode == 0) { float c = 0.0; for (float i = 0.0; i < n; i++) { vec3 w = p; w.z = (i + 0.5) / n; if (liquidAt(metres(w))) c += vol(uDye, w, uN, uT).x; } c *= 2.0 * BOX / n; o0 = vec4(pow(mix(vec3(0.36,0.17,0.06), vec3(0.98,0.93,0.84), 1.0 - exp(-c * 260.0)), vec3(0.8)), 1.0); return; }
 float c = vol(uDye, p, uN, uT).x; o0 = vec4(mix(vec3(0.12,0.05,0.02), vec3(0.97,0.9,0.8), 1.0 - exp(-c * 7.0)), 1.0); }`,
{ uDye: null, uVel: null, uN: s.D.n, uT: s.D.t, uVN: s.V.n, uVT: s.V.t, uMode: 0 });
window.draw = () => { r.setRenderTarget(null); [[0, 0, 0], [1, 640, 0], [2, 0, 480]].forEach(([m, x, y]) => { r.setViewport(x, y, 640, m === 1 ? 640 : 300); view.set({ uDye: s.dye.tex, uVel: s.vel.tex, uMode: m }).render(r, null); }); r.setViewport(0, 0, 1280, 960); };
const half = (t, A, chans) => { const w = A.w, h = A.h, b = new Float32Array(w * h * 4); r.setRenderTarget(t); gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, b); r.setRenderTarget(null); return b; };
window.stats = () => { const d = half(s.dye.r, s.D), v = half(s.vel.r, s.V); let m = 0, hi = 0, bad = 0; for (let i = 0; i < d.length; i += 4) { m += d[i]; if (!(d[i] >= 0)) bad++; } for (let i = 0; i < v.length; i += 4) { const e = Math.hypot(v[i], v[i + 1], v[i + 2]); if (e > hi) hi = e; if (!isFinite(e)) bad++; }
  // residual divergence, as a share of the velocity gradient scale
  s.pDiv.set({ uVel: s.vel.tex, uH: s.h }).render(r, s.div); const g = half(s.div, s.V), mk = half(s.mask, s.V); let dd = 0, n = 0, ke = 0; for (let i = 0; i < g.length; i += 4) if (mk[i] > 0.5) { dd += g[i] ** 2; ke += v[i] ** 2 + v[i + 1] ** 2 + v[i + 2] ** 2; n++; }
  const vol1 = 4 * CUP.RIM_R ** 2 * CUP.DEPTH / (s.D.n.x * s.D.n.y * s.D.n.z);
  return { creamMl: m * vol1 * 1e6, maxSpeed: hi, rmsSpeed: Math.sqrt(ke / n), rmsDiv: Math.sqrt(dd / n), bad, cells: n }; };
window.run = (n, fn) => { for (let i = 0; i < n; i++) { fn && fn(i); s.step(null, 0); } };
window.pour = (n, x = 0.012, sp = 0.7) => run(n, () => { s.jet = { x, z: 0, r: 0.0025, depth: 0.03, speed: sp, gain: 0.55 }; s.add([x, CUP.DEPTH, 0], [x, CUP.DEPTH - 0.014, 0], 0.0026, [0.16, 0.16, 0, 0]); });
window.stir = (n, rate = 9, rad = 0.028) => run(n, (i) => { const a = i / 60 * rate; s.rod = { ax: rad * Math.cos(a), ay: 0.008, az: rad * Math.sin(a), bx: rad * Math.cos(a), by: 0.06, bz: rad * Math.sin(a), r: 0.003, vx: -rad * rate * Math.sin(a), vz: rad * rate * Math.cos(a) }; });
window.time = (n) => { const px = new Uint8Array(4); gl.finish(); s.step(null, 0); r.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t = performance.now(); run(n); r.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return (performance.now() - t) / n; };
window.half = half; window.s = s; window.gpu = gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || gl.RENDERER); window.ready = true;

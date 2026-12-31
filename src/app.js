// Joins the stage, the camera, the pointer and the interface.
import * as THREE from 'three';
import { Stage, EFFECTS } from './render/stage.js';
import { TIERS, ORDER, guess, Governor } from './render/quality.js';
import { Orbit } from './camera.js';
import { LIQUID_Y, RIM_Y, CUP } from './physics/cup.js';
import { VIEWS } from './render/light.js';

export class App {
  constructor(canvas, assets, { onTier, onState } = {}) { this.canvas = canvas; this.assets = assets; this.onTier = onTier || (() => {}); this.onState = onState || (() => {}); this.tool = 'stir'; this.running = false; this.paused = false; this.last = 0; this.auto = true; this.gov = new Governor(); this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.ray = new THREE.Raycaster(); this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -LIQUID_Y); this.v = new THREE.Vector3(); this.fps = 0; this.pointers = new Map(); this.quiet = 0; }
  async load(tier, progress) {
    const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) throw Object.assign(new Error('no webgl2'), { code: 'webgl2' }); if (!gl.getExtension('EXT_color_buffer_float')) throw Object.assign(new Error('no float targets'), { code: 'float' }); this.auto = !tier || tier === 'auto'; const pick = this.auto ? guess(gl, matchMedia('(pointer: coarse)').matches) : tier; gl.getExtension('WEBGL_lose_context')?.loseContext();
    this.stage = await Stage.load(this.canvas, this.assets, pick, progress); this.orbit = new Orbit(this.stage.camera); this.orbit.drift = this.still ? 0 : 1; if (this.still) { this.stage.on.wind = false; this.stage.sync(); } this._bind(); this.resize(); this.onTier(pick, this.auto);
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.stop(); this.onState('lost'); }); return this;
  }
  get sim() { return this.stage.sim; }
  resize() { const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.orbit.fit(w / h); this.stage.resize(w, h, Math.min(devicePixelRatio || 1, 2)); this.dirty = true; if (this.running) this.stage.frame(0, false); /* a new size empties the canvas, and the next frame may be a while away */ }
  setTier(name) { this.auto = name === 'auto'; const t = this.auto ? this.stage.tier : name; this.stage.squeeze = 1; if (t !== this.stage.tier) this.stage.setTier(t); else this.resize(); this.gov.reset(); this.gov.off = false; this.first = null; this.onTier(t, this.auto); }
  setEffect(k, on) { this.stage.on[k] = on; if (k === 'damping') this.orbit.damped = on; this.stage.sync(); this.dirty = true; }
  start() { if (this.running) return; this.running = true; this.last = 0; let wait = 0, gap = 0; const loop = (t) => { if (!this.running) return; this.raf = requestAnimationFrame(loop); const dt = this.last ? (t - this.last) / 1000 : 1 / 60; this.last = t; gap += dt; wait += dt;
    if (wait < 1 / 60 - 0.003) return; /* the liquid moves 60 times a second. On faster screens the pictures in between would show nothing new and only keep the graphics card busy */ wait = Math.min(1 / 60, Math.max(-0.002, wait - 1 / 60)); /* a little may be owed, so that 120 and 144 Hz screens settle at 60 too */ const all = gap; gap = 0; this.tick(all); }; this.raf = requestAnimationFrame(loop); }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  tick(real) {
    const dt = Math.min(real, 0.15), s = this.stage; this.fps += (1 / Math.max(real, 1e-3) - this.fps) * 0.05; if (this.held && !this.paused) this._apply(); this.sim.each = this.keyStir; this.orbit.update(dt, s.time); const p = s.post; const want = this.focusAt ? this.focusAt.distanceTo(s.camera.position) : this.restFocus(); const f = this.v.set(0, 0, -1).applyQuaternion(s.camera.quaternion).normalize(); const c = this.focusAt ? f.dot(this.focusAt.clone().sub(s.camera.position)) : want; p.focus += (c - p.focus) * (1 - Math.exp(-dt * 4)); p.aperture = this.orbit.now.fstop; this.sim.took = real; s.frame(dt, !this.paused);
    if (this.auto && !document.hidden) { const g = this.gov.tick(real); if (g < 0) this._cheaper(g < -1); } this.after?.(dt);
  }
  /** One step down: fewer pixels first, or a whole level when frames are far too slow. If the lowest step is no faster than the first one was, the browser itself caps the frame rate (battery saver does this), so the better picture comes back. */
  _cheaper(lots) {
    const s = this.stage, i = ORDER.indexOf(s.tier), was = this.first ||= { mid: this.gov.mid, tier: s.tier, squeeze: s.squeeze || 1 };
    if (i === 0 && !s.lite) s.setLite(true);
    else if (i === 0 && (s.squeeze || 1) <= 0.75) { this.gov.off = true; if (this.gov.mid > was.mid * 0.9) { s.squeeze = was.squeeze; s.setLite(false); if (was.tier !== s.tier) s.setTier(was.tier); this.resize(); } }
    else if ((s.squeeze || 1) > 0.75 && !(lots && i > 0)) { s.squeeze = (s.squeeze || 1) * 0.84; this.resize(); } else if (i > 0) { s.squeeze = 1; s.setTier(ORDER[i - 1]); this.resize(); }
    this.onTier(s.tier, true);
  }
  // --- pointer: on the drink it uses the tool, anywhere else it turns the camera
  _hit(e) { const b = this.canvas.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 2 - 1, y = 1 - (e.clientY - b.top) / b.height * 2; this.ray.setFromCamera({ x, y }, this.stage.camera); return this.ray.ray.intersectPlane(this.plane, new THREE.Vector3()); }
  _onCup(h) { return h && Math.hypot(h.x, h.z) < CUP.R * 1.12 && this._seen(h); }
  _seen(h) { const c = this.stage.camera.position, d = h.clone().sub(c), t = (RIM_Y - c.y) / d.y; if (c.y < RIM_Y) return false; const x = c.x + d.x * t, z = c.z + d.z * t; return Math.hypot(x, z) < CUP.RIM_R * 1.04; }
  _bind() {
    const c = this.canvas; c.style.touchAction = 'none';
    c.addEventListener('pointerdown', (e) => { if (e.button > 0 && e.pointerType === 'mouse') { this.pointers.set(e.pointerId, [e.clientX, e.clientY]); this.mode = 'turn'; return; } c.setPointerCapture?.(e.pointerId); this.pointers.set(e.pointerId, [e.clientX, e.clientY]); this.onState('touch'); if (this.pointers.size === 2) { this._end(); this.mode = 'pinch'; this.pinch = 0; return; } const h = this._hit(e); if (this._onCup(h) && !this.paused) { this.mode = 'tool'; this.at = h; this.held = true; this.first = true; this.focusAt = new THREE.Vector3(h.x, LIQUID_Y, h.z); this._apply(); } else this.mode = 'turn'; });
    c.addEventListener('pointermove', (e) => { const p = this.pointers.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') { const h = this._hit(e); c.style.cursor = this._onCup(h) ? 'crosshair' : 'grab'; } return; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (this.mode === 'tool') { const h = this._hit(e); if (h) { this.at = h; this.focusAt?.set(h.x, LIQUID_Y, h.z).clampLength(0, 0.09); } } else if (this.mode === 'turn') this.orbit.turn(dx * 0.0052, dy * 0.0045); else if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (this.pinch) this.orbit.zoom(this.pinch / d); this.pinch = d; this.orbit.turn(dx * 0.0026, dy * 0.0022); } });
    const up = (e) => { this.pointers.delete(e.pointerId); if (!this.pointers.size) { this._end(); this.mode = ''; } else if (this.mode === 'pinch') this.mode = 'turn'; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('lostpointercapture', up); c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.orbit.zoom(Math.exp(clampW(e.deltaY * (e.deltaMode === 1 ? 18 : 1)) * 0.0011)); }, { passive: false }); c.addEventListener('dblclick', (e) => { const h = this._hit(e); if (!this._onCup(h)) this.orbit.to('hero'); }); new ResizeObserver(() => { if (this.stage) this.resize(); }).observe(c);
  }
  _apply() {
    const s = this.sim, p = this.at; if (!p) return; const now = performance.now(); if (this.tool === 'stir') s.stirTo(p.x, p.z); else if (this.tool === 'pour') { s.pourAt(p.x, p.z, true); if (s.full) this.onState('full'); } else if (this.tool === 'cocoa') { if (now - (this.tSift || 0) > 40) { this.tSift = now; s.cocoa(p.x, p.z, 0.8); this.onState('cocoa'); } } else if (this.tool === 'tea') { if (this.first) { s.dropTea(p.x, p.z); } } else if (this.tool === 'tap' && this.first) s.tap(p.x, p.z); this.first = false; this.onState('use');
  }
  /** Where the lens looks when nothing is going on: a little in front of the cup's middle, or, from low down, the near side of the glass cup, where the cream shows. */
  restFocus() { const c = this.stage.camera.position, d = this.v.set(0, 0.060, 0).distanceTo(c), flat = Math.hypot(c.x, c.z), k = this.stage.cupKind === 'glass' ? Math.min(1, Math.max(0, (0.95 - Math.atan2(c.y - 0.06, flat)) / 0.4)) : 0; return d * 0.955 * (1 - k) + k * this.v.set(c.x / flat * 0.036, 0.050, c.z / flat * 0.036).distanceTo(c); }
  _end() { if (!this.held) return; this.held = false; this.sim.stirEnd(); this.sim.pourAt(this.sim.jug.tx, this.sim.jug.tz, false); setTimeout(() => { if (!this.held) this.focusAt = null; }, 1200); }
  /** The same actions for buttons and keys: runs the tool at a spot for a while. */
  auto_(tool, seconds) { const s = this.sim, t0 = s.clock; if (tool === 'pour') s.pourAt(0.012, -0.004, true); this.keyStir = () => { const s = this.sim, t = s.clock - t0; /* the simulation is replaced when the quality level changes */ if (tool === 'stir') { const a = t * 8.5, r = 0.028 * Math.min(1, t * 2); s.stirTo(r * Math.cos(a), r * Math.sin(a)); } if (tool === 'cocoa' && Math.random() < 0.5) { const a = Math.random() * 6.28, r = 0.03 * Math.sqrt(Math.random()); s.cocoa(r * Math.cos(a), r * Math.sin(a), 0.7); } if (t > seconds) { this.keyStir = null; s.stirEnd(); if (tool === 'pour') s.pourAt(0.012, -0.004, false); } }; if (tool === 'tea') { s.dropTea(0.006, 0); this.keyStir = null; } if (tool === 'tap') { s.tap(0, 0.004); this.keyStir = null; } }
}
const clampW = (x) => Math.min(240, Math.max(-240, x));
export { EFFECTS, TIERS, ORDER, VIEWS };

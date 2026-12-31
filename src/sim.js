// Runs the drink: ties the flat surface flow, the 3D volume, the wave modes, the pour and the heat together, and turns
// what the visitor does into forces. Units are metres and seconds; the origin is the table top under the cup.
import * as THREE from 'three';
import { CUP, LIQUID_Y, RIM_Y, LIQUIDS, BOX, innerRadius } from './physics/cup.js';
import { SurfaceModes } from './physics/surface-modes.js';
import { SurfaceMap } from './physics/surface-gpu.js';
import { SurfaceFlow } from './physics/surface2d.js';
import { VolumeSolver } from './physics/volume3d.js';
import { Droplets, Bubbles, jetPath, breakupTime } from './physics/pour.js';
import { Heat } from './physics/heat.js';
import { VIEWS } from './render/light.js';

const DT = 1 / 60, R = CUP.R, PARK = VIEWS.jug.park, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (t) => t * t * (3 - 2 * t);
export const LIP = new THREE.Vector3(0.0360, 0.0870, 0); // where the stream leaves the jug, just above the rim of its spout, in its own frame
/** Points on the jug's outside, for keeping it clear of the cup. */
const HULL = [[-0.0480, 0.047, 0], [-0.0400, 0.033, 0]]; for (const [r, y] of [[0.0255, 0], [0.0318, 0.008], [0.0322, 0.018], [0.0312, 0.032], [0.0272, 0.047], [0.0232, 0.058]]) for (let i = 0; i < 16; i++) HULL.push([r * Math.cos(i * Math.PI / 8), y, r * Math.sin(i * Math.PI / 8)]);
/** Upward pull per unit of each dye, in g: cream, its chill, chill from the cooling surface, tea. */
const BUOY = { coffee: { hot: [0.010, -0.040, -0.0035, -0.0004], cold: [-0.0020, -0.0010, 0, -0.0004] }, water: { hot: [-0.004, -0.036, -0.0035, -0.0010], cold: [-0.0035, -0.0010, 0, -0.0010] }, honey: { hot: [0.20, 0, 0, 0], cold: [0.20, 0, 0, 0] }, cream: { hot: [0.008, 0.010, -0.0015, 0], cold: [0.002, 0, 0, 0] } };
export const FILM = { coffee: 0.75, water: 0.25, honey: 1, cream: 0.95 };

export class Sim {
  constructor(renderer, q) {
    this.renderer = renderer; this.liquid = 'coffee'; this.heat = new Heat(); this.rnd = Math.random; this.clock = 0; this.acc = 0; this.pace = 1 / 60; this.frame = 0; this.events = [];
    this.modes = new SurfaceModes({ R, H: CUP.DEPTH, liquid: LIQUIDS.coffee, film: FILM.coffee, kRMax: q.waves }); this.surface = new SurfaceMap(renderer, this.modes, q.surface);
    this.volume = new VolumeSolver(renderer, { grid: q.grid, dye: q.dye, iterations: q.sweeps }); this.flow = new SurfaceFlow(renderer, this.volume, { size: q.flow, film: q.film, iterations: q.sweeps });
    this.drops = new Droplets(160); this.bubbles = new Bubbles(260); this.spots = Array.from({ length: 12 }, () => ({ x: 0, z: 0, r: 0, a: 0, kind: 1 })); this.spot = 0;
    this.rod = { x: 0.024, z: 0.03, vx: 0, vz: 0, in: 0, tx: 0.024, tz: 0.03, held: false, tilt: 0 }; this.rebound = []; this.jug = { t: 0, tilt: 0, x: 0.012, z: -0.006, tx: 0.012, tz: -0.006, on: false, head: 0, tail: 1, flowing: 0, rate: 0, pos: new THREE.Vector3(...PARK), swing: 0 };
    this.path = new Float32Array(64 * 4); this.nudge = { x: 0, z: 0, vx: 0, vz: 0 }; this.creamMl = 0; this.wet = 0; this.confine = 0; this.pourKind = 'cream'; this.setLiquid('coffee');
  }
  setLiquid(name) { this.liquid = name; this.pourKind = name === 'cream' ? 'espresso' : 'cream'; this.props = LIQUIDS[name]; this.modes.film = FILM[name]; this.modes.setLiquid(this.props); this.reset(); }
  /** Carries a running drink over from another quality level: motion, waves, cream, leaves, the jug in mid-pour, all of it. */
  adopt(old) {
    for (const k of ['liquid', 'pourKind', 'props', 'heat', 'clock', 'acc', 'pace', 'frame', 'events', 'drops', 'bubbles', 'spots', 'spot', 'rod', 'rebound', 'jug', 'path', 'jet', 'nudge', 'creamMl', 'brew', 'wet', 'confine', 'leaves', 'foam', 'tilt', 'yaw', 'fill', 'breakup', 'each']) this[k] = old[k];
    this.modes.film = old.modes.film; this.modes.setLiquid(this.props); this.modes.adopt(old.modes); this.surface.dip.adopt(old.surface.dip); this.flow.adopt(old.flow); this.volume.adopt(old.volume); this._thermal(); this.surface.update(); this.ready = true;
  }
  setHeat(state) { this.heat.set(state); this._thermal(); }
  _thermal() { const b = BUOY[this.liquid][this.heat.state === 'hot' ? 'hot' : 'cold'], k = this.heat.state === 'hot' ? this.heat.skin : 1; this.volume.setBuoyancy(b[0], b[1] * k, b[2] * k, b[3]); this.volume.cool = this.heat.state === 'hot' && this.liquid !== 'honey' ? 0.9 * this.heat.skin : 0; const nu = this.props.nu * (this.heat.state === 'hot' ? 1 : this.liquid === 'honey' ? 3 : 2.9); this.volume.nu = this.flow.nu = nu; }
  reset() { this.volume.reset(); this.flow.reset(); this.modes.reset(); this.surface.dip.reset(); this.bubbles.n = 0; this.drops.n = 0; this.creamMl = this.brew = 0; this.rebound.length = 0; Object.assign(this.jug, { on: false, head: 0, tail: 1, flowing: 0 }); this.leaves = []; this.foam = 0; this.wet = 0; this.tea?.reset(); this.flow.uFoam = 0; const s = this.heat.state; this.heat.set(s); this._thermal(); if (this.liquid === 'coffee') this._crema(); }
  _crema() { for (let i = 0; i < 26; i++) { const a = this.rnd() * 6.2832, r = R * (0.90 + 0.07 * this.rnd()); this.bubbles.add(Math.cos(a) * r, Math.sin(a) * r, 0.0004 + 0.0009 * this.rnd() ** 2, 25 + 90 * this.rnd()); } }
  // --- what the visitor can do
  stirTo(x, z) { const r = Math.hypot(x, z), lim = R * 0.80; if (r > lim) { x *= lim / r; z *= lim / r; } this.rod.tx = x; this.rod.tz = z; this.rod.held = true; }
  stirEnd() { this.rod.held = false; }
  pourAt(x, z, on) { const r = Math.hypot(x, z), lim = R * 0.72; if (r > lim) { x *= lim / r; z *= lim / r; } this.jug.tx = x; this.jug.tz = z; this.jug.on = on; }
  cocoa(x, z, amount = 1) { const r = 0.010; for (let i = 0; i < 4; i++) { const a = this.rnd() * 6.2832, d = r * Math.sqrt(this.rnd()), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (Math.hypot(X, Z) > R * 0.96) continue; this.flow.lay([X, Z], [X, Z], 0.0035 + 0.003 * this.rnd(), [0, 0, 0.55 * amount, 0], 0.30); } this.modes.addImpulse(x, z, 0.004, 1e-6); }
  dropTea(x, z) { this.tea?.drop(x, z); for (let i = 0; i < 8; i++) { const a = i * 2.4 + this.rnd(), r = 0.018 * Math.sqrt((i + 0.5) / 8); this.leaves.push({ x: x + r * Math.cos(a), y: CUP.DEPTH - 0.002, z: z + r * Math.sin(a), age: 0, soak: 2 + 7 * this.rnd() }); } if (this.leaves.length > 32) this.leaves.splice(0, 8); this.modes.addVolume(x, z, 0.012, 6e-9); this.events.push(['tea']); }
  /** Lets one drop of the drink fall from just above the cup. It lands about an eighth of a second later. */
  tap(x, z) { this.drops.add(x, RIM_Y + 0.090, z, 0.0021, 0, 0, 0, 0); }
  bump(ax, az) { this.nudge.vx += ax; this.nudge.vz += az; }
  // --- time
  /** Keeps up with the clock down to 7 frames a second. Slow devices solve the flow in fewer, longer steps; everything light keeps its 60 a second. */
  advance(real, maxSteps = 9) {
    this.acc = Math.min(this.acc + real, maxSteps * DT); this.pace += (Math.min(real, 0.2) - this.pace) * 0.1; const n = Math.floor((this.acc + 1e-6) / DT), stride = n > 6 ? 3 : this.pace > 1 / 42 || n > 2 ? 2 : 1; this.acc -= n * DT;
    for (let i = 0; i < n; i += stride) this.step(Math.min(stride, n - i)); if (n || !this.ready) { this.surface.update(); this.ready = true; } return n;
  }
  /** Runs `ticks` sixtieths of a second with one solve of the flow at the end. */
  step(ticks = 1) {
    const dt = ticks * DT; for (let i = 0; i < ticks; i++) { this.each?.(); this._tick(); }
    if (this.volume.jet) this.volume.jet.gain = 1 - 0.45 ** ticks; this.flow.confine = this.confine; this.flow.dt = this.volume.dt = dt;
    this.flow.step(); this.volume.step(this.flow.vel.tex, this.flow.size); this.tea?.step(this.volume.vel.tex, this.flow.vel.tex, dt); this.solves = (this.solves || 0) + 1; if (ticks > 1 || this.solves % 2 === 0) this.flow.readback(); this.surface.dip.update(this.flow.vel64, 1, dt, 14);
  }
  _tick() {
    this.clock += DT; const hot = this.heat.state === 'hot'; this.heat.step(DT, 6); if (++this.frame % 30 === 0) this._thermal();
    this._rod(); this._jug(); this._cup(); this._brew();
    this.modes.step(DT);
    this.bubbles.step(DT, (x, z, o) => this.flow.sample(x, z, o)); for (let i = this.rebound.length - 1; i >= 0; i--) { const q = this.rebound[i]; if ((q.t -= DT) <= 0) { this.drops.add(q.x, LIQUID_Y + 0.0015, q.z, 0.0012, (this.rnd() - 0.5) * 0.03, q.v, (this.rnd() - 0.5) * 0.03, q.kind); this.rebound.splice(i, 1); } } this.drops.step(DT, (x, z, r, vy, kind, where) => this._land(x, z, r, vy, kind, where)); for (const s of this.spots) if (s.a > 0) s.a = Math.max(0, s.a - DT / 240);
    const a = this.modes.activity; this.wet = Math.max(this.wet - DT * 0.00006, Math.min(0.0075, Math.abs(this.modes.heightAt(R * 0.98, 0)) * 1.2 + Math.abs(this.modes.heightAt(0, R * 0.98)) * 1.2 + (this.surface.dip.depth || 0) * 0.7)); void hot; void a;
  }
  _rod() {
    const s = this.rod; s.in = clamp(s.in + (s.held ? DT / 0.30 : -DT / 0.85), 0, 1); if (s.in <= 0) { s.vx = s.vz = 0; s.x = s.tx; s.z = s.tz; this.flow.rod = this.volume.rod = null; return; }
    const w = 26, ax = (s.tx - s.x) * w * w - 2 * w * s.vx, az = (s.tz - s.z) * w * w - 2 * w * s.vz; s.vx += ax * DT; s.vz += az * DT; const v = Math.hypot(s.vx, s.vz), top = 0.62; if (v > top) { s.vx *= top / v; s.vz *= top / v; } s.x += s.vx * DT; s.z += s.vz * DT; const l = Math.hypot(s.x, s.z), lim = R * 0.82; if (l > lim) { s.x *= lim / l; s.z *= lim / l; }
    if (s.in < 0.55) { this.flow.rod = this.volume.rod = null; return; }
    const r = 0.0032, y0 = 0.007 + (1 - s.in) * 0.09, lean = this.rodLean(); this.flow.rod = { x: s.x, z: s.z, vx: s.vx, vz: s.vz, r }; const d = CUP.DEPTH - y0; this.volume.rod = { ax: s.x - lean.x * d, ay: y0, az: s.z - lean.z * d, bx: s.x, by: CUP.DEPTH, bz: s.z, r, vx: s.vx, vz: s.vz };
    this.modes.addWake(s.x, s.z, s.vx, s.vz, 0.0036, d, DT); if (v > 0.30 && this.rnd() < (v - 0.28) * 0.5) this.bubbles.add(s.x - s.vx / v * 0.004 + (this.rnd() - 0.5) * 0.003, s.z - s.vz / v * 0.004 + (this.rnd() - 0.5) * 0.003, 0.0004 + 0.0008 * this.rnd() ** 2, 1.5 + 6 * this.rnd());
  }
  /** Slope of the rod: how far it leans outward per metre of height. */
  rodLean() { const s = this.rod; return { x: 0.30 + s.x * 5 + s.vx * 0.16, z: 0.42 + s.z * 4 + s.vz * 0.16 }; }
  _jug() {
    const j = this.jug, k = 1 - Math.exp(-DT * 9); j.x += (j.tx - j.x) * k; j.z += (j.tz - j.z) * k; const want = j.on ? 1 : 0; j.t = clamp(j.t + (want ? DT / 0.75 : (j.tail < 1 ? 0 : -DT / 0.95)), 0, 1); const e = ease(j.t);
    const goal = j.on && j.t > 0.72 ? 1 : 0; j.tilt += (goal - j.tilt) * (1 - Math.exp(-DT * (goal ? 4.2 : 6.5))); const fill = this.fill = Math.max(0.036, 0.070 - this.creamMl / 2640), need = Math.atan2(LIP.y - fill, LIP.x); this.tilt = j.tilt * (need / 0.80 + 0.10) + e * 0.05; // a fuller jug pours sooner
    const yaw = this.yaw = Math.PI * 0 + 0.52 * e + (1 - e) * Math.atan2(PARK[2], -PARK[0]); const c = Math.cos(this.tilt), s = Math.sin(this.tilt), lx = LIP.x * c + LIP.y * s, ly = -LIP.x * s + LIP.y * c; // tilts toward its lip
    const out = 0.020, lipY = LIQUID_Y + 0.066, tx = j.x - out * Math.cos(yaw), tz = j.z + out * Math.sin(yaw); const P = j.pos; const up = Math.sin(e * Math.PI) * 0.045; P.set(PARK[0] + (tx - lx * Math.cos(yaw) - PARK[0]) * e, PARK[1] + (lipY - ly) * e + up, PARK[2] + (tz + lx * Math.sin(yaw) - PARK[2]) * e); j.e = e; if (e > 0) { const cy = Math.cos(yaw), sy = Math.sin(yaw); let up = 0; for (const [x, y, z] of HULL) { const a = x * c + y * s, X = P.x + a * cy + z * sy, Z = P.z - a * sy + z * cy; up = Math.max(up, RIM_Y + 0.006 - 3 * Math.max(0, Math.hypot(X, Z) - CUP.RIM_R - 0.010) - (P.y - x * s + y * c)); } P.y += up; }
    j.level = P.y + Math.min(fill * c, ly - 0.0004); // the surface stays level and never stands above the lip
    const lip = [P.x + lx * Math.cos(yaw), P.y + ly, P.z - lx * Math.sin(yaw)]; const rate = clamp((j.tilt - 0.80) / 0.16, 0, 1); j.rate = rate; const v0 = 0.24 + 0.16 * rate, r0 = 0.0016 + 0.0016 * rate; const q = jetPath(lip, [Math.cos(yaw) * v0, -0.12, -Math.sin(yaw) * v0], r0, 64, LIQUID_Y - 0.0005, this.path); this.jet = q; const adv = DT / q.time;
    if (rate > 0.02) { if (!j.flowing) { j.flowing = 1; j.head = 0; j.tail = 0; } j.head = Math.min(1, j.head + adv); } else if (j.flowing) { j.tail = Math.min(1, j.tail + adv); j.head = Math.min(1, j.head + adv); if (j.tail >= 1) { j.flowing = 0; j.tail = 1; if (this.rnd() < 0.9) this.drops.add(lip[0], lip[1], lip[2], 0.0016, 0, 0, 0, 1); } }
    const hits = j.flowing && j.head >= 1 && j.tail < 1; this.volume.jet = null; this.breakup = clamp(q.time / breakupTime(r0, 1010, 0.045), 0, 1.4);
    if (hits) {
      const i = 63 * 4, x = this.path[i], z = this.path[i + 2], r = Math.max(0.0011, this.path[i + 3]), v = q.speed, Q = Math.PI * r0 * r0 * Math.hypot(v0, 0.12), inside = Math.hypot(x, z) < R * 0.97; this.creamMl += Q * DT * 1e6; j.hit = [x, z, r, v];
      if (inside) {
        const H = CUP.DEPTH, L = 0.020 * clamp(v / 1.2, 0.4, 1.3), sg = 0.0029, amt = Math.min(0.95, Q * DT / (2 * Math.PI * sg * sg * (L + 2.5 * sg))); this.volume.jet = { x, z, r: Math.max(0.0026, r * 1.2), depth: 0.026 * v / 1.2, speed: v * 0.62, vx: Math.cos(yaw) * v0 * 0.6, vz: -Math.sin(yaw) * v0 * 0.6, gain: 0.55 }; this.volume.add([x, H, z], [x + Math.cos(yaw) * 0.004, H - L, z - Math.sin(yaw) * 0.004], sg, [amt, amt, 0, 0]);
        this.flow.lay([x, z], [x, z], 0.0022, [1, 0, 0, 0], 0.55); this.flow.push(x, z, 0.0055, Math.cos(yaw) * 0.010, -Math.sin(yaw) * 0.010, 0.012); this.modes.addImpulse(x, z, 0.0034, 990 * Q * v * DT * 0.03 * (1 + 0.8 * Math.sin(this.clock * 61) + 0.6 * (this.rnd() - 0.5)));
        if (this.rnd() < 0.42) this.bubbles.add(x + (this.rnd() - 0.5) * 0.010, z + (this.rnd() - 0.5) * 0.010, 0.0004 + 0.0011 * this.rnd() ** 2, 3 + 22 * this.rnd()); if (this.breakup > 0.55 && this.rnd() < 0.05) this.drops.splash(x, z, r, v, 1000, 0.045, 1, this.rnd);
        if (this.frame % 60 === 0) this.heat.addCream(Q * 1e6);
      }
    }
  }
  /** Colour seeps out of the leaves. A few stand-ins drift, sink and gather like them, and release the dye. */
  _brew() {
    const L = this.leaves; if (!L?.length) return; const v = this._v ||= [0, 0], hot = this.heat.state === 'hot' ? 1 : 0.25;
    for (const p of L) { p.age += DT; this.flow.sample(p.x, p.z, v); const deep = 1 - p.y / CUP.DEPTH; p.x += v[0] * DT * (1 - 0.5 * deep); p.z += v[1] * DT * (1 - 0.5 * deep); if (p.age > p.soak) p.y = Math.max(0.002, p.y - 0.010 * DT); if (p.y < 0.006) { const k = 1 - DT * 2.2 * Math.min(0.25, Math.hypot(v[0], v[1])) / 0.05 * 0.4; p.x *= k; p.z *= k; } const r = Math.hypot(p.x, p.z), lim = Math.max(0.006, innerRadius(p.y) - 0.004); if (r > lim) { p.x *= lim / r; p.z *= lim / r; } }
    const p = L[this.frame % L.length], amt = 0.034 * hot * (L.length / 8) * Math.min(1, p.age / 1.5) * Math.exp(-p.age / 26); if (amt > 0.0008) this.brew += amt * DT * 0.16, this.volume.add([p.x, p.y, p.z], [p.x, Math.min(CUP.DEPTH, p.y + 0.002), p.z], 0.0042, [0, 0, 0, amt]);
  }
  _cup() { const n = this.nudge; if (Math.abs(n.vx) + Math.abs(n.vz) + Math.abs(n.x) + Math.abs(n.z) < 1e-5) { n.x = n.z = n.vx = n.vz = 0; return; } const w = 24, z = 0.55, ax = -w * w * n.x - 2 * z * w * n.vx, az = -w * w * n.z - 2 * z * w * n.vz; n.vx += ax * DT; n.vz += az * DT; n.x += n.vx * DT; n.z += n.vz * DT; this.modes.shake(ax, az, DT); }
  _land(x, z, r, vy, kind, where) {
    if (where === 'cup' && r > 0.0019 && vy < -0.9) { // a big drop throws up a crown, then the hollow it made closes and shoots a small drop back up
      this.events.push(['tap', 1]); if (this.liquid !== 'honey') { this.drops.splash(x, z, r, -vy * 1.12, 1000, 0.055, kind, this.rnd); this.rebound.push({ t: 0.075, x, z, v: -vy * 0.44, kind }); } }
    if (where === 'cup') { const V = 4.19 * r * r * r; this.modes.addImpulse(x, z, Math.max(0.0022, r * 1.4), 990 * V * Math.abs(vy) * 0.7); this.volume.add([x, CUP.DEPTH - 0.0005, z], [x, CUP.DEPTH - 0.004, z], Math.max(0.0022, r), [kind * Math.min(0.9, V / (15.75 * 0.0022 ** 3) * 1.4), kind * 0.3, 0, 0]); if (kind > 0.5) this.flow.lay([x, z], [x, z], Math.max(0.0012, r), [1, 0, 0, 0], 0.8); if (this.rnd() < 0.4) this.bubbles.add(x, z, r * 0.8, 1 + 3 * this.rnd()); this.events.push(['plip', Math.abs(vy) * r * 1000]); return; }
    const h = Math.hypot(x, z); if (h < 0.083) return; const s = this.spots[this.spot++ % 12]; s.x = x; s.z = z; s.r = clamp(r * 2.6, 0.0012, 0.006); s.a = 1; s.kind = kind;
  }
  dispose() { this.volume.dispose(); this.flow.dispose(); this.surface.dispose(); }
}
export { innerRadius, BOX };

// Runs the drink: turns what the visitor does into the rod, the stream, drops, leaves and powder, and lets the liquid
// (src/liquid) answer. Units are metres and seconds; the origin is the table top under the cup.
import * as THREE from 'three';
import { CUP, CUP_ML, LIQUID_Y, RIM_Y, LIQUIDS, BOX, innerRadius } from './physics/cup.js';
import { Drink } from './liquid/drink.js';
import { Droplets, Bubbles, jetPath, breakupTime } from './physics/pour.js';
import { Clumps } from './physics/cocoa.js';
import { Pace } from './pace.js';
import { Heat } from './physics/heat.js';
import { ROD, rodPose } from './physics/rod.js';
import { VIEWS } from './render/light.js';

const DT = 1 / 60, R = CUP.R, PARK = VIEWS.jug.park, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (t) => t * t * (3 - 2 * t);
const JUG_ML = 48, FULL_ML = 56; // the jug's load, and how much more the cup can take
const SHOVE = 6; // ticks a nudge lasts
const real = (...v) => v.every(Number.isFinite);
export const LIP = new THREE.Vector3(0.0360, 0.0870, 0); // where the stream leaves the jug, just above the rim of its spout, in its own frame
/** Points on the jug's outside, for keeping it clear of the cup. */
const HULL = [[-0.0480, 0.047, 0], [-0.0400, 0.033, 0]]; for (const [r, y] of [[0.0255, 0], [0.0318, 0.008], [0.0322, 0.018], [0.0312, 0.032], [0.0272, 0.047], [0.0232, 0.058]]) for (let i = 0; i < 16; i++) HULL.push([r * Math.cos(i * Math.PI / 8), y, r * Math.sin(i * Math.PI / 8)]);
/** How much heavier than the drink the poured liquid is once it is just as warm, as a share; then how much heavier what dissolves makes it. */
const WEIGHT = { coffee: [0.0174, 0.0004], water: [0.0190, 0.0010], honey: [-0.27, 0], cream: [0.010, 0] };
/** Degrees between what comes out of the jug and the drink: fresh espresso at about 90 C goes into steamed cream at 62 C, or into cold cream. */
const SHOT = { hot: 28, chilled: 83 };
export const FILM = { coffee: 0.75, water: 0.25, honey: 1, cream: 0.95 };

export class Sim {
  /** A drink whose shaders are still compiling, to hand to the constructor once ready() is over. */
  static prepare(renderer, q, old) { const d = new Drink(renderer.getContext(), { tier: q.liquid, liquid: LIQUIDS.coffee, film: FILM.coffee, lazy: true }); d.from(old.drink); renderer.resetState(); return d; }
  constructor(renderer, q, drink) {
    this.renderer = renderer; this.liquid = 'coffee'; this.heat = new Heat(); this.rnd = Math.random; this.clock = 0; this.pace = new Pace(); this.frame = 0; this.events = [];
    this.drink = drink || new Drink(renderer.getContext(), { tier: q.liquid, liquid: LIQUIDS.coffee, film: FILM.coffee, lazy: true }); this.drink.g.onEnd = () => renderer.resetState(); renderer.resetState(); this.sub = Math.max(1, Math.round(DT / this.drink.flow.dt));
    this.drops = new Droplets(160); this.bubbles = new Bubbles(260); this.clumps = new Clumps(q.liquid === 'high' || q.liquid === 'ultra' ? 740 : q.liquid === 'medium' ? 520 : 320); this.spots = Array.from({ length: 12 }, () => ({ x: 0, z: 0, r: 0, a: 0, kind: 1 })); this.spot = 0;
    this.rod = { x: 0.024, z: 0.03, vx: 0, vz: 0, in: 0, tx: 0.024, tz: 0.03, held: false, tilt: 0 }; this.rebound = []; this.jug = { t: 0, tilt: 0, x: 0.012, z: -0.006, tx: 0.012, tz: -0.006, on: false, head: 0, tail: 1, flowing: 0, rate: 0, used: 0, out: 0.026, shut: false, pos: new THREE.Vector3(...PARK), swing: 0 };
    this.path = new Float32Array(64 * 4); this.nudge = { x: 0, z: 0, vx: 0, vz: 0 }; this.shoves = []; this.creamMl = 0; this.wet = 0; this.pourKind = 'cream'; this.setLiquid('coffee');
  }
  get activity() { return this.drink.activity; }
  setLiquid(name) { this.liquid = name; this.pourKind = name === 'cream' ? 'espresso' : 'cream'; this.props = LIQUIDS[name]; this._thermal(true); this.reset(); }
  /** Carries a running drink over from another quality level: motion, waves, cream, leaves, the jug in mid-pour, all of it. */
  adopt(old) {
    for (const k of ['liquid', 'pourKind', 'props', 'heat', 'clock', 'frame', 'events', 'drops', 'bubbles', 'clumps', 'spots', 'spot', 'rod', 'rebound', 'jug', 'path', 'jet', 'nudge', 'shoves', 'pace', 'jolt', 'prong', 'at', 'hang', 'thread', 'strand', 'creamMl', 'brew', 'powder', 'wet', 'leaves', 'tilt', 'yaw', 'fill', 'breakup', 'each', 'hit']) this[k] = old[k];
    this._thermal(true); this.drink.adopt(old.drink); this.sunk = (old.sunk || 0) * (old.drink.flow.h / this.drink.flow.h) ** 3;
  }
  setHeat(state) { this.heat.set(state); this._thermal(true); }
  /** Sets weight, thickness and cooling for the present temperature. Fitting the wave filter takes a few milliseconds, so it only happens when the liquid changes. */
  _thermal(all) {
    const hot = this.heat.state === 'hot', d = this.drink, n = this.liquid; if (all) d.setLiquid({ ...this.props, nu: this.props.nu * (hot ? 1 : n === 'honey' ? 3 : 2.9) }, FILM[n], { weight: WEIGHT[n], heat: -5.6e-4 });
    d.pourHeat = n === 'cream' ? SHOT[hot ? 'hot' : 'chilled'] : !hot ? 0 : 6 - this.heat.T; d.cooling = hot && n !== 'honey' ? 0.55 * this.heat.skin : 0; d.mist = hot && n === 'coffee' ? 0.85 * Math.min(1, this.heat.steam * 1.2) : 0; d.soak = hot ? 0.012 : 0.004;
  }
  reset() { this.drink.reset(); this.bubbles.n = this.clumps.n = 0; this.clumps.gone.length = 0; this.drops.n = 0; this.creamMl = this.brew = this.powder = 0; this.rebound.length = 0; Object.assign(this.jug, { on: false, head: 0, tail: 1, flowing: 0, used: 0, shut: true }); Object.assign(this.nudge, { x: 0, z: 0, vx: 0, vz: 0 }); this.shoves = []; this.jolt = this.prong = this.thread = null; this.hang = 0; this.leaves = []; this.wet = 0; this.hit = null; this.sunk = 0; const s = this.heat.state; this.heat.set(s); this._thermal(); if (this.liquid === 'coffee') this._crema(); }
  _crema() { for (let i = 0; i < 26; i++) { const a = this.rnd() * 6.2832, r = R * (0.90 + 0.07 * this.rnd()); this.bubbles.add(Math.cos(a) * r, Math.sin(a) * r, 0.0004 + 0.0009 * this.rnd() ** 2, 25 + 90 * this.rnd()); } }
  /** What has been added to the cup, in ml. */
  get poured() { const f = this.drink.flow; return f.volume * f.h ** 3 * 1e6; }
  // --- what the visitor can do
  stirTo(x, z) { if (!real(x, z)) return; const r = Math.hypot(x, z), lim = R * 0.80; if (r > lim) { x *= lim / r; z *= lim / r; } this.rod.tx = x; this.rod.tz = z; this.rod.held = true; }
  stirEnd() { this.rod.held = false; }
  /** Aims the stream at (x, z). The jug holds 48 ml; after that nothing more comes until there is a fresh cup. */
  pourAt(x, z, on) { if (!real(x, z)) return; const r = Math.hypot(x, z), lim = R * 0.72; if (r > lim) { x *= lim / r; z *= lim / r; } this.jug.tx = x; this.jug.tz = z; this.jug.on = on; }
  cocoa(x, z, amount = 1) { if (real(x, z, amount)) for (let i = 0; i < 3; i++) { const a = this.rnd() * 6.2832, d = 0.009 * Math.sqrt(this.rnd()), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (Math.hypot(X, Z) > R * 0.96) continue; if (this.drink.sift({ x: X, z: Z, r: 0.004 + 0.003 * this.rnd(), amount: 0.035 * amount })) this.powder += 0.77e-4 * amount; for (let k = 0; k < 2; k++) { const b = this.rnd() * 6.2832, e = 0.0045 * Math.sqrt(-Math.log(1 - 0.95 * this.rnd())), cx = X + Math.cos(b) * e, cz = Z + Math.sin(b) * e; if (this.rnd() < 0.85 * amount && Math.hypot(cx, cz) < R * 0.95) this.clumps.add(cx, cz, 0.00034 + 0.00092 * this.rnd() ** 2.2); } } }
  dropTea(x, z) { if (!real(x, z)) return; this.drink.dropLeaves(x, z); this.leaves.push({ age: 0 }); if (this.leaves.length > 4) this.leaves.shift(); this.events.push(['tea']); }
  /** Lets one drop of the drink fall from just above the cup. It lands about an eighth of a second later. */
  tap(x, z) { if (real(x, z) && this.poured < FULL_ML) this.drops.add(x, RIM_Y + 0.090, z, 0.0021, 0, 0, 0, 0); }
  bump(ax, az) { if (real(ax, az)) this.shoves.push({ t: 0, ax, az }); }
  // --- time
  /** Keeps up with the clock down to 10 frames a second, or 7 on the two light grids. Slower than that, it gives up catching up bit by bit, so that time slows down rather than the picture stopping. */
  /** real: seconds since the last picture, at most 0.15. took: the same without that limit. */
  advance(real) { const n = this.pace.steps(real, this.took ?? real, this.sub > 2 ? 6 : 9); if (n) this.step(n); return n; }
  /** Runs `ticks` sixtieths of a second. The liquid takes several steps in each; what it carries moves once at the end. */
  step(ticks = 1) {
    for (let i = 0; i < ticks; i++) { this.each?.(); this._tick(); this.drink.move(this.sub, (k) => this._drive((k + 1) / this.sub)); if (i % 4 === 3 && i + 1 < ticks) this.drink.carry(); /* at 8 pictures a second a single carry would leave gaps in the stream of cream */ }
    this.drink.carry(); this.solves = (this.solves || 0) + 1;
  }
  /** Sets the rod, the stream and the shaking for one step of the liquid; f runs from 0 to 1 through the tick. */
  _drive(f) {
    const L = this.drink.flow, dt = L.dt, p = this.prong, j = this.hit; if (p) { const at = (q) => [q[0] + (q[3] - q[0]) * f, q[1] + (q[4] - q[1]) * f, q[2] + (q[5] - q[2]) * f], v = (q) => [(q[3] - q[0]) / DT, (q[4] - q[1]) / DT, (q[5] - q[2]) / DT]; L.solid(0, { a: at(p.a), b: at(p.b), r: ROD, va: v(p.a), vb: v(p.b) }); } else L.solid(0, null);
    if (j) L.stream(j); else L.solid(1, null); if (this.jolt) { L.shake[0] -= this.jolt[0] * dt; L.shake[2] -= this.jolt[1] * dt; }
  }
  _tick() {
    this.clock += DT; this.heat.step(DT, 6); if (++this.frame % 30 === 0) this._thermal();
    this._rod(); this._jug(); this._cup(); this._brew();
    this.bubbles.step(DT, (x, z, o) => this.drink.sample(x, z, o)); this._cocoa(); for (let i = this.rebound.length - 1; i >= 0; i--) { const q = this.rebound[i]; if ((q.t -= DT) <= 0) { this.drops.add(q.x, LIQUID_Y + 0.0092, q.z, 0.00125, (this.rnd() - 0.5) * 0.03, q.v, (this.rnd() - 0.5) * 0.03, q.kind); this.drink.flow.volume -= 4.18879 * 0.00125 ** 3 / this.drink.flow.h ** 3; /* the bead is made of the drink */ this.rebound.splice(i, 1); } } this.drops.step(DT, (x, z, r, vy, kind, where) => this._land(x, z, r, vy, kind, where)); for (const s of this.spots) if (s.a > 0) s.a = Math.max(0, s.a - DT / 240);
    if (this.frame % 4 === 0) { let top = 0; for (let i = 0; i < 16; i++) top = Math.max(top, this.drink.heightAt(R * 0.96 * Math.cos(i * 0.3927), R * 0.96 * Math.sin(i * 0.3927))); this.wet = Math.max(this.wet - DT * 0.00024, Math.min(0.0095, top + 0.0002)); }
  }
  _rod() {
    const s = this.rod; s.in = clamp(s.in + (s.held ? DT / 0.30 : -DT / (this.liquid === 'honey' ? 1.7 : 0.85)), 0, 1); const was = this.prong; this.prong = null; this._drip(); if (s.in <= 0) { s.vx = s.vz = 0; s.x = s.tx; s.z = s.tz; this._pose(); this._sink(0); return; }
    const w = 26, ax = (s.tx - s.x) * w * w - 2 * w * s.vx, az = (s.tz - s.z) * w * w - 2 * w * s.vz; s.vx += ax * DT; s.vz += az * DT; const v = Math.hypot(s.vx, s.vz), top = 0.62; if (v > top) { s.vx *= top / v; s.vz *= top / v; } s.x += s.vx * DT; s.z += s.vz * DT; const l = Math.hypot(s.x, s.z), lim = R * 0.82; if (l > lim) { s.x *= lim / l; s.z *= lim / l; }
    const p = this._pose(), d = LIQUID_Y - p.tip[1]; if (d < -0.004) { if (was && !s.held) { if (this.liquid === 'honey') { this.thread = { t: 0, tail: 0 }; this._drip(); } else this.hang = 0.075; } this._sink(0); return; }
    // the rod as a leaning line: its tip, and a point well above the drink. Each end remembers where it was a tick ago, which gives its speed
    const k = Math.max(0.03, (d + 0.018) / p.dir[1]), a = p.tip, b = a.map((q, i) => q + p.dir[i] * k), e = was || { a: [0, 0, 0, ...a], b: [0, 0, 0, ...b] }; this.prong = { a: [e.a[3], e.a[4], e.a[5], ...a], b: [e.b[3], e.b[4], e.b[5], ...b] }; this._sink(Math.max(0, d) / p.dir[1]);
    if (v > 0.45 && this.rnd() < (v - 0.42) * 1.2) this.bubbles.add(s.x - s.vx / v * 0.004 + (this.rnd() - 0.5) * 0.003, s.z - s.vz / v * 0.004 + (this.rnd() - 0.5) * 0.003, 0.0004 + 0.0008 * this.rnd() ** 2, 1.5 + 6 * this.rnd()); // it takes about half a metre a second to drag air under
  }
  /** A rod that is lifted out lets go of one drop. Out of honey it pulls a strand, which thins, snaps at the rod and sinks back. */
  _drip() {
    const a = this.at?.tip; if (!a) return; const over = Math.hypot(a[0], a[2]) < R * 0.90 && this.rod.in > 0.5;
    if (this.hang > 0 && (this.hang -= DT) <= 0 && over && a[1] > LIQUID_Y + 0.006) { const r = 0.00148, L = this.drink.flow; this.drops.add(a[0], a[1] - 0.001, a[2], r, 0, 0, 0, Math.min(0.5, 7 * this.creamMl / (CUP_ML + this.poured))); L.volume -= 4.18879 * r ** 3 / L.h ** 3; }
    const h = this.thread; if (!h) return; h.t += DT; const P = this.strand || (this.strand = new Float32Array(64 * 4)); if (h.tail > 0 || !over || h.t > 1.1) { h.tail += DT / 0.13; if (h.tail >= 1) { this.thread = null; return; } } else h.at = [...a];
    const top = h.at, low = LIQUID_Y - 0.0005, r = 0.00016 + 0.0013 * Math.exp(-h.t / 0.22); for (let i = 0; i < 64; i++) { const u = i / 63; P[i * 4] = top[0]; P[i * 4 + 1] = top[1] + 0.001 + (low - top[1] - 0.001) * u; P[i * 4 + 2] = top[2]; P[i * 4 + 3] = r + 0.0014 * Math.exp(-u * 14) + 0.0016 * Math.exp(-(1 - u) * 16) * Math.exp(-h.t / 0.5); } /* thick where it hangs on and where it piles up */
  }
  /** The part of the rod under the surface, d metres of it, lifts the drink by its own volume. */
  _sink(d) { const L = this.drink.flow, v = Math.PI * ROD * ROD * d / L.h ** 3; L.volume += v - (this.sunk || 0); this.sunk = v; }
  _pose() { return this.at = rodPose(this.rod); }
  _jug() {
    const j = this.jug, k = 1 - Math.exp(-DT * 9); j.x += (j.tx - j.x) * k; j.z += (j.tz - j.z) * k; const want = j.on ? 1 : 0; j.t = clamp(j.t + (want ? DT / 0.75 : (j.tail < 1 ? 0 : -DT / 0.95)), 0, 1); const e = ease(j.t);
    if (j.shut && j.tilt < 0.7) j.shut = false; const spent = j.used >= JUG_ML || this.poured > FULL_ML, goal = j.on && !j.shut && !spent && j.t > 0.72 ? 1 : 0; this.full = spent && j.on; j.tilt += (goal - j.tilt) * (1 - Math.exp(-DT * (goal ? 4.2 : 6.5))); const fill = this.fill = Math.max(0.036, 0.070 - j.used / 2640), need = Math.atan2(LIP.y - fill, LIP.x); this.tilt = j.tilt * (need / 0.80 + 0.10) + e * 0.05; // a fuller jug pours sooner
    const yaw = this.yaw = Math.PI * 0 + 0.52 * e + (1 - e) * Math.atan2(PARK[2], -PARK[0]); const c = Math.cos(this.tilt), s = Math.sin(this.tilt), lx = LIP.x * c + LIP.y * s, ly = -LIP.x * s + LIP.y * c; // tilts toward its lip
    const out = j.out, lipY = LIQUID_Y + 0.066, tx = j.x - out * Math.cos(yaw), tz = j.z + out * Math.sin(yaw); const P = j.pos; const up = Math.sin(e * Math.PI) * 0.045; P.set(PARK[0] + (tx - lx * Math.cos(yaw) - PARK[0]) * e, PARK[1] + (lipY - ly) * e + up, PARK[2] + (tz + lx * Math.sin(yaw) - PARK[2]) * e); j.e = e; if (e > 0) { const cy = Math.cos(yaw), sy = Math.sin(yaw); let up = 0; for (const [x, y, z] of HULL) { const a = x * c + y * s, X = P.x + a * cy + z * sy, Z = P.z - a * sy + z * cy; up = Math.max(up, RIM_Y + 0.006 - 3 * Math.max(0, Math.hypot(X, Z) - CUP.RIM_R - 0.010) - (P.y - x * s + y * c)); } P.y += up; }
    j.level = P.y + Math.min(fill * c, ly - 0.0004); // the surface stays level and never stands above the lip
    const lip = [P.x + lx * Math.cos(yaw), P.y + ly, P.z - lx * Math.sin(yaw)]; const rate = j.shut ? 0 : clamp((j.tilt - 0.80) / 0.16, 0, 1); j.rate = rate; const v0 = 0.20 + 0.13 * rate, r0 = 0.0014 + 0.0017 * rate; const q = jetPath(lip, [Math.cos(yaw) * v0, -0.12, -Math.sin(yaw) * v0], r0, 64, LIQUID_Y - 0.0005, this.path); this.jet = q; j.out += (q.across - j.out) * (1 - Math.exp(-DT * 6)); /* the lip stays as far back as the stream flies, so it lands where it was aimed */ const adv = DT / q.time;
    if (rate > 0.02) { if (!j.flowing) { j.flowing = 1; j.head = 0; j.tail = 0; } j.head = Math.min(1, j.head + adv); } else if (j.flowing) { j.tail = Math.min(1, j.tail + adv); j.head = Math.min(1, j.head + adv); if (j.tail >= 1) { j.flowing = 0; j.tail = 1; if (this.rnd() < 0.9) this.drops.add(lip[0], lip[1], lip[2], 0.0016, 0, 0, 0, 1); } }
    const hits = j.flowing && j.head >= 1 && j.tail < 1; this.hit = null; this.breakup = clamp(q.time / breakupTime(r0, 1010, 0.045), 0, 1.4);
    if (hits) {
      const i = 63 * 4, x = this.path[i], z = this.path[i + 2], r = this.path[i + 3], v = -q.vy, Q = Math.PI * r0 * r0 * Math.hypot(v0, 0.12), ml = Q * DT * 1e6; j.used += ml; j.hit = [x, z, r, v];
      if (Math.hypot(x, z) < R * 0.97) {
        const D = this.drink, y = LIQUID_Y + D.heightAt(x, z), sx = Math.cos(yaw) * v0, sz = -Math.sin(yaw) * v0; this.hit = { x, z, y, r, v, flow: Q, vx: sx, vz: sz, lx: -sx / v * 6 * D.flow.h, lz: -sz / v * 6 * D.flow.h }; this.heat.addCream(ml, CUP_ML + this.poured); this.creamMl += ml; D.cream += ml; const wide = Math.max(r, 0.9 * D.flow.h) + 0.35 * D.flow.h; D.add({ x, z, d: 0.001, tall: 0.004, r: wide, amount: 1 });
        if (this.rnd() < 0.20) { const a = this.rnd() * 6.2832, b = 0.0005 + 0.0021 * this.rnd() ** 2.8, d = r + b + 0.004 * this.rnd(); this.bubbles.add(x + d * Math.cos(a), z + d * Math.sin(a), b, b > 0.0014 ? 0.6 + 4 * this.rnd() : 2 + 16 * this.rnd()); } // the stream drags air under; it comes back up right beside it
      }
    }
  }
  /** Clumps of cocoa drift, hang together and get wet. One that goes under becomes a small brown cloud. */
  _cocoa() {
    const c = this.clumps, s = this.prong && this.at; c.step(DT, (x, z, o) => this.drink.sample(x, z, o), this.heat.state === 'hot' ? 0.014 : 0.004, s && this.rod.in > 0.9 ? s : null);
    for (let i = 0; i < 2 && c.gone.length; i++) { const [x, z, r] = c.gone.pop(), wide = 0.0024 + r, tall = 0.0012, V = Math.PI * wide * wide * 2 * tall + 5.568 * wide ** 3, y = 0.42 * (r / 0.0007) ** 3 * 0.25; /* ml of drink it colours to full strength */ this.powder += y / (CUP_ML + this.poured); this.drink.add({ x, z, d: 0.0025, tall, r: wide, amount: -Math.min(3, y / (V * 1e6)), soft: true }); }
  }
  /** Colour seeps out of the leaves: a pinch gives about a third of a strong cup, most of it in the first half minute. brew is the average strength of the whole cup. */
  _brew() {
    const L = this.leaves; if (!L.length) return; let add = 0; for (const p of L) { p.age += DT; add += 0.10 * (this.heat.state === 'hot' ? 1 : 0.25) * Math.min(1, p.age / 1.5) * Math.exp(-p.age / 26) / 26 * DT; }
    this.brew += add; this.drink.seep += add * CUP_ML / 0.60; // two leaves a frame each colour a ball of liquid 4 mm in radius, partly cut off by the floor
  }
  /** The cup on its saucer: a shove lasts a tenth of a second, as a hand's does, and the cup springs back. */
  _cup() { const n = this.nudge; let px = 0, pz = 0; for (const s of this.shoves) { const k = (1 - Math.cos(2 * Math.PI * (s.t + 0.5) / SHOVE)) / SHOVE / DT; px += s.ax * k; pz += s.az * k; s.t++; } if (this.shoves.length) this.shoves = this.shoves.filter((s) => s.t < SHOVE); else if (Math.abs(n.vx) + Math.abs(n.vz) + Math.abs(n.x) + Math.abs(n.z) < 1e-5) { n.x = n.z = n.vx = n.vz = 0; this.jolt = null; return; } const w = 24, z = 0.55, ax = px - w * w * n.x - 2 * z * w * n.vx, az = pz - w * w * n.z - 2 * z * w * n.vz; n.vx += ax * DT; n.vz += az * DT; n.x += n.vx * DT; n.z += n.vz * DT; this.jolt = [ax, az]; }
  _land(x, z, r, vy, kind, where) {
    if (where === 'cup') {
      const D = this.drink, v = -vy, V = 4.18879 * r ** 3; if (r > 0.0006) { D.flow.drops.push({ x, z, r, v, vx: 0, vz: 0, y: D.heightAt(x, z), kind }); if (kind > 0.9) { this.creamMl += V * 1e6; D.cream += V * 1e6; D.add({ x, z, d: 0.0022, tall: 0.0015, r: r * 1.7, amount: Math.min(1, 154 * r), soft: false }); /* the crater it digs folds it into about four times its volume of the drink */ } }
      // a big drop digs a crater that closes, shoots up a jet, and the jet's tip pinches off as one bead
      if (r > 0.0015 && v > 1 && this.liquid !== 'honey') { this.rebound.push({ t: 0.072, x, z, v: 0.10, kind: kind * 0.8 }); if (this.rnd() < 0.12) this.bubbles.add(x, z, r * 0.7, 1 + 3 * this.rnd()); }
      this.events.push([r > 0.0019 && v > 0.9 ? 'tap' : 'plip', v * r * 1000]); return;
    }
    const h = Math.hypot(x, z); if (h < 0.083) return; const s = this.spots[this.spot++ % 12]; s.x = x; s.z = z; s.r = clamp(r * 2.6, 0.0012, 0.006); s.a = 1; s.kind = kind;
  }
  dispose() { this.drink.dispose(); }
}
export { innerRadius, BOX };

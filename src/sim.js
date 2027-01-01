// Runs the drink: turns what the visitor does into the rod, the stream and drops, and lets the liquid
// (src/liquid) answer. Units are metres and seconds; the origin is the table top under the cup.
import * as THREE from 'three';
import { CUP, CUP_ML, LIQUID_Y, RIM_Y, LIQUIDS, SERVED, CHILLED, BOX, innerRadius } from './physics/cup.js';
import { fluid, blend, served } from './physics/fluids.js';
import { Drink } from './liquid/drink.js';
import { fog } from './liquid/steam.js';
import { Droplets, jetPath, breakupTime } from './physics/pour.js';
import { Bubbles, sizeOf, count } from './physics/bubbles.js';
import { Pace } from './pace.js';
import { films } from './liquid/drops.js';
import { Threads } from './liquid/thread.js';
import { Heat } from './physics/heat.js';
import { Ice } from './physics/ice.js';
import { ROD, BALL, rodPose, runsOff, dragged, coated } from './physics/rod.js';
import { hand, wander } from './physics/hand.js';
import { levelIn, leanFor, crest } from './physics/jug.js';
import { VIEWS } from './render/light.js';

const DT = 1 / 60, R = CUP.R, PARK = VIEWS.jug.park, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (t) => t * t * (3 - 2 * t);
const JUG_ML = 48, REST_ML = 6, FULL_ML = 56; // what the jug pours, what stays behind in it, and how much more the cup can take
const real = (...v) => v.every(Number.isFinite);
const HEAD = 0.0034, /* 6 ml a second over a channel 14 mm wide, as over a weir */ LIP_AT = [0.0360, 0.0870]; export const LIP = new THREE.Vector3(...LIP_AT, 0); // where the stream leaves the jug, just above the rim of its spout, in its own frame
/** Points on the jug's outside, for keeping it clear of the cup. */
const HULL = [[-0.0480, 0.047, 0], [-0.0400, 0.033, 0]]; for (const [r, y] of [[0.0255, 0], [0.0318, 0.008], [0.0322, 0.018], [0.0312, 0.032], [0.0272, 0.047], [0.0232, 0.058]]) for (let i = 0; i < 16; i++) HULL.push([r * Math.cos(i * Math.PI / 8), y, r * Math.sin(i * Math.PI / 8)]);
/** How much heavier than the drink the poured liquid is once it is just as warm, as a share; then how much heavier what dissolves makes it. */
const WEIGHT = { coffee: [0.0174, 0.0004], water: [0.0190, 0.0010], honey: [-0.27, 0], cream: [-0.0095, 0] };
/** How a liquid's weight changes with each degree, as a share. Hot espresso is lighter than the milk it is poured into, and comes back up. */
const grows = (n, T) => Math.log(fluid(n, T + 2).rho / fluid(n, T - 2).rho) / 4;
/** What the jug holds for each drink, and how warm that is. Water gets nothing added. */
export const POURS = { coffee: ['cream', 6], cream: ['espresso', 88], honey: ['honey', 26] };
const FLOW = 10.6e-6, ROPE = 5.0e-6; // most that leaves the jug (m3/s): thin liquids, and honey, which its own thickness holds back
/** Bubbles: how long one of 1 mm lasts on this drink (s), and how readily small ones form in it, against coffee. */
const FOAM = { coffee: [15, 2.2], water: [0.9, 0.45], honey: [90, 0.2], cream: [35, 2.4] }; export const MOST = { lite: 260, low: 420, medium: 800, high: 1500, ultra: 2200 };
/** What can be done with each drink: only what could be compared with film of the real thing. */
export const ACTIONS = { coffee: ['stir', 'pour', 'tap'], water: ['stir', 'tap'], cream: ['stir', 'pour'], honey: ['stir', 'pour'] };
const HEAP = 0.0085, HEAPS = 6; // how wide such a heap is (m), and how many there can be at once
const WET = 2 * Math.PI * ROD * 0.045, RING = 0.0022; // the part of the rod that was under (m2), and how wide a drop holds on to its ball (m)
const LEAN = Array.from({ length: 28 }, (_, i) => leanFor(REST_ML + 2 * i)); // the lean at which the jug starts to pour, for every 2 ml in it
export const FILM = { coffee: 0.75, water: 0.25, honey: 1, cream: 0.95 };

export class Sim {
  /** A drink whose shaders are still compiling, to hand to the constructor once ready() is over. */
  static prepare(renderer, q, old) { const d = new Drink(renderer.getContext(), { tier: q.liquid, liquid: LIQUIDS.coffee, film: FILM.coffee, lazy: true }); d.from(old.drink); renderer.resetState(); return d; }
  constructor(renderer, q, drink) {
    this.renderer = renderer; this.heaps = Array.from({ length: HEAPS }, () => ({ x: 0, z: 0, V: 0, h: 0 })); this.mounds = new Float32Array(4 * HEAPS); this.liquid = 'coffee'; this.heat = new Heat(); this.ice = new Ice(); this.rnd = Math.random; this.clock = 0; this.pace = new Pace(); this.frame = 0; this.events = []; this.sung = []; /* bubbles that were just dragged under, for the sound */
    this.drink = drink || new Drink(renderer.getContext(), { tier: q.liquid, liquid: LIQUIDS.coffee, film: FILM.coffee, lazy: true }); this.drink.g.onEnd = () => renderer.resetState(); renderer.resetState(); this.sub = Math.max(1, Math.round(DT / this.drink.flow.dt));
    this.drops = new Droplets(320); this.bubbles = new Bubbles(MOST[q.liquid]); this.spots = Array.from({ length: 12 }, () => ({ x: 0, z: 0, r: 0, a: 0, kind: 1 })); this.spot = 0;
    this.rod = { x: 0.024, z: 0.03, vx: 0, vz: 0, in: 0, tx: 0.024, tz: 0.03, held: false, tilt: 0 }; this.jug = { t: 0, tilt: 0, x: 0.012, z: -0.006, tx: 0.012, tz: -0.006, on: false, flowing: 0, flow: 0, rate: 0, used: 0, out: 0.026, shut: false, pos: new THREE.Vector3(...PARK), swing: 0 };
    this.path = new Float32Array(64 * 4); const fine = q.liquid === 'lite' ? 0.0005 : 0.00025; this.threads = new Threads(fluid('cream', 6), () => this.rnd(), fine); this.strand = new Threads(LIQUIDS.honey, () => this.rnd(), fine); this.top = 0; this.creamMl = 0; this.setLiquid('coffee');
  }
  get activity() { return this.drink.activity; }
  /** Height of the drink's level: it rises as more goes in. */
  get level() { return LIQUID_Y + this.drink.flow.rise; }
  can(action) { return ACTIONS[this.liquid].includes(action); }
  setLiquid(name) { this.liquid = name; [this.pourKind, this.pourT] = POURS[name] || ['', 6]; if (this.pourKind) this.threads.set(fluid(this.pourKind, this.pourT)); this.reset(); }
  /** Carries a running drink over from another quality level: motion, waves, cream, the jug in mid-pour, all of it. */
  adopt(old) {
    for (const k of ['liquid', 'pourKind', 'pourT', 'props', 'warm', 'heat', 'ice', 'served', 'clock', 'frame', 'events', 'drops', 'spots', 'spot', 'rod', 'jug', 'path', 'jet', 'pace', 'prong', 'at', 'under', 'threads', 'strand', 'coat', 'lip', 'mean', 'creamMl', 'top', 'tilt', 'yaw', 'breakup', 'each', 'hit', 'want', 'full']) this[k] = old[k];
    this.bubbles.from(old.bubbles); this._thermal(true); this.drink.adopt(old.drink); this.sunk = (old.sunk || 0) * (old.drink.flow.h / this.drink.flow.h) ** 3;
  }
  /** Hot or chilled is a matter of which cup is served, so it starts a fresh one. Only coffee comes both ways. */
  setHeat(state) { this.want = state; const s = this.liquid === 'coffee' ? state : 'hot'; if (s === this.heat.state && this.clock) return; this.heat.set(s, this.liquid); this._thermal(true); this.reset(); }
  /** Weight, thickness, surface tension and cooling at the present warmth. Fitting the wave filter takes a few milliseconds, so the liquid is only set anew after every six degrees. */
  _thermal(all) {
    const hot = this.heat.state === 'hot', d = this.drink, n = this.liquid, T = this.heat.T; if (all || Math.abs(T - this.warm) > 3) {
      const w = this.warm = all ? T : this.warm + 6 * Math.sign(T - this.warm), q = this.props = fluid(served(n), w); d.setLiquid(q, FILM[n], { weight: WEIGHT[n], heat: 0.5 * (grows(served(n), w) + grows(n === 'cream' ? 'espresso' : n, n === 'cream' ? 0.5 * (w + this.pourT) : w)), blend: blend(served(n), this.pourKind, w, this.pourT) }); this._films(); this.bubbles.set({ nu: q.nu, st: q.sigma / q.rho, tau: FOAM[n][0] * (q.nu / LIQUIDS[n].nu) ** 0.4 }); /* a cold film drains more slowly */ }
    d.pourHeat = this.pourT - this.heat.T; d.cooling = hot && n !== 'honey' ? 0.55 * this.heat.skin : 0; d.mist = hot && n === 'coffee' ? 0.85 * Math.min(1, this.heat.steam * 1.2) : 0;
  }
  /** Which drops to have ready: first those that can fall into this drink, then the likeliest of the others. */
  _films() {
    const of = { coffee: ['tap', 'jug', 'drip', 'last'], water: ['tap', 'drip'], cream: ['jug', 'drip', 'last'], honey: [] }, cold = this.heat.state !== 'hot', n = this.liquid;
    films.want([...of[n].map((k) => [this.props, k]), ...(n !== 'coffee' ? [[LIQUIDS.coffee, 'tap']] : []), ...(n !== 'water' ? [[LIQUIDS.water, 'tap']] : []), ...(n === 'coffee' ? [[fluid('coffee', cold ? SERVED.coffee : CHILLED), 'tap']] : [])]);
  }
  reset() { this.served = this.clock; this.drink.reset(); this.bubbles.n = this.drops.n = 0; this.creamMl = this.top = 0; Object.assign(this.jug, { on: false, flowing: 0, flow: 0, used: 0, shut: true }); this.prong = this.lip = null; this.threads.clear(); this.strand.clear(); this.coat = this.mean = this.wears = 0; for (const q of this.heaps) q.V = q.h = 0; this.under = null; this.hit = null; this.sunk = 0; this.heat.set(this.liquid === 'coffee' ? this.want || 'hot' : 'hot', this.liquid); this._thermal(true); if (this.heat.state === 'hot') this.ice.clear(); else this.ice.serve(this.rnd); if (this.liquid === 'coffee' && this.heat.state === 'hot') this._crema(); }
  /** Freshly poured coffee keeps a broken ring of fine bubbles at the wall, with a few bigger ones among them. */
  _crema() { const { rnd, bubbles: b } = this, most = Math.min(420, b.max * 0.4); for (let k = 0; k < 7; k++) { const at = rnd() * 6.2832, wide = 0.10 + 0.35 * rnd(); for (let i = 0; i < most / 7; i++) { const a = at + wide * (rnd() + rnd() - 1), r = R - 0.0004 - 0.0032 * rnd() ** 2.2; b.add(Math.cos(a) * r, Math.sin(a) * r, sizeOf(rnd, 0.0015, 0.00016), 20 + 90 * rnd()); } } for (let i = 0; i < 16; i++) { const a = rnd() * 6.2832, r = R * (0.88 + 0.09 * rnd()); b.add(Math.cos(a) * r, Math.sin(a) * r, 0.0005 + 0.0009 * rnd() ** 2, 25 + 90 * rnd()); } }
  /** n bubbles dragged under within `wide` of (x, z), down to `deep`. */
  _air(n, x, z, wide, deep, big) { for (let i = count(n * FOAM[this.liquid][1], this.rnd); i > 0; i--) { const a = this.rnd() * 6.2832, d = wide * Math.sqrt(this.rnd()); const r = sizeOf(this.rnd, big); if (r > 0.0004 && this.sung.length < 12) this.sung.push(r); this.bubbles.add(x + d * Math.cos(a), z + d * Math.sin(a), r, undefined, 0.0008 + deep * this.rnd() ** 1.5); } }
  /** What has been added to the cup, in ml. */
  get poured() { const f = this.drink.flow; return f.volume * f.h ** 3 * 1e6; }
  // --- what the visitor can do
  stirTo(x, z) { if (!real(x, z)) return; const r = Math.hypot(x, z), lim = R * 0.95; if (r > lim) { x *= lim / r; z *= lim / r; } this.rod.tx = x; this.rod.tz = z; this.rod.held = true; }
  stirEnd() { this.rod.held = false; }
  /** Aims the stream at (x, z). The jug holds 48 ml; after that nothing more comes until there is a fresh cup. */
  pourAt(x, z, on) { if (!real(x, z) || (on && !this.can('pour'))) return; const r = Math.hypot(x, z), lim = R * 0.88; if (r > lim) { x *= lim / r; z *= lim / r; } this.jug.tx = x; this.jug.tz = z; this.jug.on = on; }
  /** Lets one drop of the drink fall from just above the cup. It lands about an eighth of a second later. */
  tap(x, z) { if (!real(x, z) || !this.can('tap') || this.poured >= FULL_ML) return; const r = Math.hypot(x, z), lim = R * 0.86; if (r > lim) { x *= lim / r; z *= lim / r; } this.drops.add(x, RIM_Y + 0.090, z, 0.0021, 0, 0, 0, 0); }
  // --- time
  /** Keeps up with the clock down to 10 frames a second, or 7 on the two light grids. Slower than that, it gives up catching up bit by bit, so that time slows down rather than the picture stopping. */
  /** real: seconds since the last picture, at most 0.15. took: the same without that limit. */
  advance(real) { const n = this.pace.steps(real, this.took ?? real, this.sub > 2 ? 6 : 9); if (n) this.step(n); return n; }
  /** Runs `ticks` sixtieths of a second. The liquid takes several steps in each; what it carries moves once at the end. */
  step(ticks = 1) {
    for (let i = 0; i < ticks; i++) { this.each?.(); this._tick(); this.drink.move(this.sub, (k) => this._drive((k + 1) / this.sub)); this._broke(); if ((i % 4 === 3 || this.drink.brimming) && i + 1 < ticks) this.drink.carry(); /* at 8 pictures a second a single carry would leave gaps in the stream of cream */ }
    this.drink.carry(); this.solves = (this.solves || 0) + 1; this._breathe(ticks * DT);
  }
  /** The air over the drink, once per picture: it feels the rod, the jug, the stream and the drink's own motion. */
  _breathe(dt) {
    if (this.still) return; const y = this.level, r = this.rod, j = this.jug, was = this.aired || {}, now = this.aired = { rod: this.at?.tip.slice(), jug: [j.pos.x, j.pos.y + 0.04, j.pos.z] }, move = (a, b) => a ? b.map((v, i) => clamp((v - a[i]) / dt, -1.5, 1.5)) : [0, 0, 0];
    const o = { T: this.heat.T, room: this.heat.room, rod: r.in > 0 && now.rod ? { a: [now.rod[0], now.rod[1] - y, now.rod[2]], dir: this.at.dir, v: move(was.rod, now.rod) } : null, jug: j.t > 0 ? { at: [now.jug[0], now.jug[1] - y, now.jug[2]], v: move(was.jug, now.jug), r: 0.040 } : null, fall: this.hit && j.flowing ? [this.hit.x, this.hit.z, 0.7] : null };
    if (this.drink.steam.idle && o.T > o.room + 12) for (let i = 0; i < 100; i++) this.drink.breathe(0.05, o); /* a cup that is served has steamed for a while */ this.drink.breathe(dt, o);
  }
  /** What the picture needs to draw the steam, or nothing when the drink is too cool for any. */
  get steam() { const s = this.drink.steam, T = this.heat.T; return this.still || s.idle || fog(0.5, T - 3, this.heat.room) + fog(0.8, T - 3, this.heat.room) < 0.02 ? null : { level: this.level, warm: T - 3, room: this.heat.room, map: s.damp.r, size: s.size }; }
  /** What broke off a jet flies on as a drop; what a crater closed over comes up as a bubble. */
  _broke() {
    const D = this.drink; for (const q of D.flow.broke.splice(0)) {
      if (q.what === 'bubble') { this.bubbles.add(q.x, q.z, q.r, undefined, 0.0065); continue; } /* it comes up from the bottom of the crater */ let y = LIQUID_Y; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) y += 0.25 * D.heightAt(q.x + 0.012 * a, q.z + 0.012 * b);
      this.drops.add(q.x, y + q.y + (q.v - 4.905 * q.ago) * q.ago, q.z, q.r, (this.rnd() - 0.5) * 0.02, q.v - 9.81 * q.ago, (this.rnd() - 0.5) * 0.02, q.kind); D.flow.volume -= 4.18879 * q.r ** 3 / D.flow.h ** 3; // the bead is made of the drink
    }
  }
  /** Sets the rod and the stream for one step of the liquid; f runs from 0 to 1 through the tick. */
  _drive(f) {
    const L = this.drink.flow, p = this.prong, j = this.hit; if (p) { const at = (q) => [q[0] + (q[3] - q[0]) * f, q[1] + (q[4] - q[1]) * f, q[2] + (q[5] - q[2]) * f], v = (q) => [(q[3] - q[0]) / DT, (q[4] - q[1]) / DT, (q[5] - q[2]) / DT]; L.solid(0, { a: at(p.a), b: at(p.b), r: ROD, ball: BALL, va: v(p.a), vb: v(p.b) }); } else L.solid(0, null);
    if (j) L.stream(j); else L.solid(1, null);
  }
  _tick() {
    this.clock += DT; { const H = this.heat; H.step(DT, 6); if (this.ice.n) H.T = Math.max(0.2, H.T - this.ice.thaw(DT * 6, H.T) / (4190 * 0.27)); } /* the drink melts the ice, which cools it; the clock for warmth runs six times as fast as the one on the wall */ if (++this.frame % 30 === 0) this._thermal();
    this.hit = null; const low = this.at && this._under(); this._rod(low); this._drip(); this._jug(); this._heap();
    this.bubbles.step(DT, (x, z, o) => this.drink.sample(x, z, o), (x, z, r) => { if (r > 0.0004) this.drink.kick(x, z, r, 0.35 * r); }); this.drops.step(DT, (...a) => this._land(...a), (x, z) => LIQUID_Y + this.drink.heightAt(x, z)); for (const s of this.spots) if (s.a > 0) s.a = Math.max(0, s.a - DT / 240);
    this._ice(); if (this.frame % 4 === 0) { let top = 0; for (let i = 0; i < 16; i++) top = Math.max(top, this.drink.heightAt(R * 0.96 * Math.cos(i * 0.3927), R * 0.96 * Math.sin(i * 0.3927))); this.top = top; }
  }
  /** The ice drifts with the drink, and the drink feels it. */
  _ice() {
    const I = this.ice, L = this.drink.flow, s = this._s4 ||= [0, 0, 0, 0]; this.drink.deep = I.n ? 1.8 * Math.max(...I.b.map((b) => b.a)) : 0; if (!I.n) { L.block(null); return; } const p = this.prong, d = this.at?.dir, r = this.rod; I.step(DT, (x, z) => this.drink.below(x, z, s), p ? { a: this.at.tip, dir: d, v: [0, 1, 2].map((i) => (p.a[i + 3] - p.a[i]) / DT), r: ROD, ball: BALL } : null); r.x += I.back[0]; r.z += I.back[1]; r.vx += I.kick[0]; r.vz += I.kick[1]; /* ice holds the rod up; the hand pulls it on */ L.block(I.b);
    let v = 0, on = ''; for (const k of I.knocks.splice(0)) if (k.v > v) { v = k.v; on = k.on; } if (v > 0.04) this.events.push(['ice', v, on]);
  }
  /** low: where the lowest point of the ball was a tick ago. */
  _rod(low) {
    const s = this.rod; const up = s.in; s.in = clamp(s.in + (s.held ? DT / (s.in < 0.5 ? 0.80 : 0.52) : -DT / (this.liquid === 'honey' ? 1.7 : s.in > 0.5 ? 1.1 : 3.0)), !s.held && this.liquid === 'honey' && runsOff(coated(this.coat), this.props.nu) > 7e-8 ? 0.56 : 0, 1); /* it stays over the cup until the honey has run off */ const was = this.prong; this.prong0 = was; this.prong = null; if (up > 0.015 && s.in <= 0.015 && !s.held) this.events.push(['down', 1]); /* its ball meets the saucer a moment before the held end meets the table, as drawn */ if (s.in <= 0) { if (up > 0) { this.laid = this.clock; this.events.push(['laid', 1]); } s.vx = s.vz = 0; s.x = s.tx; s.z = s.tz; this._pose(); this._sink(0); return; }
    const thick = this.liquid === 'honey', wet = thick && this.prong0 ? 1 : 0; if (!s.held || wet) s.wait = 0; else if (thick && s.in > 0.5 && s.wait < 0.3 && Math.hypot(s.tx - s.x, s.tz - s.z) > 0.008) { s.wait += DT; s.in = Math.min(s.in, Math.max(up, 0.56)); } /* pressed elsewhere while it still hangs over the cup, it goes there first and then in */
    const icy = this.ice.n > 0, w = icy ? 26 : wet ? 30 : 42; if (!icy || !s.held || s.in > 0.98) this.gap = null; else if (s.in > 0.3 && !this.gap && up < 0.9) this.gap = this.ice.gap(s.tx, s.tz, this.at ? this.at.dir : [0.3, 0.9, 0.3]); /* among ice it goes in between the blocks, and only then to where it is wanted */ const [tx, tz] = this.gap || [s.tx, s.tz], ax = (tx - s.x) * w * w - 2 * w * s.vx, az = (tz - s.z) * w * w - 2 * w * s.vz; s.vx += ax * DT; s.vz += az * DT; const v = Math.hypot(s.vx, s.vz), top = (icy ? 0.42 : wet ? Math.min(0.30, 0.25 / (2 * Math.PI * this.props.rho * this.props.nu * 0.045)) /* honey holds the rod back: a hand that pushes with a quarter of a newton gets no further than this */ : 0.62) * clamp((RIM_Y - LIQUID_Y - this.top - 0.0012) / 0.004, 0.2, 1); /* nobody stirs so hard that a full cup runs over */ if (v > top) { s.vx *= top / v; s.vz *= top / v; } s.x += s.vx * DT; s.z += s.vz * DT; const l = Math.hypot(s.x, s.z), lim = R * 0.94; if (l > lim) { s.x *= lim / l; s.z *= lim / l; const out = (s.vx * s.x + s.vz * s.z) / lim; if (out > 0) { s.vx -= out * s.x / lim; s.vz -= out * s.z / lim; if (out > 0.06 && !s.touch) this.events.push(['touch', out]); } s.touch = true; } else if (l < lim - 0.0015) s.touch = false; /* it knocks on the wall, then slides along it */
    const high = this.at?.tip[1] ?? 1, p = this._pose(), d = this.level - p.tip[1], fall = (high - p.tip[1]) / DT; if (d < -0.004) { if (was && !s.held) { const T = this.strand, L = this.drink.flow, q = this.props, st = q.sigma / q.rho, thick = this.liquid === 'honey'; T.set(q); T.clear(); this.wears = this.drink.shareAt(low[0], low[2]); /* what clings is what was there: cream from a creamy spot */ const U = clamp(-fall, 0.05, 1), We = U * U * ROD / st; const rope = thick ? dragged(U, q.nu) : 0; this.coat = thick ? Math.PI * (rope * rope - ROD * ROD) * 0.045 : WET * Math.min(0.00025, 0.94 * Math.sqrt(st / 9.81) * (q.nu * U / st) ** (2 / 3) + 0.45 * We / (1 + We) * Math.sqrt(q.nu * 0.045 / U)); /* pulled out slowly, a film as Landau and Levich have it; fast, also part of the layer that its motion drags along */ const from = this.under = [low[0], Math.max(low[1], this.level + 0.0022), low[2]]; L.volume -= (this.coat + T.hang(from, this.level - 0.0005, thick ? 0.7 * rope : RING, thick ? rope : 0.0032, -fall)) / L.h ** 3; } this._sink(0); return; }
    if (this.coat || this.strand.flying) { let V = this.coat; for (const q of this.strand.pieces) V += q.volume; this.drink.flow.volume += V / this.drink.flow.h ** 3; this.coat = 0; this.under = null; this.strand.clear(); } // back in, coat and all
    // the rod as a leaning line: its tip, and a point well above the drink. Each end remembers where it was a tick ago, which gives its speed
    const k = Math.max(0.03, (d + 0.018) / p.dir[1]), a = p.tip.map((q, i) => q + p.dir[i] * BALL), b = p.tip.map((q, i) => q + p.dir[i] * k), e = was || { a: [0, 0, 0, ...a], b: [0, 0, 0, ...b] }; this.prong = { a: [e.a[3], e.a[4], e.a[5], ...a], b: [e.b[3], e.b[4], e.b[5], ...b] }; this._sink(Math.max(0, d) / p.dir[1]);
    if (d > 0 && high >= this.level && fall > 0.1) { const f = Math.min(1, fall / 0.5), [x, , z] = a; this.drink.kick(x, z, 0.0028, 0.0012 * f); this._air(6 * f, x, z, 0.004, 0.006, 0.0009); this.events.push(['plip', 2 * f]); } /* the ball goes in: too slow to throw anything up, but it dents the surface and rings spread */
    if (d > 0) { const q = this.prong, at = (o) => { const f = (this.level - q.a[1 + o]) / (q.b[1 + o] - q.a[1 + o]); return [q.a[o] + f * (q.b[o] - q.a[o]), q.a[2 + o] + f * (q.b[2 + o] - q.a[2 + o])]; }, A = was ? at(0) : at(3), B = at(3); const V = this.drink.press('rod', ...A, ...B, ROD, -1), over = V - 0.42; if (over > 0) this._air(DT * 2600 * over ** 1.5, B[0] - s.vx / v * 0.005, B[1] - s.vz / v * 0.005, 0.004, 0.012, 0.0014); } /* it takes about half a metre a second, against the liquid around, to drag air under behind the rod */
  }
  /** A rod that is lifted out pulls a neck of liquid up with it, which snaps. What clings to it then runs down and gathers under the ball until it is too heavy to hang there. Honey runs off as a strand. */
  _drip() {
    const T = this.strand; if (this.coat && this.liquid === 'honey' && this.rod.in <= 0.5 && !this.rod.held) this.coat = Math.max(0, this.coat - DT * (1e-8 + 0.4 * this.coat)); /* laid down, it thins on the saucer */ if (!this.at || (!T.feed && !T.flying && (!this.coat || this.rod.in <= 0.5 && !this.rod.held))) return; const L = this.drink.flow, thick = this.liquid === 'honey', p = this._under(), was = this.under || p, wide = coated(this.coat), run = thick ? runsOff(wide, this.props.nu) : 0, r = thick ? Math.max(0.0012, 0.85 * wide * Math.min(1, run / 2e-7) ** 0.25) : RING; this.under = p;
    if (this.coat > 1e-10 && (this.rod.in > 0.5 || this.rod.held)) { const Q = Math.min(this.coat / DT, thick ? run : 2 * Math.PI * ROD * 9.81 * (this.coat / WET) ** 3 / (3 * this.props.nu)); /* slower and slower as the coat thins */ this.coat -= Q * DT; const move = p.map((v, i) => clamp((v - was[i]) / DT, -1.5, 1.5)), up = thick ? Math.max(0, move[1]) : 0; if (up) L.volume -= up * Math.PI * r * r * DT / L.h ** 3; /* on its way up the rod draws a rope of honey out of the cup */ T.pour(was, [0, -Q / (Math.PI * r * r) - up, 0], r, move); }
    else if (this.coat && T.feed) { if (!thick) this.coat = 0; this.under = null; T.pour(null); } /* swinging away shakes the last drop off. Honey stays on */ T.step(DT, this._level); const q = this._fall(T, thick ? 0 : 0.4 * (this.wears || 0)); if (thick) this.hit = q; else if (q) { L.volume += q.flow * DT / L.h ** 3; this.drink.kick(q.x, q.z, 0.0024, 0.0008); if (this.wears > 0.01) this.drink.add({ x: q.x, z: q.z, d: 0.0008, tall: 0.0006, r: 0.0026, amount: this.wears }); }
  }
  /** The lowest point of the ball. */
  _under() { const { tip: a, dir: d } = this.at; return [a[0] + d[0] * BALL, a[1] + (d[1] - 1) * BALL, a[2] + d[2] * BALL]; }
  _level = (x, z) => Math.hypot(x, z) < CUP.R ? LIQUID_Y + this.drink.heightAt(x, z) + this._mound(x, z) : 0;
  _mound(x, z) { let h = 0; for (const q of this.heaps) if (q.h > 1e-5) h += q.h * Math.exp(-((x - q.x) ** 2 + (z - q.z) ** 2) / HEAP ** 2); return h; }
  /** Honey that lands sinks away so slowly that it heaps up: a mound r wide levels in about 2 nu / (g r). It sinks where it is. Honey that lands elsewhere starts one of its own there. */
  _heap() {
    const q = this.liquid === 'honey' ? this.hit : null, k = Math.exp(-DT / 0.28), M = this.mounds; let p = null; for (const a of this.heaps) a.V *= k;
    if (q) { for (const a of this.heaps) if (a.V > 1e-9 && Math.hypot(q.x - a.x, q.z - a.z) < 0.6 * HEAP) { p = a; break; } if (!p) { p = this.heaps.reduce((a, b) => (b.V < a.V ? b : a)); p.V = 0; } const V = q.flow * DT, f = V / (p.V + V); p.x += (q.x - p.x) * f; p.z += (q.z - p.z) * f; p.V += V; }
    this.heaps.forEach((a, i) => { a.h = Math.min(0.008, a.V / (Math.PI * HEAP * HEAP)); M[4 * i] = a.x; M[4 * i + 1] = a.z; M[4 * i + 2] = a.h; M[4 * i + 3] = HEAP; }); this.drink.heap = M;
  }
  /** What reached the drink from a falling stream in this tick, as one patch; and loose drops, which go on by themselves. */
  _fall(T, kind) {
    for (const d of T.drops.splice(0)) this.drops.add(d.x, d.y, d.z, d.r, d.u, d.v, d.w, kind); let V = 0; const m = [0, 0, 0, 0, 0, 0]; for (const q of T.landed.splice(0)) { V += q.V; [q.x, q.z, q.r, q.v, q.u, q.w].forEach((k, i) => { m[i] += k * q.V; }); } if (V < 1e-13) return null; const [x, z, r, v, u, w] = m.map((k) => k / V); if (Math.hypot(x, z) > CUP.RIM_R) return null;
    const h = 6 * this.drink.flow.h / Math.max(0.05, v), q = { x, z, y: this._level(x, z), r, v, flow: V / DT, vx: u, vz: w, lx: -u * h, lz: -w * h }; return q;
  }
  /** The part of the rod under the surface, d metres of it, lifts the drink by its own volume. */
  _sink(d) { const L = this.drink.flow, v = (Math.PI * ROD * ROD * d + 4.18879 * BALL ** 3 * Math.min(1, d / (2 * BALL))) / L.h ** 3; L.volume += v - (this.sunk || 0); this.sunk = v; }
  /** Where the rod is, with the hand's own small movements in it. */
  _pose() { const s = this.rod, t = this.clock, q = this.posed ||= {}; Object.assign(q, s); if (s.in > 0) { q.x += hand(t, 1, 0.0005, 0.00005); q.z += hand(t, 2, 0.0005, 0.00005); q.lx = hand(t, 3, 0.018, 0.0012); q.lz = hand(t, 4, 0.018, 0.0012); } return this.at = rodPose(q, this.drink.flow.rise); }
  _jug() {
    const j = this.jug, k = 1 - Math.exp(-DT * 9); j.x += (j.tx - j.x) * k; j.z += (j.tz - j.z) * k; const want = j.on ? 1 : 0, before = j.t; j.t = clamp(j.t + (want ? DT / 0.80 : (j.flowing ? 0 : -DT / 1.05)), 0, 1); if (before > 0 && !j.t) this.events.push(['stood', Math.max(0, 1 - j.used / JUG_ML)]); const e = ease(j.t), t = this.clock, edge = 0.05 * Math.sin(Math.PI * Math.min(1, e / 0.10)); /* it comes up, and down again, on one edge of its foot */
    if (j.shut && j.tilt < 0.7) j.shut = false; const spent = j.used >= JUG_ML || this.poured > FULL_ML, goal = j.on && !j.shut && !spent && j.t > 0.72 ? 1 : 0; this.full = spent && j.on; j.tilt += (goal - j.tilt) * (1 - Math.exp(-DT * (goal ? 4.2 : 6.5))); const ml = REST_ML + Math.max(0, JUG_ML - j.used), at = Math.min(26.999, (ml - REST_ML) / 2), need = LEAN[Math.floor(at)] + (LEAN[Math.floor(at) + 1] - LEAN[Math.floor(at)]) * (at % 1), pre = 0.6 * ease(clamp((j.t - 0.3) / 0.7, 0, 1)); this.tilt = need * (pre + (1 - pre) * Math.min(1, j.tilt / 0.80)) + 0.6 * Math.max(0, j.tilt - 0.80) + edge + e * hand(t, 5, 0.008, 0.0006); // a fuller jug pours sooner
    const yaw = this.yaw = 0.52 * e + (1 - e) * Math.atan2(PARK[2], -PARK[0]) + e * hand(t, 6, 0.012, 0.0008); const c = Math.cos(this.tilt), s = Math.sin(this.tilt), lx = LIP.x * c + LIP.y * s, ly = -LIP.x * s + LIP.y * c; // tilts toward its lip
    const out = j.out, lipY = LIQUID_Y + 0.066, tx = j.x - out * Math.cos(yaw), tz = j.z + out * Math.sin(yaw); const P = j.pos; const up = Math.sin(e * Math.PI) * 0.045; P.set(PARK[0] + (tx + hand(t, 7, 0.0015, 0.00007) - lx * Math.cos(yaw) - PARK[0]) * e, PARK[1] + (lipY + hand(t, 8, 0.0012, 0.00007) - ly) * e + up, PARK[2] + (tz + hand(t, 9, 0.0015, 0.00007) + lx * Math.sin(yaw) - PARK[2]) * e); j.e = e; if (e > 0) { const cy = Math.cos(yaw), sy = Math.sin(yaw); let up = 0; for (const [x, y, z] of HULL) { const a = x * c + y * s, X = P.x + a * cy + z * sy, Z = P.z - a * sy + z * cy; up = Math.max(up, RIM_Y + 0.006 - 3 * Math.max(0, Math.hypot(X, Z) - CUP.RIM_R - 0.010) - (P.y - x * s + y * c)); } P.y += up; }
    j.crest = crest(this.tilt); j.level = P.y + Math.min(levelIn(ml, this.tilt), j.crest[0] + HEAD * (j.flow / (this.pourKind === 'honey' ? ROPE : FLOW)) ** (2 / 3)); j.ml = ml; // the surface stays level, and stands as far above the spout's highest point as the flow over it needs
    const lip = [P.x + lx * Math.cos(yaw), P.y + ly, P.z - lx * Math.sin(yaw)]; const rate = j.shut ? 0 : clamp((j.tilt - 0.80) / 0.16, 0, 1); j.rate = rate;
    const honey = this.pourKind === 'honey', most = honey ? ROPE : FLOW, enough = most * rate ** 1.5 * (1 + (honey ? 0.06 : 0.10) * wander(t, 10) + (honey ? 0 : 0.09) * wander(3.3 * t, 12)); /* a hand's stream swells and thins, and what is left in the jug rocks */ j.flow = honey ? j.flow + (enough - j.flow) * DT / (enough > j.flow ? 0.35 : 0.8) : Math.max(enough, j.flow * (1 - DT / 0.11)); if (j.flow < 1.2e-8) j.flow = 0; /* what still clings to the spout comes after, less and less, and ends in drops */ const share = j.flow / most, s0 = (honey ? 0.06 : 0.35) * share ** (honey ? 0.4 : 0.2), r0 = Math.max(0.0011, Math.sqrt(j.flow / (Math.PI * s0 + 1e-9))), v0 = j.flow / (Math.PI * r0 * r0), ahead = v0 * 0.94 * Math.min(1, v0 / 0.24), down = -Math.sqrt(v0 * v0 - ahead * ahead), T = this.threads, was = this.lip || lip; this.lip = lip;
    if (rate > 0) { const q = jetPath(lip, [Math.cos(yaw) * ahead, down, -Math.sin(yaw) * ahead], r0, 64, LIQUID_Y + this.drink.heightAt(j.x, j.z) - 0.0005, this.path); j.time = q.time; j.out += (q.across - j.out) * (1 - Math.exp(-DT * 6)); this.breakup = clamp(q.time / breakupTime(r0, 1, T.st), 0, 1.4); } /* the lip stays as far back as the stream flies, so it lands where it was aimed */
    if (j.flow > 0) { T.pour(was, [Math.cos(yaw) * ahead, down, -Math.sin(yaw) * ahead], r0, lip.map((q, i) => clamp((q - was[i]) / DT, -1.5, 1.5))); j.used += j.flow * DT * 1e6; } else if (T.feed) T.pour(null); if (T.flying || T.feed) T.step(DT, this._level); j.flowing = j.flow > 0 || T.flying ? 1 : 0;
    const q = this._fall(T, 1); if (!q) { this.foot = null; this.mean *= 0.8; return; } if (this.hit) this.drink.flow.volume += this.hit.flow * DT / this.drink.flow.h ** 3; this.hit = q; const { x, z, r, v, flow } = q, got = flow * DT * 1e6, D = this.drink; j.hit = [x, z, r, v]; this.mean += (flow - this.mean) * 0.25; this.heat.add(got, CUP_ML + this.poured, this.pourT);
    { const w = this.foot || [x, z]; if (this.pourKind !== 'honey') D.press('stream', ...w, x, z, r, 0, v * v * clamp(0.5 * (flow / this.mean - 1), -0.3, 0.3)); this.foot = [x, z]; } /* the swellings that break a stream up also shake the surface it falls on */
    const same = this.pourKind === 'honey'; if (!same) { this.creamMl += got; D.cream += got; } const wide = Math.max(r, 0.9 * D.flow.h) + 0.35 * D.flow.h; D.add({ x, z, d: 0.001, tall: 0.004, r: wide, amount: same ? 0 : 1, thins: true }); if (this.pourKind === 'espresso') D.add({ x, z, d: 0.0005, tall: 0.0005, r: r + 0.0035, amount: 0.45, soft: true }); /* its foam, a tenth of an espresso, never goes under: it stays round the stream and spreads as a brown skin */
    this._air(DT * (same ? 5 : 34 * Math.min(2, v / 1.2) ** 3 + 700 * Math.min(1, Math.abs(flow / this.mean - 1))), x, z, r + 0.0045, same ? 0.008 : 0.018, same ? 0.0007 : 0.0018); // a smooth stream takes little air down with it, a lumpy one much more
  }
  _land(x, z, r, vy, kind, where, ago = 0, side = [0, 0]) {
    if (where === 'cup') {
      const D = this.drink, v = -vy, V = 4.18879 * r ** 3, ice = this.ice.n && this.ice.beside(x, z); if (ice) { this.ice.hit(ice.b, x, z, 1000 * V * v); x = ice.x; z = ice.z; if (r > 0.0006) D.flow.volume += V / D.flow.h ** 3; } /* it bursts on the ice and runs down beside it: no crater */ if (r > 0.0006) { const y = D.heightAt(x, z); let open = -y; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) open += 0.25 * D.heightAt(x + 0.012 * a, z + 0.012 * b); if (!ice) D.flow.drops.push({ x, z, r, v, vx: side[0], vz: side[1], y, open, kind, wait: DT - ago }); if (kind > 0.9 && this.pourKind !== 'honey') { this.creamMl += V * 1e6; D.cream += V * 1e6; this.heat.add(V * 1e6, CUP_ML + this.poured, this.pourT); D.add({ x, z, d: 0.0022, tall: 0.0015, r: r * 1.6, amount: Math.min(1, 154 * r), soft: true }); /* the crater it digs folds it into about four times its volume of the drink */ } }
      if (kind > 0.004 && kind < 0.5) D.add({ x, z, d: 0.0012, tall: 0.0008, r: 1.6 * r, amount: kind / 0.4 }); // fallen from a rod that was in cream
      if (r > 0.0011 && v > 0.6 && !ice) D.press('drop' + this.frame, x, z, x, z, 1.4 * r, 0, 0.12 * v * v); else D.kick(x, z, 1.5 * r, 0.35 * r);
      this.events.push([r > 0.0019 && v > 0.9 ? 'tap' : 'plip', v * r * 1000, this.jug.t > 0 ? 'jug' : 'one']); return;
    }
    const h = Math.hypot(x, z); if (h < 0.083) return; const s = this.spots[this.spot++ % 12]; s.x = x; s.z = z; s.r = clamp(r * 2.6, 0.0012, 0.006); s.a = 1; s.kind = kind;
  }
  dispose() { this.drink.dispose(); }
}
export { innerRadius, BOX };

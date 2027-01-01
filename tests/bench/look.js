import { App } from '../../src/app.js'; import { CUP_ML } from '../../src/physics/cup.js'; import range from '../../art/lm.json'; import { squeeze } from '../../src/render/squeeze.js'; import { films } from '../../src/liquid/drops.js'; import { AIR } from '../../src/liquid/steam.js'; window.AIR = AIR;
const A = Object.fromEntries(['room', 'room-small', 'walnut-color', 'walnut-detail', 'linen-color', 'linen-detail', 'lm-table', 'lm-table-jug', 'lm-objects', 'photons', 'mark'].map((k) => [k, '/art/' + k + '.webp'])); A.range = range; { /* packed here as tools/build.mjs packs them */ const pack = async (u, f) => URL.createObjectURL(await new Response(new Blob([f(new Uint8Array(await (await fetch(u)).arrayBuffer()))]).stream().pipeThrough(new CompressionStream('deflate'))).blob()); A.scene = await pack('/art/scene.bin', squeeze); A.jets = await pack('/art/jets.bin', (b) => b); A.drops = await pack('/art/drops.wasm', (b) => b); }
const app = window.app = new App(document.getElementById('c'), A); app.load(new URLSearchParams(location.search).get('q') || 'high', undefined, !new URLSearchParams(location.search).has('early')).then(() => { app.orbit.drift = 0; return app.stage.all; }).then(() => { return Promise.race([films.ready(), new Promise((ok) => setTimeout(ok, 25000))]); }).then(() => { window.ready = true; }).catch((e) => { console.error(e.stack); window.ready = 'fail'; });
/** Runs n frames of simulated time, drawing only the last few. */
window.play = (n, fn) => { const s = app.stage; for (let i = 0; i < n; i++) { fn?.(i); s.sim.step(); s.time += 1 / 60; } }; window.draw = (k = 3) => { for (let i = 0; i < k; i++) app.tick(1e-4); };
/** Ready-made moments, reached by running the simulation, for review pictures and the website. */
const spin = (r, w) => (i) => { const a = i / 60 * w, k = Math.min(1, i / 30); app.sim.stirTo(r * k * Math.cos(a), r * k * Math.sin(a)); };
const eye = window.eye = (e, at, f = 8) => { const o = app.orbit, d = e.map((v, i) => v - at[i]), r = Math.hypot(...d); o.goal = { r, yaw: Math.atan2(d[0], d[2]), pitch: Math.asin(d[1] / r), at: [...at], fstop: f }; o.now = structuredClone(o.goal); o.apply(); };
const fresh = window.fresh = (liquid = 'coffee', cup = 'ceramic') => { const s = app.stage, j = s.sim.jug; Object.assign(s.sim.rod, { in: 0, held: false }); s.setCup(cup); s.setLiquid(liquid); s.sim.setLiquid(liquid); s.sim.reset(); j.t = j.tilt = 0; play(30); s.sim.reset(); };
/** The drink with this share of cream stirred in evenly, at rest and without bubbles, to compare with exact pictures. */
window.evenly = (share) => { const s = app.sim, D = s.drink; s.bubbles.n = 0; if (share) { D.add({ x: 0, z: 0, d: 0.03, r: 0.3, tall: 0.1, amount: share }); s.creamMl = D.cream = share * CUP_ML; } play(1); s.bubbles.n = 0; };
window.scenes = {
  pour() { fresh(); play(75, () => app.sim.pourAt(0.012, -0.004, true)); eye([0.10, 0.215, 0.33], [-0.006, 0.075, 0]); },
  cream() { fresh(); play(110, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(150); eye([0.055, 0.27, 0.20], [0, 0.066, 0.002]); },
  swirl() { scenes.cream(); play(55, spin(0.026, 7)); app.sim.stirEnd(); play(45); eye([0.05, 0.29, 0.19], [0, 0.066, 0.002]); },
  mixed() { scenes.cream(); play(300, spin(0.030, 9)); app.sim.stirEnd(); play(60); eye([0.115, 0.325, 0.440], [0.004, 0.040, 0.002], 5.6); },
  glass() { fresh(window.drink || 'coffee', 'glass'); play(window.pour || 100, () => app.sim.pourAt(0.012, 0.012, true)); app.sim.pourAt(0.012, 0.012, false); play(window.wait || 60); eye([0.024, 0.074, 0.222], [0, 0.047, 0], 16); },
  ripples() { fresh(); play(2); app.sim.tap(0.018, 0.006); play(9); app.sim.tap(-0.012, 0.012); play(16); eye([-0.055, 0.175, 0.205], [0.004, 0.066, -0.004]); },
  vortex() { fresh(); play(260, spin(0.034, 14)); app.sim.stirEnd(); play(20); eye([0.06, 0.17, 0.21], [0, 0.064, 0]); },
  honey() { fresh('honey', 'glass'); play(130, () => app.sim.pourAt(0.012, 0.004, true)); app.sim.pourAt(0.012, 0.004, false); play(20); eye([0.04, 0.13, 0.26], [0, 0.050, 0]); },
  iced() { app.sim.setHeat('chilled'); fresh('coffee', window.cup || 'glass'); play(40); if (window.milk) { play(110, () => app.sim.pourAt(0.004, 0.030, true)); app.sim.pourAt(0.004, 0.030, false); play(80); } if (window.stir) { play(70, spin(0.024, 7)); app.sim.stirEnd(); play(30); } eye(...(window.close ? [[0.03, 0.17, 0.17], [0, 0.066, 0.004], 14] : [[0.05, 0.155, 0.27], [0, 0.050, 0], 16])); app.sim.want = 'hot'; },
  icedPour() { app.sim.setHeat('chilled'); fresh('coffee', 'glass'); play(100, () => app.sim.pourAt(0.004, 0.030, true)); eye([0.05, 0.155, 0.30], [0, 0.065, 0], 16); app.sim.want = 'hot'; },
  water() { fresh('water', 'glass'); app.sim.tap(0.01, 0); play(23); eye([0.05, 0.16, 0.27], [0, 0.045, 0]); },
  poster() { fresh(); play(120, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(120); play(34, spin(0.024, 6)); app.sim.stirEnd(); play(70); eye([0.045, 0.225, 0.33], [-0.040, 0.030, 0], 4); },
  posterLow() { scenes.poster(); eye([-0.10, 0.165, 0.36], [0.004, 0.052, 0], 3.2); },
  cover() { scenes.poster(); eye([0.07, 0.245, 0.28], [0.004, 0.044, 0], 4); },
  hard() { fresh(); play(window.long || 150, spin(0.036, 19)); eye([0.03, 0.20, 0.165], [0, 0.066, 0.002], 11); }, // three turns a second
  hardAfter() { scenes.hard(); app.sim.stirEnd(); play(window.after || 60); },
  dribble() { fresh(); play(130, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(window.after || 24); eye([0.10, 0.205, 0.30], [-0.006, 0.090, 0], 11); },
  /** Where the stream meets the drink, from close by. bare: leaves out the stream, the bubbles or the drops (lab). */
  foot() { const S = app.stage, all = { stream: S.stream.mesh, drops: S.drops.mesh, bubbles: S.bub.parts.map((p) => p.mesh) }; if (!window.still) { fresh(); play(window.after || 90, () => app.sim.pourAt(0.012, -0.004, true)); } window.still = false; for (const k in all) for (const m of [all[k]].flat()) m.layers.mask = window.bare === k ? 0 : (m.userData.mask ??= m.layers.mask); eye([0.012 + 0.036, 0.069 + 0.048, -0.004 + 0.112], [0.012, 0.072, -0.004], 16); },
  spout() { fresh(); play(window.after || 110, () => app.sim.pourAt(0.012, -0.004, true)); const l = app.sim.lip; eye([l[0] + 0.03, l[1] + 0.05, l[2] + 0.13], [l[0] - 0.014, l[1] - 0.004, l[2]], 11); },
  swing() { fresh(); play(110, (i) => app.sim.pourAt(0.030 * Math.sin(i / 9), -0.004, true)); eye([0.10, 0.215, 0.33], [-0.006, 0.090, 0], 11); },
  honeyPour() { fresh('honey', 'glass'); play(window.after || 120, () => app.sim.pourAt(0.012, 0.004, true)); eye([0.07, 0.17, 0.27], [0.004, 0.090, 0], 11); },
  honeyLift() { fresh('honey', window.cup || 'glass'); play(70, () => app.sim.stirTo(0.004, 0.006)); app.sim.stirEnd(); play(window.after || 60); eye([0.05, 0.15, 0.27], [0, 0.085, 0], 11); },
  edge() { fresh(); play(120, spin(0.036, 19)); app.sim.stirEnd(); play(window.after || 40); eye([0.0, 0.125, 0.115], [0, 0.072, -0.045], 11); }, // the far wall after a hard stir
  splash() { fresh(); play(2); app.sim.tap(0.006, 0.010); const F = app.sim.drink.flow, ms = window.after || 52; let n = 0; while (!((F.hits[0]?.t || 0) * 1000 > ms - 9) && n++ < 40) play(1); eye([0.035, 0.125, 0.165], [0.004, 0.072, 0.004], 5.6); }, // after: milliseconds since the drop touched the drink
  drop() { fresh(); play(2); app.sim.tap(0.006, 0.010); play(6); eye([0.035, 0.125, 0.185], [0.004, 0.080, 0.004], 5.6); },
  steam() { fresh(); play(window.after || 200); eye([0.10, 0.150, 0.42], [0, 0.125, 0], 5.6); },
  /** The same moment without steam: what is different is the steam. */
  steamOff() { scenes.steam(); app.stage.post.on.steam = false; setTimeout(() => { app.stage.post.on.steam = true; }, 4000); },
  /** Cream going in, from straight above. */
  pourTop() { fresh(); const n = window.after || 120, on = Math.min(n, 270); play(on, () => app.sim.pourAt(0.006, -0.002, true)); if (n > on) { app.sim.pourAt(0.006, -0.002, false); play(n - on); } eye([0.03, 0.30, 0.13], [0, 0.066, 0.002], 11); },
  /** The rod under clear water, seen through glass. */
  rodWater() { fresh('water', 'glass'); play(50, () => app.sim.stirTo(0.008, 0.006)); eye([0.03, 0.085, 0.24], [0, 0.050, 0], 11); },
  candle() { fresh(); play(2); eye([0.215, 0.060, -0.085], [0.235, 0.034, -0.215], 5.6); },
  steamLow() { fresh(); play(200); eye([-0.16, 0.115, 0.34], [0, 0.120, 0], 5.6); },
  steamStir() { fresh(); play(120); play(70, spin(0.034, 14)); eye([0.10, 0.150, 0.42], [0, 0.125, 0], 5.6); },
  steamPour() { fresh(); play(100, () => app.sim.pourAt(0.012, -0.004, true)); eye([0.10, 0.150, 0.42], [0, 0.125, 0], 5.6); },
  jug() { fresh(); play(2); eye([-0.105, 0.105, 0.085], [-0.148, 0.034, -0.092]); },
  jugPour() { fresh(); play(96, () => app.sim.pourAt(0.012, -0.004, true)); const p = app.sim.jug.pos; eye([p.x + 0.10, p.y + 0.05, p.z + 0.17], [p.x + 0.004, p.y + 0.035, p.z]); },
  jugAfter() { fresh(); play(150, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(200); eye([-0.105, 0.105, 0.085], [-0.148, 0.034, -0.092]); },
  jugDark() { fresh('cream'); play(2); eye([-0.105, 0.105, 0.085], [-0.148, 0.034, -0.092]); },
  handle() { fresh(); play(2); eye([0.185, 0.125, 0.150], [0.058, 0.052, 0.030]); },
  print() { fresh(); play(2); eye([0.012, 0.080, 0.215], [0.004, 0.044, 0.045]); },
  beans() { fresh(); play(2); eye([0.150, 0.080, 0.215], [0.132, 0.002, 0.066]); },
  rodIn() { fresh(); play(80, spin(0.022, 4)); eye([0.045, 0.185, 0.150], [0.012, 0.070, 0.004]); },
  rodUp() { fresh(); play(80, spin(0.022, 4)); app.sim.stirEnd(); play(22); const t = app.sim.at.tip; eye([t[0] + 0.045, t[1] + 0.045, t[2] + 0.105], [t[0] + 0.004, t[1] + 0.012, t[2]]); },
  rodMilk() { scenes.cream(); play(100, spin(0.024, 7)); app.sim.stirEnd(); play(22); const t = app.sim.at.tip; eye([t[0] + 0.045, t[1] + 0.045, t[2] + 0.105], [t[0] + 0.004, t[1] + 0.012, t[2]]); },
  espresso() { fresh('cream'); const n = window.after || 120, on = Math.min(n, 200); play(on, () => app.sim.pourAt(0.012, -0.004, true)); if (n > on) { app.sim.pourAt(0.012, -0.004, false); play(n - on); } eye([0.05, 0.27, 0.19], [0, 0.066, 0.002]); },
  latte() { fresh('cream'); play(70, () => app.sim.pourAt(0.010, 0, true)); app.sim.pourAt(0.01, 0, false); play(40); play(40, spin(0.02, 6)); app.sim.stirEnd(); play(30); eye([0.05, 0.27, 0.19], [0, 0.066, 0.002]); }
};

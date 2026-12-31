import { App } from '../../src/app.js'; import range from '../../art/lm.json';
const A = Object.fromEntries(['room', 'room-small', 'walnut-color', 'walnut-detail', 'linen-color', 'linen-detail', 'lm-table', 'lm-table-jug', 'lm-objects', 'photons', 'mark'].map((k) => [k, '/art/' + k + '.webp'])); A.scene = '/art/scene.bin'; A.range = range;
const app = window.app = new App(document.getElementById('c'), A); app.load(new URLSearchParams(location.search).get('q') || 'high').then(() => { app.orbit.drift = 0; window.ready = true; }).catch((e) => { console.error(e.stack); window.ready = 'fail'; });
/** Runs n frames of simulated time, drawing only the last few. */
window.play = (n, fn) => { const s = app.stage; for (let i = 0; i < n; i++) { fn?.(i); s.sim.step(); s.time += 1 / 60; } s.sim.surface.update(); }; window.draw = (k = 3) => { for (let i = 0; i < k; i++) app.tick(1e-4); };
/** Ready-made moments, reached by running the simulation, for review pictures and the website. */
const spin = (r, w) => (i) => { const a = i / 60 * w, k = Math.min(1, i / 30); app.sim.stirTo(r * k * Math.cos(a), r * k * Math.sin(a)); };
const eye = window.eye = (e, at, f = 8) => { const o = app.orbit, d = e.map((v, i) => v - at[i]), r = Math.hypot(...d); o.goal = { r, yaw: Math.atan2(d[0], d[2]), pitch: Math.asin(d[1] / r), at: [...at], fstop: f }; o.now = structuredClone(o.goal); o.apply(); };
const fresh = window.fresh = (liquid = 'coffee', cup = 'ceramic') => { const s = app.stage, j = s.sim.jug; s.setCup(cup); s.setLiquid(liquid); s.sim.setLiquid(liquid); s.sim.reset(); j.t = j.tilt = 0; play(30); s.sim.reset(); };
window.scenes = {
  pour() { fresh(); play(75, () => app.sim.pourAt(0.012, -0.004, true)); eye([0.10, 0.215, 0.33], [-0.006, 0.075, 0]); },
  cream() { fresh(); play(110, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(150); eye([0.055, 0.27, 0.20], [0, 0.066, 0.002]); },
  swirl() { scenes.cream(); play(55, spin(0.026, 7)); app.sim.stirEnd(); play(45); eye([0.05, 0.29, 0.19], [0, 0.066, 0.002]); },
  mixed() { scenes.cream(); play(300, spin(0.030, 9)); app.sim.stirEnd(); play(60); eye([0.115, 0.325, 0.440], [0.004, 0.040, 0.002], 5.6); },
  glass() { fresh(window.drink || "water", "glass"); play(window.pour || 100, () => app.sim.pourAt(0.012, 0.012, true)); app.sim.pourAt(0.012, 0.012, false); play(window.wait || 60); eye([0.024, 0.074, 0.222], [0, 0.047, 0], 16); },
  tea() { fresh('water', 'glass'); play(2); app.sim.dropTea(0.004, 0); play(240); play(200, spin(0.026, 9)); app.sim.stirEnd(); play(420); eye([0.02, 0.17, 0.235], [0, 0.040, 0]); },
  ripples() { fresh(); play(2); app.sim.tap(0.018, 0.006); play(9); app.sim.tap(-0.012, 0.012); play(16); eye([-0.055, 0.175, 0.205], [0.004, 0.066, -0.004]); },
  slosh() { fresh(); app.sim.bump(0.09, 0.02); play(11); eye([0.02, 0.14, 0.25], [0, 0.064, 0]); },
  vortex() { fresh(); play(260, spin(0.034, 14)); app.sim.stirEnd(); play(20); eye([0.06, 0.17, 0.21], [0, 0.064, 0]); },
  cocoa() { fresh(); for (let i = 0; i < 90; i++) { const a = i * 2.4, r = 0.026 * Math.sqrt(i / 90); app.sim.cocoa(r * Math.cos(a), r * Math.sin(a), 0.8); play(1); } play(60); play(40, spin(0.022, 6)); app.sim.stirEnd(); play(30); eye([0.05, 0.27, 0.19], [0, 0.066, 0.002]); },
  honey() { fresh('honey', 'glass'); play(60, spin(0.024, 5)); app.sim.stirEnd(); play(20); eye([0.04, 0.13, 0.26], [0, 0.050, 0]); },
  water() { fresh('water', 'glass'); app.sim.tap(0.01, 0); play(23); eye([0.05, 0.16, 0.27], [0, 0.045, 0]); },
  poster() { fresh(); play(120, () => app.sim.pourAt(0.012, -0.004, true)); app.sim.pourAt(0.012, -0.004, false); play(120); play(34, spin(0.024, 6)); app.sim.stirEnd(); play(70); eye([0.045, 0.225, 0.33], [-0.040, 0.030, 0], 4); },
  posterLow() { scenes.poster(); eye([-0.10, 0.165, 0.36], [0.004, 0.052, 0], 3.2); },
  cover() { scenes.poster(); eye([0.07, 0.245, 0.28], [0.004, 0.044, 0], 4); },
  splash() { fresh(); play(2); app.sim.tap(0.006, 0.010); let n = 0; while (!app.sim.rebound.length && n++ < 30) play(1); play(8); eye([0.035, 0.125, 0.165], [0.004, 0.072, 0.004], 5.6); },
  drop() { fresh(); play(2); app.sim.tap(0.006, 0.010); play(6); eye([0.035, 0.125, 0.185], [0.004, 0.080, 0.004], 5.6); },
  latte() { fresh('cream'); play(70, () => app.sim.pourAt(0.010, 0, true)); app.sim.pourAt(0.01, 0, false); play(40); play(40, spin(0.02, 6)); app.sim.stirEnd(); play(30); eye([0.05, 0.27, 0.19], [0, 0.066, 0.002]); }
};

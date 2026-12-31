// Imitates weaker devices on this PC: slow frames, another graphics chip's name, missing float targets and inexact shader maths.
// node tests/bench/weak.mjs [case,case] [folder]   Prints what the simulation did for each case, and whether it stayed sound.
// Every case holds the pour for 3.6 s, waits 2 s, stirs, and then has its quality level changed in the middle of things.
import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';

/** Runs inside the page, before the demo loads. */
export function imitate({ frameMs = 0, chip = '', noFloat = false, sloppy = false }) {
  if (frameMs) { let id = 0; const live = new Map(); window.requestAnimationFrame = (f) => { const k = ++id; live.set(k, setTimeout(() => { live.delete(k); f(performance.now()); }, frameMs)); return k; }; window.cancelAnimationFrame = (k) => { clearTimeout(live.get(k)); live.delete(k); }; }
  const P = WebGL2RenderingContext.prototype;
  if (chip) { const g = P.getParameter; P.getParameter = function (k) { return k === 0x9246 ? chip : g.call(this, k); }; }
  if (noFloat) { const x = P.getExtension; P.getExtension = function (n) { return /EXT_color_buffer_float|OES_texture_float_linear/.test(n) ? null : x.call(this, n); }; const l = P.getSupportedExtensions; P.getSupportedExtensions = function () { return l.call(this).filter((n) => !/EXT_color_buffer_float|OES_texture_float_linear/.test(n)); }; }
  // GLSL ES lets exp2, log2 and division (the tile lookup) miss by a few units in the last place; this PC's card happens to be exact
  if (sloppy) { const s = P.shaderSource; P.shaderSource = function (sh, src) { const at = src.lastIndexOf('precision highp int;'); if (at > 0) { const k = at + 20, off = (t) => ['float', 'vec2', 'vec3', 'vec4'].map((v) => t.replaceAll('T', v)).join('\n'); src = src.slice(0, k) + '\n' + off('T exp2_(T x) { return exp2(x) * 0.9999997; } T log2_(T x) { return log2(x) - 4e-7; }') + '\n' + src.slice(k).replace(/\bexp2\(/g, 'exp2_(').replace(/\blog2\(/g, 'log2_(').replace(/mod\(j, t\.x\)/g, '(j - t.x * floor(j / t.x))').replace(/ \/ t\.x\)/g, ' / t.x * 0.9999997)'); } return s.call(this, sh, src); }; }
}
export const CASES = {
  pc: {}, medium: { q: 'medium' }, low: { q: 'low' },
  surface: { frameMs: 45, chip: 'ANGLE (Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)' },
  phone: { frameMs: 70, chip: 'Adreno (TM) 740', touch: true },
  slowphone: { frameMs: 130, chip: 'Mali-G57', touch: true },
  nofloat: { chip: 'Mali-G57', noFloat: true, touch: true },
  sloppy: { chip: 'Adreno (TM) 740', sloppy: true, touch: true }
};
/** Cream in the volume (texel sum), fastest flow and whether anything is not a number. */
export const probe = () => { const a = window.app, s = a.sim, v = s.volume, r = a.stage.renderer, half = (h) => { const e = (h >> 10) & 31, f = h & 1023, g = h & 32768 ? -1 : 1; return e === 31 ? NaN : g * (e ? 2 ** (e - 25) * (1024 + f) : f * 2 ** -24); }, read = (t) => { const b = new Uint16Array(t.width * t.height * 4); r.readRenderTargetPixels(t, 0, 0, t.width, t.height, b); return b; };
  const vel = read(v.vel.r), dye = read(v.dye.r), film = read(s.flow.film.r); let top = 0, sum = 0, bad = 0, fl = 0; for (let i = 0; i < vel.length; i += 4) { const q = Math.hypot(half(vel[i]), half(vel[i + 1]), half(vel[i + 2])); if (q !== q) bad++; else top = Math.max(top, q); } for (let i = 0; i < dye.length; i += 4) { const q = half(dye[i]); if (q !== q) bad++; else sum += q; } for (let i = 0; i < film.length; i += 4) fl += half(film[i]);
  let swirl = 0; for (let i = 0; i < s.flow.vel64.length; i += 4) swirl = Math.max(swirl, Math.hypot(s.flow.vel64[i], s.flow.vel64[i + 1])); const dip = [...s.surface.dip.out].reduce((m, x) => [Math.min(m[0], x), Math.max(m[1], x)], [0, 0]).map((x) => +(x * 1000).toFixed(1));
  return { clock: s.clock, swirl: +swirl.toFixed(2), dip, tier: a.stage.tier, squeeze: +(a.stage.squeeze || 1).toFixed(2), poured: +s.creamMl.toFixed(1), inCup: +(sum / (dye.length / 4) * 1000).toFixed(2), film: +(fl / (film.length / 4) * 1000).toFixed(1), top: +top.toFixed(3), wave: +(s.modes.activity || 0).toFixed(4), bad, jug: +s.jug.t.toFixed(2) }; };

if (process.argv[1]?.endsWith('weak.mjs')) {
  const names = (process.argv[2] || Object.keys(CASES).join(',')).split(','), root = process.argv[3] ? path.resolve(process.argv[3]) : ROOT, out = path.join(ROOT, 'screenshots/weak', process.argv[3] ? 'other' : 'this'); fs.mkdirSync(out, { recursive: true }); const sv = await serve(root); let failed = 0;
  for (const n of names) {
    const c = CASES[n], size = c.touch ? { width: 390, height: 780, dpr: 2, mobile: true } : { width: 1280, height: 720 }, h = await open('about:blank', size), p = h.page; await p.addInitScript(imitate, c);
    await p.goto(sv.url + 'index.html' + (c.q ? '?q=' + c.q : '')); await p.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 60000 }); await p.click('#go'); const look = () => p.evaluate(probe), act = (...a) => p.evaluate((a) => window.__game.act(...a), a), pic = (k) => p.screenshot({ path: path.join(out, `${n}-${k}.png`) });
    const t0 = Date.now(), a = await look(); await act('pour', 0.012, -0.004, true); await p.waitForTimeout(3600); await pic('pour'); await act('pour', 0.012, -0.004, false); const ran = (await p.evaluate(() => window.app.sim.clock) - a.clock) / ((Date.now() - t0) / 1000); await p.waitForTimeout(2000);
    const b = await look(); await act('use', 'stir', 3); await p.waitForTimeout(2200); const d = await look(); await pic('stir'); await p.waitForTimeout(1800); const e = await look(); await p.evaluate(() => { const s = window.app.stage; s.setTier(s.tier === 'low' ? 'medium' : 'low'); }); await p.waitForTimeout(700); const f = await look(); await pic('changed');
    const bad = []; if (ran < 0.85) bad.push(`ran at ${Math.round(ran * 100)}% of real time`); if (b.poured < 8) bad.push(`3.6 s of pouring gave ${b.poured} ml`); const loss = (e.inCup / b.inCup - 1) * 100; if (!(Math.abs(loss) < 1.5)) bad.push(`cream changed by ${loss.toFixed(1)}% in 4 s`);
    const fast = Math.max(b.swirl, d.swirl, e.swirl), low = Math.min(b.dip[0], d.dip[0], e.dip[0]), high = Math.max(b.dip[1], d.dip[1], e.dip[1]); if (fast > 0.75) bad.push(`surface flow reached ${fast} m/s`); if (low < -8 || high > 6) bad.push(`surface stood ${low} to ${high} mm from level`); if (b.bad + d.bad + e.bad + f.bad) bad.push('not a number'); if (!(Math.abs(f.inCup / e.inCup - 1) < 0.05)) bad.push(`changing quality turned ${e.inCup} cream into ${f.inCup}`); if (h.logs.some((l) => !/not supported/.test(l))) bad.push('console: ' + h.logs[0].slice(0, 200));
    failed += bad.length > 0; console.log(`${bad.length ? 'FAIL' : 'ok  '} ${n.padEnd(9)} ${a.tier}>${e.tier}/${e.squeeze}  speed ${Math.round(ran * 100)}%  poured ${b.poured} ml  cream ${loss.toFixed(1)}%  swirl ${fast} m/s  surface ${low}..${high} mm  after change ${f.inCup}/${e.inCup}${bad.map((x) => '\n       ' + x).join('')}`); await h.browser.close();
  }
  sv.close(); process.exit(failed ? 1 : 0);
}

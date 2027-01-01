// Imitates weaker devices on this PC: slow frames, another graphics chip's name, missing smoothing of 32-bit textures and inexact shader maths.
// node tests/bench/weak.mjs [case,case] [folder]   Prints what the simulation did for each case, and whether it stayed sound.
// Every case holds the pour for 3.6 s, waits 2 s, stirs, and then has its quality level changed in the middle of things.
import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';

/** Runs inside the page, before the demo loads. */
export function imitate({ frameMs = 0, chip = '', noLinear = false, noFloat = false, sloppy = false }) {
  if (frameMs) { let id = 0; const live = new Map(); window.requestAnimationFrame = (f) => { const k = ++id; live.set(k, setTimeout(() => { live.delete(k); f(performance.now()); }, frameMs)); return k; }; window.cancelAnimationFrame = (k) => { clearTimeout(live.get(k)); live.delete(k); }; }
  const P = WebGL2RenderingContext.prototype;
  { const gone = new WeakSet(), d = P.deleteProgram; P.deleteProgram = function (p) { if (p) gone.add(p); return d.call(this, p); }; for (const k of ['getProgramParameter', 'getProgramInfoLog', 'useProgram', 'getActiveUniform', 'getActiveAttrib', 'getUniformLocation', 'getAttribLocation', 'linkProgram', 'getAttachedShaders', 'getUniformBlockIndex', 'detachShader', 'attachShader']) { const g = P[k]; P[k] = function (p, ...a) { if (p && gone.has(p)) window.stale ||= k + new Error('').stack.split('\n').slice(1, 7).map((l) => ' < ' + l.trim().replace(/\(?https?:.*\/([^/]+)\)?$/, '$1')).join(''); return g.call(this, p, ...a); }; } } /* who still asks about a program that has been deleted? */
  if (chip) { const g = P.getParameter; P.getParameter = function (k) { return k === 0x9246 ? chip : g.call(this, k); }; }
  if (noLinear || noFloat) { const no = noFloat ? /EXT_color_buffer_float|OES_texture_float_linear/ : /OES_texture_float_linear/, x = P.getExtension; P.getExtension = function (n) { return no.test(n) ? null : x.call(this, n); }; const l = P.getSupportedExtensions; P.getSupportedExtensions = function () { return l.call(this).filter((n) => !no.test(n)); }; }
  // GLSL ES lets exp2, log2 and division (the tile lookup) miss by a few units in the last place; this PC's card happens to be exact
  if (sloppy) { const s = P.shaderSource; P.shaderSource = function (sh, src) { const at = src.lastIndexOf('precision highp int;'); if (at > 0) { const k = at + 20, off = (t) => ['float', 'vec2', 'vec3', 'vec4'].map((v) => t.replaceAll('T', v)).join('\n'); src = src.slice(0, k) + '\n' + off('T exp2_(T x) { return exp2(x) * 0.9999997; } T log2_(T x) { return log2(x) - 4e-7; }') + '\n' + src.slice(k).replace(/\bexp2\(/g, 'exp2_(').replace(/\blog2\(/g, 'log2_(').replace(/mod\(j, t\.x\)/g, '(j - t.x * floor(j / t.x))').replace(/ \/ t\.x\)/g, ' / t.x * 0.9999997)'); } return s.call(this, sh, src); }; }
}
export const CASES = {
  pc: {}, medium: { q: 'medium' }, low: { q: 'low' },
  surface: { frameMs: 45, chip: 'ANGLE (Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)' },
  phone: { frameMs: 70, chip: 'Adreno (TM) 740', touch: true },
  slowphone: { frameMs: 130, chip: 'Mali-G57', touch: true },
  nolinear: { chip: 'Apple GPU', noLinear: true, touch: true },
  sloppy: { chip: 'Adreno (TM) 740', sloppy: true, touch: true }
};
/** Cream in the drink (ml), fastest flow, highest and lowest point of the surface, and whether anything is not a number. */
export const probe = () => { const a = window.app, s = a.sim, m = s.drink.measure(), r = (x, n) => +x.toFixed(n); return { clock: s.clock, tier: a.stage.tier, grid: s.drink.tier, squeeze: r(a.stage.squeeze || 1, 2), poured: r(s.creamMl, 2), want: r(s.drink.cream, 2), inCup: r(m.cream, 2), top: r(m.top, 3), dip: [r(m.low, 1), r(m.high, 1)], bad: m.bad, wave: r(s.activity, 4), jug: r(s.jug.t, 2) }; };
/** Waits, inside the page, until the drink runs on the grid it should. */
export const settled = () => window.app.stage.coming ? window.app.stage.coming.ready().then(() => new Promise((ok) => setTimeout(ok, 50))) : null;

if (process.argv[1]?.endsWith('weak.mjs')) {
  const names = (process.argv[2] || Object.keys(CASES).join(',')).split(','), root = process.argv[3] ? path.resolve(process.argv[3]) : ROOT, out = path.join(ROOT, 'screenshots/weak', process.argv[3] ? 'other' : 'this'); fs.mkdirSync(out, { recursive: true }); const sv = await serve(root); let failed = 0;
  for (const n of names) {
    const c = CASES[n], size = c.touch ? { width: 390, height: 780, dpr: 2, mobile: true } : { width: 1280, height: 720 }, h = await open('about:blank', size), p = h.page; await p.addInitScript(imitate, c);
    await p.goto(sv.url + 'index.html' + (c.q ? '?q=' + c.q : '')); await p.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 60000 }); await p.click('#go'); const look = () => p.evaluate(probe), act = (...a) => p.evaluate((a) => window.__game.act(...a), a), pic = (k) => p.screenshot({ path: path.join(out, `${n}-${k}.png`) });
    const built = () => p.evaluate(() => window.app.stage.whole !== false && !window.app.stage.coming), early = await built(); const t0 = Date.now(), a = await look(); await act('pour', 0.012, -0.004, true); await p.waitForTimeout(3600); await pic('pour'); await act('pour', 0.012, -0.004, false); const ran = (await p.evaluate(() => window.app.sim.clock) - a.clock) / ((Date.now() - t0) / 1000); /* the last drops leave the jug in the drink's own time, which a busy computer can hold back */ await p.waitForFunction((t) => window.app.sim.clock > t, await p.evaluate(() => window.app.sim.clock) + 2, { timeout: 9000 });
    const b = await look(), late_ = await built(); await act('use', 'stir', 3); await p.waitForTimeout(2200); const d = await look(); await pic('stir'); await p.waitForTimeout(1800); const e = await look(); await p.evaluate(() => { const s = window.app.stage; s.setTier(s.tier === 'low' ? 'medium' : 'low'); }); await p.waitForTimeout(700); await p.evaluate(settled); const f = await look(); await pic('changed');
    /* and once nothing is being built in the background any more */ await p.waitForFunction(() => window.app.stage.whole !== false && !window.app.stage.coming, null, { timeout: 60000 }).catch(() => {}); const since = Date.now(); await act('use', 'stir', 3); const c0 = await p.evaluate(() => window.app.sim.clock), t1 = Date.now(); await p.waitForTimeout(3000); const then = (await p.evaluate(() => window.app.sim.clock) - c0) / ((Date.now() - t1) / 1000);
    const bad = []; if (ran < 0.85) bad.push(`ran at ${Math.round(ran * 100)}% of real time`); if (b.poured < 8) bad.push(`3.6 s of pouring gave ${b.poured} ml`); const loss = (e.inCup / e.want / (b.inCup / b.want) - 1) * 100, late = e.poured - b.poured; if (!(Math.abs(loss) < 1.5)) bad.push(`cream changed by ${loss.toFixed(1)}% in 4 s`);
    const fast = Math.max(b.top, d.top, e.top), low = Math.min(b.dip[0], d.dip[0], e.dip[0]), high = Math.max(b.dip[1], d.dip[1], e.dip[1]); if (fast > 2.2) bad.push(`flow reached ${fast} m/s`); if (low < -10 || high > 9) bad.push(`surface stood ${low} to ${high} mm from level`); if (b.bad + d.bad + e.bad + f.bad) bad.push('not a number'); if (!(Math.abs(f.inCup / e.inCup - 1) < 0.05)) bad.push(`changing quality turned ${e.inCup} cream into ${f.inCup}`); if (h.logs.some((l) => !/not supported/.test(l))) bad.push('console: ' + h.logs[0].slice(0, 200));
    failed += bad.length > 0; console.log(`${bad.length ? 'FAIL' : 'ok  '} ${n.padEnd(9)} ${a.tier}>${e.tier}/${e.squeeze}  speed ${Math.round(ran * 100)}%, later ${Math.round(then * 100)}% (built: ${early ? 'before the start' : late_ ? 'while pouring' : ((since - t0) / 1000).toFixed(0) + ' s after the start'})  poured ${b.poured} ml  cream ${loss.toFixed(1)}%  flow ${fast} m/s  surface ${low}..${high} mm  after change ${f.inCup}/${e.inCup}${late > 0.01 ? `  ${late.toFixed(2)} ml fell later` : ''}${bad.map((x) => '\n       ' + x).join('')}${bad.length ? '\n       ' + [b, d, e, f].map((q) => `at ${(q.clock - a.clock).toFixed(1)} s ${q.inCup} of ${q.want} ml, ${q.top} m/s, ${q.grid}`).join('; ') : ''}`); { const q = await p.evaluate(() => window.stale || ''); if (q) console.log('       a deleted program was asked about: ' + q); } await h.browser.close();
  }
  sv.close(); process.exit(failed ? 1 : 0);
}

// Films the built page on the real GPU and puts the moments on one sheet per scene:
//   node tests/lab/film.mjs [q=high] [w=1280] [h=720] scene scene:cup=glass:liquid=water ...
import fs from 'node:fs'; import path from 'node:path';
import { serve, open } from '../../tools/page.mjs';
const near = { r: 0.27, pitch: 0.62, yaw: 0.30, at: [0, 0.070, 0] }, close = { r: 0.17, pitch: 0.50, yaw: 0.25, at: [0, 0.070, 0.004] }, side = { r: 0.24, pitch: 0.20, yaw: 0.35, at: [0, 0.050, 0] }, top = { r: 0.24, pitch: 1.25, yaw: 0.30, at: [0, 0.070, 0] };
const VIEW = { near, close, side, top, hero: null, shot: 0 }, stir = (w, r, a = 0) => `{ const a = ${a} + f / 60 * ${w}; app.sim.stirTo(${r} * Math.cos(a), ${r} * Math.sin(a)); }`;
const SCENES = {
  rest: { view: 'near', n: 2, every: 45, cols: 2 }, hero: { view: 'hero', n: 1, every: 60, cols: 1, full: 1 },
  pour: { view: 'near', each: 'app.sim.pourAt(0.010, 0.004, f < 170)', n: 16, every: 20 },
  poured: { view: 'near', each: 'app.sim.pourAt(0.010, 0.004, f < 200)', n: 6, every: 80, cols: 3 },
  stir: { view: 'near', before: 'for (let f = 0; f < 150; f++) { app.sim.pourAt(0.010, 0.004, f < 110); app.sim.step(); }', each: `if (f < 300) ${stir(10, 0.028)} else if (f === 300) app.sim.stirEnd()`, n: 12, every: 40 },
  black: { view: 'near', each: `if (f < 300) ${stir(10, 0.028)} else if (f === 300) app.sim.stirEnd()`, n: 12, every: 40 },
  line: { view: 'near', each: 'if (f < 100) app.sim.stirTo(-0.034 + 0.068 * Math.min(1, f / 40), 0.004); else if (f === 100) app.sim.stirEnd()', n: 12, every: 10 },
  drop: { view: 'close', before: 'app.sim.tap(0.004, 0.006); for (let f = 0; f < 5; f++) app.sim.step();', n: 16, every: 1 },
  nudge: { view: 'near', before: 'app.sim.bump(0.095, 0.03)', n: 12, every: 3 },
  cocoa: { view: 'near', each: `if (f < 60) app.sim.cocoa(0.018 * Math.sin(f * 0.13), 0.012 * Math.cos(f * 0.17)); if (f > 120 && f < 260) ${stir(7, 0.026)} else if (f === 260) app.sim.stirEnd()`, n: 8, every: 45 },
  tea: { view: 'near', before: 'app.sim.dropTea(0.005, 0.0)', each: `if (f > 500 && f < 700) ${stir(8, 0.026)} else if (f === 700) app.sim.stirEnd()`, n: 12, every: 90 },
  still: { view: 'near', n: 1, every: 600, cols: 1 }
};
const o = { q: 'high', w: 1280, h: 720 }, list = []; for (const a of process.argv.slice(2)) { const m = a.match(/^(q|w|h|mobile)=(.+)$/); if (m) o[m[1]] = isNaN(+m[2]) ? m[2] : +m[2]; else list.push(a); }
const s = await serve(), { browser, page, logs, outside } = await open(s.url + 'index.html?q=' + o.q, { width: o.w, height: o.h, mobile: !!o.mobile }), dir = path.join(process.env.OUT || 'screenshots', 'film'); fs.mkdirSync(dir, { recursive: true });
try {
  const t0 = Date.now(); await page.waitForFunction(() => window.__game?.isIdle() || !document.getElementById('go').hidden, null, { timeout: 60000 }); console.log('ready after', ((Date.now() - t0) / 1000).toFixed(1), 's', JSON.stringify(await page.evaluate(() => __game.getState().shaderError)));
  await page.evaluate(() => { __game.newGame(); __game.pause(); app.stop(); app.orbit.drift = 0; });
  for (const a of list) {
    const [name, ...r] = a.split(':'), x = { ...SCENES[name], ...Object.fromEntries(r.map((q) => { const [k, v] = q.split('='); return [k, isNaN(+v) ? v : +v]; })) };
    try {
      const out = await page.evaluate(async ({ x, view }) => { const ch = new MessageChannel(), breathe = () => new Promise((ok) => { ch.port1.onmessage = ok; ch.port2.postMessage(0); }); // bubbles, leaves and the wet wall read the flow back from the graphics card, which only answers between two tasks
        __game.act('cup', x.cup || 'ceramic'); __game.act('liquid', x.liquid || 'coffee'); __game.act('heat', x.heat || 'hot'); __game.act('fresh'); const s = app.stage, c = s.renderer.domElement; app.orbit.to(view ? 'hero' : x.view, true); if (view) { const b = app.orbit; Object.assign(b.goal, view); b.now = structuredClone(b.goal); b.apply(); } s.post.focus = app.restFocus();
        for (let i = 0; i < 20; i++) { app.sim.step(); s.frame(1 / 60, false); await breathe(); } new Function(x.before || '')(); const each = new Function('f', x.each || ''), W = x.full ? c.width : Math.round(c.height * 1.2), H = c.height, k = x.full ? 1 : x.big ? 1 : 0.62, cols = x.cols || 4, w = Math.round(W * k), h = Math.round(H * k), sheet = document.createElement('canvas'); sheet.width = w * Math.min(cols, x.n); sheet.height = h * Math.ceil(x.n / cols); const g = sheet.getContext('2d'); g.imageSmoothingQuality = 'high'; const gl = s.renderer.getContext(), px = new Uint8Array(4), t = performance.now();
        for (let i = 0; i < x.n; i++) { for (let j = 0; j < x.every; j++) { each(i * x.every + j); app.sim.step(); s.frame(1 / 60, false); await breathe(); } s.frame(0, false); g.drawImage(c, (c.width - W) / 2, 0, W, H, (i % cols) * w, Math.floor(i / cols) * h, w, h); } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        return { ms: (performance.now() - t) / (x.n * x.every), cream: app.sim.creamMl.toFixed(1), act: app.sim.activity.toFixed(3), m: (({ cream, ink, top, low, high, bad }) => `${cream.toFixed(1)} ml found, ink ${ink.toFixed(3)} (brew ${app.sim.brew.toFixed(3)} powder ${app.sim.powder.toFixed(2)}), top speed ${top.toFixed(2)}, surface ${low.toFixed(1)} to ${high.toFixed(1)} mm, bad ${bad}`)(app.sim.drink.measure()), url: sheet.toDataURL('image/png') };
      }, { x, view: VIEW[x.view] }); const f = path.join(dir, `${(x.as || a.replace(/[^\w.=-]/g, '_'))}-${o.q}.png`); fs.writeFileSync(f, Buffer.from(out.url.split(',')[1], 'base64')); console.log(a, path.basename(f), out.ms.toFixed(1) + ' ms a frame', out.cream + ' ml', 'speed ' + out.act, '|', out.m);
    } catch (e) { console.log(a, 'FAILED', e.message.slice(0, 900)); }
  }
  console.log(JSON.stringify(await page.evaluate(() => ({ err: app.stage.shaderError, MB: Math.round(app.sim.drink.g.bytes / 1e6), px: [app.stage.w, app.stage.h] }))));
} catch (e) { console.log('FAILED', e.message.slice(0, 900), await page.evaluate(() => document.getElementById('msg')?.textContent).catch(() => '')); } finally { if (outside.length) console.log('outside requests', outside); console.log([...new Set(logs)].slice(0, 6).join('\n')); await browser.close(); s.close(); }

// What one frame of the whole page costs at a given size: node tests/bench/frame.mjs [q=high] [size=1920x1080]
import { serve, open } from '../../tools/page.mjs';
const get = (k, d) => (process.argv.find((a) => a.startsWith(k + '=')) || `${k}=${d}`).slice(k.length + 1), q = get('q', 'high'), [width, height] = get('size', '1920x1080').split('x').map(Number), sv = await serve(), { browser, page, logs } = await open('about:blank', { width, height }); let bad = 0;
try {
  await page.goto(sv.url + 'index.html?q=' + q); await page.waitForFunction(() => window.__game?.isIdle(), null, { timeout: 90000 });
  console.log(JSON.stringify(await page.evaluate(() => {
    __game.newGame(); __game.pause(); app.stop(); const s = app.stage, gl = s.renderer.getContext(), px = new Uint8Array(4), wait = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }, out = { size: [s.renderer.domElement.width, s.renderer.domElement.height] };
    const run = (name, each, n = 90) => { __game.act('fresh'); const time = (draw) => { const go = (m, from) => { for (let f = 0; f < m; f++) { each(from + f); app.sim.step(); s.time += 1 / 60; if (draw) s.frame(1 / 60, false); } wait(); }; go(20, 0); const t = performance.now(); go(n, 20); return +((performance.now() - t) / n).toFixed(2); }; out[name] = { all: time(true), liquid: time(false) }; };
    run('still', () => {}); run('pour', (f) => app.sim.pourAt(0.012, -0.004, true)); run('stir', (f) => { const a = f / 60 * 12; app.sim.stirTo(0.030 * Math.cos(a), 0.030 * Math.sin(a)); }); return out;
  })));
} catch (e) { bad = 1; console.log('FAILED', e.message.slice(0, 500)); } finally { const l = logs.filter((x) => !/404/.test(x)); if (l.length) console.log(l.slice(0, 4).join('\n')); await browser.close(); sv.close(); } process.exit(bad);

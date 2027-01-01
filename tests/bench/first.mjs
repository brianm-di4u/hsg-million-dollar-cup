// A first visit, with nothing stored: when can the drink be used, does it look the same before and after the last shaders arrive, and does anything stutter meanwhile? node tests/bench/first.mjs [quality]
import fs from 'node:fs'; import path from 'node:path'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', out = path.join(ROOT, 'screenshots/first'); fs.mkdirSync(out, { recursive: true }); const sv = await serve(); let bad = 0;
for (const use of ['still', 'pour']) {
  const { browser, page, logs } = await open('about:blank', { width: 1280, height: 720 });
  try {
    await page.goto(sv.url + 'index.html?q=' + q); await page.waitForFunction(() => !document.getElementById('go').hidden, null, { timeout: 90000 });
    const r = await page.evaluate(async (use) => {
      const S = app.stage, early = S.liquid.material.name, gaps = [], wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), shot = async () => { const b = await __game.shot(); return new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }); };
      app.orbit.drift = 0; document.getElementById('go').click(); await wait(1200); let a = null, b = null, was = 0, go = true; const look = (t) => { if (was) gaps.push([t - was, S.whole]); was = t; if (go) requestAnimationFrame(look); };
      if (use === 'still') { __game.pause(); a = await shot(); await S.all; b = await shot(); } else { requestAnimationFrame(look); __game.act('tool', 'pour'); __game.act('use', 'pour', 3); await wait(1500); a = null; const mid = S.whole; await S.all; await wait(2500); go = false; b = await shot(); gaps.mid = mid; }
      const m = Object.fromEntries(performance.getEntriesByType('mark').map((m) => [m.name, Math.round(m.startTime)])); return { early, after: S.liquid.material.name, marks: m, a, b, error: S.shaderError || null, ml: app.sim.creamMl, before: gaps.filter((g) => !g[1]).map((g) => g[0]), since: gaps.filter((g) => g[1]).map((g) => g[0]) };
    }, use);
    for (const k of ['a', 'b']) if (r[k]) fs.writeFileSync(path.join(out, `${use}-${q}-${k}.png`), Buffer.from(r[k].split(',')[1], 'base64'));
    const top = (l) => l.length ? `${l.length} pictures, middle ${[...l].sort((x, y) => x - y)[l.length >> 1].toFixed(1)} ms, longest ${[...l].sort((x, y) => y - x).slice(0, 4).map((v) => v.toFixed(0)).join(', ')}` : 'none';
    console.log(`${use}: starts with ${r.early}, then ${r.after}; ${Object.entries(r.marks).map((m) => m.join(' ')).join(', ')} ms; ${r.ml.toFixed(1)} ml${r.error ? '; ERROR ' + r.error : ''}`); if (use === 'pour') console.log(`  while building: ${top(r.before)}\n  afterwards: ${top(r.since)}`);
    const l = logs.filter((x) => !/GL Driver Message|GPU stall/i.test(x)); if (l.length || r.error) { bad = 1; console.log('  console: ' + l.slice(0, 3).join(' | ').slice(0, 600)); }
  } catch (e) { bad = 1; console.log(use + ' FAILED ' + e.message.slice(0, 500)); } finally { await browser.close(); }
}
sv.close(); process.exit(bad);

// Compiles every shader with the graphics driver and reports those it refuses. WebGL itself hides this until the first use.
// node tests/bench/compile.mjs [quality]   (also run by the suite); writes the driver's version of a refused shader to screenshots/look/<name>.hlsl
import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', dir = path.join(ROOT, 'tests/bench'), out = path.join(ROOT, 'screenshots/look'); fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 640, height: 360 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 60000 });
  const all = await page.evaluate(`(() => { const gl = app.stage.renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_shaders'); return app.stage.renderer.info.programs.map((p) => { const log = gl.getProgramInfoLog(p.program) || '', ok = gl.getProgramParameter(p.program, gl.LINK_STATUS); return { name: p.name, ok, log: log.trim(), src: ok && !log.trim() ? '' : dbg?.getTranslatedShaderSource(p.fragmentShader) || '' }; }); })()`);
  const bad = all.filter((p) => !p.ok || /error|failed/i.test(p.log)); for (const p of bad) { console.log('REFUSED', p.name, p.log.split('\n')[0]); fs.writeFileSync(path.join(out, p.name + '.hlsl'), p.src); }
  console.log(`${all.length} programs, ${bad.length} refused by the driver`); if (bad.length || !all.length) process.exitCode = 1;
} catch (e) { console.log('FAILED', e.message.slice(0, 400)); process.exitCode = 1; } finally { await browser.close(); sv.close(); }

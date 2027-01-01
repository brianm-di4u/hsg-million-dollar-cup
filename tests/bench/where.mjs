// Where does cream appear from nothing? A cell looks up what was in it a tick ago; if neighbouring cells look up places that lie closer together
// than they do themselves, what is there gets more. This adds that up by place: under the surface, along the wall, in the open.
// node tests/bench/where.mjs [quality] [thins: 0,1]
import { build } from 'esbuild'; import path from 'node:path'; import { serve, open, ROOT } from '../../tools/page.mjs';
const q = process.argv[2] || 'high', dir = path.join(ROOT, 'tests/bench');
await build({ entryPoints: [path.join(dir, 'look.js')], bundle: true, format: 'esm', outfile: path.join(dir, 'look.out.js'), logLevel: 'error', loader: { '.json': 'json' } });
const sv = await serve(), { browser, page, logs } = await open(sv.url + 'tests/bench/look.html?q=' + q, { width: 480, height: 270 });
try {
  await page.waitForFunction('window.ready', null, { timeout: 60000 }); if (await page.evaluate('window.ready') === 'fail') throw new Error('load failed');
  for (const thins of (process.argv[3] || '0,1').split(',').map(Number)) {
    const out = await page.evaluate((thins) => {
      fresh(); const s = app.sim, d = s.drink, f = d.flow, g = d.g, { N, M } = f, W = N * 8, h3 = f.h ** 3 * 1e6; s.rnd = () => 0.3; d.loose = true; d.thins = thins; const rows = [], carry = d.carry.bind(d); let on = false, sum = {}, real = 0;
      const at = (x, y, z) => ((z + N * (y >> 3)) * W + x + N * (y & 7)) * 4, names = ['under the surface 0-1', '1-2', '2-4', '4-8', 'deeper', 'wall 2-1', 'wall 1-0', 'past the wall'];
      d.carry = () => { if (!on) return carry(); const a = g.read(d.path.r), e = g.read(f.surf), w = g.read(f.wall), was = d.measure().cream; carry(); const c = g.read(d.mix.r), now = d.measure().cream; real += now - was;
        const E = (x, z) => e[(z * N + x) * 4], top = (x, z) => { const y = Math.min(M - 1.001, Math.max(0, E(x, z) - 0.5)), j = Math.floor(y), t = y - j, p = at(x, j, z), q = at(x, j + 1, z); return [0, 1, 2].map((k) => a[p + k] * (1 - t) + a[q + k] * t); };
        const T = new Float32Array(N * N * 5); for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) { const t = top(x, z), i = (z * N + x) * 5; T[i] = t[0]; T[i + 1] = t[1]; T[i + 2] = t[2]; T[i + 3] = 0.5 * (E(x + 1, z) - E(x - 1, z)); T[i + 4] = 0.5 * (E(x, z + 1) - E(x, z - 1)); }
        const go = (x, y, z) => { const p = at(x, y, z), i = (z * N + x) * 5; return [a[p], a[p + 2], T[i + 1] - a[p + 1] + T[i + 3] * (a[p] - T[i]) + T[i + 4] * (a[p + 2] - T[i + 2])]; };
        for (let y = 1; y < M - 1; y++) for (let z = 2; z < N - 2; z++) for (let x = 2; x < N - 2; x++) { const p = at(x, y, z), C = c[p], deep = E(x, z) - y - 0.5, sd = w[p + 3]; if (C < 1e-4 || deep < 0 || sd > 0.5) continue;
          const X = go(x + 1, y, z), x_ = go(x - 1, y, z), Y = go(x, y + 1, z), y_ = go(x, y - 1, z), Z = go(x, y, z + 1), z_ = go(x, y, z - 1), D = (A, B) => A.map((v, i) => 0.5 * (v - B[i])), u = D(X, x_), v = D(Z, z_), n = D(y_, Y); // along x, z and depth
          const a1 = 1 + u[0], a2 = u[1], a3 = u[2] + T[(z * N + x) * 5 + 3], b1 = v[0], b2 = 1 + v[1], b3 = v[2] + T[(z * N + x) * 5 + 4], c1 = n[0], c2 = n[1], c3 = 1 + n[2], det = a1 * (b2 * c3 - b3 * c2) - a2 * (b1 * c3 - b3 * c1) + a3 * (b1 * c2 - b2 * c1);
          const k = sd > 0 ? 7 : sd > -1 ? 6 : sd > -2 ? 5 : deep < 1 ? 0 : deep < 2 ? 1 : deep < 4 ? 2 : deep < 8 ? 3 : 4; sum[k] = (sum[k] || 0) + C * (1 - det) * h3; } };
      const tell = (name) => { rows.push(name.padEnd(9) + ' really ' + real.toFixed(2) + ' ml; by the map ' + Object.values(sum).reduce((a, b) => a + b, 0).toFixed(2) + ': ' + names.map((n, i) => n + ' ' + (sum[i] || 0).toFixed(2)).join(', ')); sum = {}; real = 0; };
      play(108, () => s.pourAt(0.012, -0.004, true)); s.pourAt(0.012, -0.004, false); play(25); on = true; for (let i = 0; i < 4; i++) { play(30); tell('tick ' + (133 + 30 * i)); } d.carry = carry; d.loose = false; d.thins = 1; return rows.join('\n') + '\nhave ' + d.measure().cream.toFixed(2) + ', wanted ' + d.cream.toFixed(2); }, thins);
    console.log('thins ' + thins + '\n' + out); } console.log(logs.filter((l) => !/404/.test(l)).slice(0, 3).join('\n'));
} catch (e) { console.log('FAILED', e.message.slice(0, 500)); process.exitCode = 1; } finally { await browser.close(); sv.close(); }

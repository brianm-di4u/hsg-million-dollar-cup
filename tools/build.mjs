// Bundles the page: index.html plus hashed files in assets/ and vendor/. Usage: node tools/build.mjs [--check]
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ROOT = path.resolve(import.meta.dirname, '..'), SRC = path.join(ROOT, 'art'), CHECK = process.argv.includes('--check'), hash = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 8), out = new Map();
const names = {}, put = (dir, base, ext, buf) => { const n = `${dir}/${base}.${hash(buf)}.${ext}`; out.set(n, buf); return n; };
for (const f of fs.readdirSync(SRC).sort()) { if (f === 'lm.json') continue; const [, b, e] = f.match(/^(.*)\.(\w+)$/); names[b] = put('assets', b, e, fs.readFileSync(path.join(SRC, f))); }
names.range = JSON.parse(fs.readFileSync(path.join(SRC, 'lm.json')));
const r = await build({ entryPoints: { main: path.join(ROOT, 'src/main.js') }, bundle: true, format: 'esm', minify: true, target: ['es2022'], write: false, outdir: ROOT, define: { ASSETS: JSON.stringify(names) }, legalComments: 'none', loader: { '.json': 'json' } });
const main = put('vendor', 'cup', 'js', Buffer.from('/*! Million-Dollar Cup, MIT. Includes three.js, MIT, (c) 2010-2026 three.js authors. */\n' + r.outputFiles[0].text));
let html = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8').replace('/*STYLE*/', () => fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8').replace(/\/\*[^]*?\*\//g, '').replace(/\n/g, '')).replace('/*MAIN*/', () => main); out.set('index.html', Buffer.from(html));
let changed = 0; const live = new Set(out.keys());
for (const d of ['assets', 'vendor']) for (const f of fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d)) : []) if (!live.has(`${d}/${f}`)) { changed++; if (!CHECK) fs.unlinkSync(path.join(ROOT, d, f)); }
for (const [n, b] of out) { const p = path.join(ROOT, n); if (fs.existsSync(p) && fs.readFileSync(p).equals(b)) continue; changed++; if (!CHECK) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, b); } }
const kb = (f) => Math.round([...out].filter(([n]) => f(n)).reduce((s, [, b]) => s + b.length, 0) / 1024); console.log(`${CHECK ? 'checked' : 'built'} ${out.size} files, ${changed} changed; first load ${kb((n) => !n.includes('room-small'))} KB on High, ${kb((n) => !/room\.\w+\.webp/.test(n))} KB on Low`);
if (CHECK && changed) { console.error('index.html, assets/ or vendor/ do not match src/ and art/. Run npm run build.'); process.exit(1); }

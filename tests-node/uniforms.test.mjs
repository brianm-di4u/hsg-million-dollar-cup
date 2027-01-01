// Every setting that the renderer writes must exist: a name left over from older code stops the page before its first picture.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const read = (f) => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8'), all = (s, re) => new Set([...s.matchAll(re)].map((m) => m[1]));
test('no setting is written that nobody declares', () => {
  const liquid = read('render/liquid.js'), stage = read('render/stage.js'), files = ['render/stage.js', 'render/light.js', 'render/room.js', 'render/lit.js', 'render/materials.js', 'render/extras.js', 'render/liquid.js'].map(read).join('\n'), from = liquid.indexOf('const u = { ...shared, uDye'); assert.ok(from > 0);
  const own = all(liquid.slice(from, from + 4000), /\b(u\w+):/g), any = all(files, /\b(u\w+): \{ value/g); for (const m of liquid.matchAll(/\bu\.(u\w+)\s*=/g)) own.add(m[1]);
  const miss = [...all(stage, /\bLU\.(u\w+)\.value/g)].filter((k) => !own.has(k) && !any.has(k)), missS = [...all(stage, /\b(?:shared|S)\.(u\w+)\.value/g)].filter((k) => !any.has(k)); assert.deepEqual([...miss, ...missS], []);
});

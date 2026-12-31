// GitHub runs each browser check on its own machine, from a list in the workflow. This keeps that list complete.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('the workflow runs every browser check', () => {
  const checks = [...read('tests/run.mjs').matchAll(/^  async (\w+)\(\) \{/gm)].map((m) => m[1]).sort();
  const listed = read('.github/workflows/test.yml').match(/checks: \[(.+)\]/)[1].replace(/["\s]/g, '').split(',').sort();
  assert.ok(checks.length >= 9); assert.deepEqual(listed, checks);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');

test('die CSP erlaubt genau die Skripte, die direkt in den Seiten stehen', () => {
  const wanted = new Set();
  const cwd = new URL('..', import.meta.url);
  for (const file of globSync('**/*.html', { cwd, exclude: ['node_modules/**'] })) {
    for (const [, attributes, code] of read(file).matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/src=|ld\+json/.test(attributes)) continue;
      wanted.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
    }
  }
  assert.ok(wanted.size > 0);
  const allowed = read('_headers').match(/'sha256-[^']+'/g);
  assert.deepEqual(allowed.toSorted(), [...wanted].toSorted());
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANGS, content } from '../scripts/content.js';

const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');

test('der Fallback-Text im HTML entspricht dem englischen Inhalt', () => {
  for (const match of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
    const [, key, text] = match;
    const fallback = text.replace(/\s+/g, ' ').trim();
    if (fallback === '') continue;
    assert.equal(fallback, content.en[key].trim(), `${key}: HTML-Fallback weicht von content.js ab`);
  }
});

test('jedes App-Bild gibt es in allen Sprachen und Farbschemata', () => {
  const shots = [...html.matchAll(/data-shot="(\w+)"/g)].map((match) => match[1]);
  assert.ok(shots.length > 0);
  for (const shot of shots) {
    for (const lang of LANGS) {
      for (const theme of ['light', 'dark']) {
        const path = `images/${shot}-${lang}-${theme}.webp`;
        assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
      }
    }
  }
});

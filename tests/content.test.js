import { test } from 'node:test';
import assert from 'node:assert/strict';

import { LANGS, content } from '../scripts/content.js';

test('alle Sprachen haben dieselben Schluessel', () => {
  for (const lang of LANGS) {
    assert.deepEqual(Object.keys(content[lang]).sort(), Object.keys(content.de).sort(), lang);
  }
});

test('kein Text ist leer', () => {
  for (const lang of LANGS) {
    for (const [key, value] of Object.entries(content[lang])) {
      assert.ok(value.trim(), `${lang}.${key} ist leer`);
    }
  }
});

test('keine Gedankenstriche, Platzhalter oder erfundenen Store-Behauptungen', () => {
  const forbidden = [
    /[\u2014\u2013]/,
    /\bTODO\b/,
    /\b(TBD|Lorem)\b/i,
    /App Store|\u2605|4\.\d|Million/i,
  ];
  for (const lang of LANGS) {
    for (const [key, value] of Object.entries(content[lang])) {
      for (const pattern of forbidden) {
        assert.ok(!pattern.test(value), `${lang}.${key} verletzt ${pattern}`);
      }
    }
  }
});

test('Schluessel mit Platzhaltern haben sie in allen Sprachen', () => {
  const placeholders = (value) => (value.match(/\{\w+\}/g) || []).sort();
  for (const lang of LANGS) {
    for (const key of Object.keys(content.de)) {
      assert.deepEqual(
        placeholders(content[lang][key]),
        placeholders(content.de[key]),
        `${lang}.${key}: Platzhalter weichen ab`,
      );
    }
  }
});

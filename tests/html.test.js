import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANGS, content } from '../scripts/content.js';

const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');

function collectKeys() {
  const keys = new Set();
  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) keys.add(match[1]);
  for (const match of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of match[1].split(',')) {
      const key = pair.split(':')[1]?.trim();
      if (key) keys.add(key);
    }
  }
  return keys;
}

test('jeder im HTML verwendete Schluessel existiert in beiden Sprachen', () => {
  const keys = collectKeys();
  assert.ok(keys.size > 40, `zu wenige Schluessel gefunden: ${keys.size}`);
  for (const key of keys) {
    assert.ok(content.de[key] !== undefined, `de fehlt: ${key}`);
    assert.ok(content.en[key] !== undefined, `en fehlt: ${key}`);
  }
});

test('das Dokument ist auf Englisch deklariert und bindet die Module ein', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /scripts\/site\.js/);
  assert.match(html, /styles\/tokens\.css/);
});

test('der Fallback-Text im HTML entspricht dem englischen Inhalt', () => {
  for (const match of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
    const [, key, text] = match;
    const fallback = text.replace(/\s+/g, ' ').trim();
    if (fallback === '') continue;
    assert.equal(fallback, content.en[key], `${key}: HTML-Fallback weicht von content.js ab`);
  }
});

test('jede verlinkte Datei der Startseite liegt im Repo', () => {
  const refs = [...html.matchAll(/(?:src|href)="((?:images|scripts|styles|fonts)\/[^"]+)"/g)];
  assert.ok(refs.length > 10);
  for (const [, path] of refs) assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
});

test('jedes App-Bild gibt es in beiden Sprachen und Farbschemata', () => {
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

test('die Webapp ist oben, in den Fragen, beim Download und im Footer verlinkt', () => {
  const links = [...html.matchAll(/href="(https:\/\/web\.[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(links, Array(4).fill('https://web.pamegym.app/'));
});

test('alle Installieren-Links zeigen auf den Eintrag bei Google Play', () => {
  const links = [...html.matchAll(/href="(https:\/\/play\.google\.com[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 3);
  for (const link of links) {
    assert.equal(link, 'https://play.google.com/store/apps/details?id=de.stoupas.overload');
  }
});

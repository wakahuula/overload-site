import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { renderEn } from '../tools/build-en.mjs';

const SITE = 'https://wakahuula.github.io/overload-site/';
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');

const files = globSync('**/index.html', {
  cwd: fileURLToPath(root),
  exclude: (path) => /node_modules|\.superpowers/.test(path),
}).map((file) => file.replaceAll('\\', '/'));
const pages = new Map(files.map((file) => [SITE + file.replace(/index\.html$/, ''), read(file)]));

const first = (html, pattern) => html.match(pattern)?.[1];
const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );

test('en/index.html ist aktuell, sonst node tools/build-en.mjs ausfuehren', () => {
  assert.equal(read('en/index.html'), renderEn(read('index.html')));
});

test('die Adressen, die die App benutzt, liegen im Repo', () => {
  for (const path of [
    'datenschutz/index.html',
    'datenschutz/en/index.html',
    'plan/index.html',
    'plan/en/index.html',
    'plan/exercises.txt',
    'plan/v1.schema.json',
  ]) {
    assert.ok(existsSync(new URL(path, root)), path);
  }
});

test('Titel und Beschreibung gibt es auf jeder Seite, jede nur einmal', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [url, html] of pages) {
    const title = first(html, /<title>([^<]+)<\/title>/);
    const description = first(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(title && title.length <= 65, `${url}: Titel fehlt oder ist zu lang`);
    assert.ok(description && description.length <= 160, `${url}: Beschreibung fehlt oder ist zu lang`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${url}: genau eine h1`);
    titles.add(title);
    descriptions.add(description);
  }
  assert.equal(titles.size, pages.size);
  assert.equal(descriptions.size, pages.size);
});

test('canonical zeigt auf die Seite selbst, hreflang gilt in beide Richtungen', () => {
  for (const [url, html] of pages) {
    assert.equal(first(html, /rel="canonical" href="([^"]+)"/), url);
    const own = alternates(html);
    assert.equal(own[first(html, /<html lang="(\w+)"/)], url);
    for (const target of [own.de, own.en]) {
      assert.ok(pages.has(target), `${url}: ${target} fehlt`);
      assert.deepEqual(alternates(pages.get(target)), own, `${target} verweist anders als ${url}`);
    }
  }
});

test('interne Links, Bilder und Sprungmarken fuehren zu etwas', () => {
  for (const [url, html] of pages) {
    for (const [, ref] of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
      const target = new URL(ref, url);
      if (!target.href.startsWith(SITE)) continue;
      const path = target.pathname.slice(new URL(SITE).pathname.length);
      const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
      assert.ok(existsSync(new URL(file, root)), `${url}: ${ref}`);
      if (target.hash) assert.ok(read(file).includes(`id="${target.hash.slice(1)}"`), `${url}: ${ref}`);
    }
  }
});

test('sitemap.xml nennt genau die vorhandenen Seiten', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(listed.sort(), [...pages.keys()].sort());
});

test('strukturierte Daten sind gueltiges JSON', () => {
  for (const [url, html] of pages) {
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => JSON.parse(json), url);
    }
  }
});

test('llms.txt nennt jede englische Seite, und jeder Link fuehrt zu etwas', () => {
  const links = [...read('llms.txt').matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const [url, html] of pages) {
    if (html.includes('<html lang="en">')) assert.ok(links.includes(url), `fehlt: ${url}`);
  }
  for (const link of links.filter((url) => url.startsWith(SITE))) {
    const path = link.slice(SITE.length);
    const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
    assert.ok(existsSync(new URL(file, root)), link);
  }
});

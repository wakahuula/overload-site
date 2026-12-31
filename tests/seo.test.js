import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { TRANSLATIONS, englishPages, renderComparePages, renderPage, renderSitemap, withLangLinks } from '../tools/build-langs.mjs';
import { sourceLinks } from '../tools/compare/pages.mjs';

const SITE = 'https://pamegym.app/';
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');

const files = globSync('**/index.html', {
  cwd: fileURLToPath(root),
  exclude: (path) => /node_modules|\.superpowers/.test(path),
}).map((file) => file.replaceAll('\\', '/'));
const all = files.map((file) => [SITE + file.replace(/index\.html$/, ''), read(file)]);
const isRedirect = ([, html]) => html.includes('http-equiv="refresh"');
const pages = new Map(all.filter((entry) => !isRedirect(entry)));
const redirects = new Map(all.filter(isRedirect));

const first = (html, pattern) => html.match(pattern)?.[1];
const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );

test('die uebersetzten Startseiten sind aktuell, sonst node tools/build-langs.mjs ausfuehren', () => {
  for (const lang of TRANSLATIONS) {
    assert.equal(read(`${lang}/index.html`), renderPage(read('index.html'), lang), lang);
  }
});

test('Vergleiche und GZCLP-Seite sind aktuell, sonst node tools/build-langs.mjs ausfuehren', () => {
  for (const [file, html] of renderComparePages()) assert.equal(read(file), html, file);
});

test('jede Seite hat das aktuelle Sprachmenue und hreflang fuer alle Sprachen', () => {
  for (const [url, html] of pages) {
    const file = `${url.slice(SITE.length)}index.html`;
    assert.equal(html, withLangLinks(html, file), url);
    const menu = first(html, /<details class="lang-menu">([\s\S]*?)<\/details>/);
    const targets = [...menu.matchAll(/href="([^"]+)" hreflang="(\w+)"/g)].map((m) => [m[2], new URL(m[1], url).href]);
    const { 'x-default': _, ...expected } = alternates(html);
    assert.deepEqual(Object.fromEntries(targets), expected, url);
  }
});

test('die Adressen, die die App benutzt, liegen im Repo', () => {
  for (const path of [
    ...['', ...TRANSLATIONS.map((lang) => `${lang}/`)].flatMap((folder) => [
      `${folder}privacy/index.html`,
      `${folder}plan/index.html`,
    ]),
    'plan/exercises.txt',
    'plan/v1.schema.json',
  ]) {
    assert.ok(existsSync(new URL(path, root)), path);
  }
});

test('Adressen bisheriger App-Versionen leiten auf die heutige Seite weiter', () => {
  const targets = Object.fromEntries(
    [...redirects].map(([url, html]) => [
      url.slice(SITE.length),
      new URL(first(html, /http-equiv="refresh" content="0; url=([^"]+)"/), url).href,
    ]),
  );
  assert.deepEqual(targets, {
    'datenschutz/': `${SITE}de/privacy/`,
    'datenschutz/en/': `${SITE}privacy/`,
    'plan/en/': `${SITE}plan/`,
  });
  for (const [url, html] of redirects) {
    const target = targets[url.slice(SITE.length)];
    assert.ok(pages.has(target), target);
    assert.equal(first(html, /rel="canonical" href="([^"]+)"/), target);
    assert.equal(first(html, /<html lang="(\w+)"/), first(pages.get(target), /<html lang="(\w+)"/));
  }
});

test('Englisch liegt an der Wurzel, jede andere Sprache mit denselben Namen in ihrem Ordner', () => {
  for (const [url, html] of pages) {
    const path = url.slice(SITE.length);
    const lang = first(html, /<html lang="(\w+)"/);
    const folder = TRANSLATIONS.find((name) => path.startsWith(`${name}/`));
    assert.equal(folder ?? 'en', lang, url);
    assert.equal(alternates(html).en, SITE + (folder ? path.slice(folder.length + 1) : path), url);
  }
});

test('Titel und Beschreibung gibt es auf jeder Seite, jede nur einmal', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [url, html] of pages) {
    const title = first(html, /<title>([^<]+)<\/title>/)?.replaceAll('&nbsp;', ' ');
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
    for (const lang of ['en', ...TRANSLATIONS]) {
      const target = own[lang];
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

test('das Vorschaubild gibt es in der Sprache der Seite', () => {
  for (const [url, html] of pages) {
    const image = first(html, /property="og:image" content="([^"]+)"/);
    if (!image) continue;
    const lang = first(html, /<html lang="(\w+)"/);
    assert.equal(image, `${SITE}images/${lang === 'en' ? 'og' : `og-${lang}`}.jpg`, url);
    assert.ok(existsSync(new URL(image.slice(SITE.length), root)), image);
  }
});

test('sitemap.xml ist aktuell und nennt genau die vorhandenen Seiten', () => {
  assert.equal(read('sitemap.xml'), renderSitemap(englishPages()));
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

test('Links zu Google Play und zur Webapp treffen auf jeder Seite die App', () => {
  const app = {
    'play.google.com': 'https://play.google.com/store/apps/details?id=de.stoupas.overload',
    'web.pamegym.app': 'https://web.pamegym.app/',
  };
  const found = new Set();
  for (const [url, html] of pages) {
    for (const [, link] of html.matchAll(/href="(https:[^"]+)"/g)) {
      const { host } = new URL(link);
      // Die Vergleiche verweisen als Quelle auf die Eintraege der anderen Apps.
      if (!(host in app) || sourceLinks.includes(link)) continue;
      found.add(host);
      assert.equal(link, app[host], url);
    }
  }
  assert.deepEqual([...found].sort(), Object.keys(app));
});

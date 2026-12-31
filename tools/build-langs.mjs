/**
 * Schreibt die übersetzten Startseiten (`de/index.html` und so weiter) aus `index.html` und den
 * Texten in `scripts/content.js`, dazu die Vergleiche aus `tools/compare/`, setzt Sprachmenü und hreflang-Links in jede Seite und schreibt
 * `sitemap.xml`. Nach jeder Änderung an einer der beiden Quellen und nach jeder neuen Seite laufen
 * lassen, ein Test vergleicht das Ergebnis.
 *
 *   node tools/build-langs.mjs
 */

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANGS, LANG_NAMES, content } from '../scripts/content.js';
import { comparePages } from './compare/pages.mjs';

const SITE = 'https://pamegym.app/';
const LOCALES = {
  en: 'en_US',
  de: 'de_DE',
  el: 'el_GR',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
};

/** Bis zu dieser Fensterbreite klappt die Navigation ein, sonst gilt der Wert aus index.html. */
const NAV_BREAKPOINTS = { el: 1279, es: 1159, pt: 1199, fr: 1159 };

/** Sprachen mit eigenem Ordner. Englisch liegt an der Wurzel. */
export const TRANSLATIONS = LANGS.filter((lang) => lang !== 'en');

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Pfade gelten ab der Startseite, die übersetzte Seite liegt eine Ebene tiefer. */
function fromFolder(path, lang) {
  if (/^(https?:|#)/.test(path)) return path;
  if (path === './') return '../';
  if (path.startsWith(`${lang}/`)) return path.slice(lang.length + 1) || './';
  return `../${path}`;
}

/** Adresse derselben Seite in einer Sprache. `page` ist der Pfad ohne Sprache, etwa `help/plans/`. */
const urlOf = (page, lang) => SITE + (lang === 'en' ? '' : `${lang}/`) + page;

/**
 * Setzt Sprachmenü und hreflang-Links ein. `file` ist der Pfad im Repo wie `de/help/index.html`,
 * daraus folgen die Sprache und die Links zur selben Seite in den anderen Sprachen.
 */
export function withLangLinks(html, file) {
  const parts = file.split('/').slice(0, -1);
  const lang = TRANSLATIONS.includes(parts[0]) ? parts[0] : 'en';
  const page = (lang === 'en' ? parts : parts.slice(1)).map((part) => `${part}/`).join('');
  const links = Object.entries(LANG_NAMES).map(([other, name]) => {
    const href =
      other === lang ? './' : '../'.repeat(parts.length) + (other === 'en' ? '' : `${other}/`) + page || './';
    // Nur die Startseite merkt sich die Wahl, siehe initLangLinks.
    const option = page ? '' : ` data-lang-option="${other}"`;
    const current = other === lang ? ' aria-current="true"' : '';
    return `<a href="${href}" hreflang="${other}" lang="${other}"${option}${current}>${name}</a>`;
  });
  const menu =
    `<details class="lang-menu"><summary aria-label="${content[lang]['nav.langLabel']}: ${LANG_NAMES[lang]}">` +
    `${LANG_NAMES[lang]}</summary><div class="lang-menu-list">${links.join('')}</div></details>`;
  const alternates = [...LANGS.map((other) => [other, other]), ['x-default', 'en']].map(
    ([hreflang, other]) => `    <link rel="alternate" hreflang="${hreflang}" href="${urlOf(page, other)}" />\n`,
  );
  return html
    .replace(/(?:[ \t]*<link rel="alternate" hreflang=[^>]*>\r?\n)+/, alternates.join(''))
    .replace(/<details class="lang-menu">[\s\S]*?<\/details>/, menu);
}

export function renderPage(html, lang) {
  const { en } = content;
  const text = content[lang];
  const page = html
    .replaceAll('\r\n', '\n')
    .replace(/[ \t]*<!-- nur-en -->[\s\S]*?<!-- \/nur-en -->\s*?\n\n?/g, '')
    .replaceAll(en['meta.title'], text['meta.title'])
    .replaceAll(en['meta.description'], text['meta.description'])
    .replace(/(<[a-z0-9]+\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + escape(text[key]))
    .replace(/<[a-z0-9]+\b[^>]*\bdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, pairs) =>
      pairs.split(',').reduce((result, pair) => {
        const [attr, key] = pair.split(':');
        return result.replace(new RegExp(`(\\s${attr}=")[^"]*`), (_, start) => start + escape(text[key]));
      }, tag),
    )
    .replace(/ data-i18n(-attr)?="[^"]*"/g, '')
    .replace(/(images\/\w+)-en-(light|dark)/g, `$1-${lang}-$2`)
    .replaceAll('images/og.jpg', `images/og-${lang}.jpg`)
    .replace(/\b(src|href)="([^"]+)"/g, (_, attr, path) => `${attr}="${fromFolder(path, lang)}"`)
    .replace(/(nav-compact\.css" media="\(max-width: )\d+/, (match, start) =>
      NAV_BREAKPOINTS[lang] ? start + NAV_BREAKPOINTS[lang] : match,
    )
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(`rel="canonical" href="${SITE}"`, `rel="canonical" href="${SITE}${lang}/"`)
    .replace(`property="og:url" content="${SITE}"`, `property="og:url" content="${SITE}${lang}/"`)
    .replace(`"url": "${SITE}"`, `"url": "${SITE}${lang}/"`)
    .replace('property="og:locale" content="en_US"', `property="og:locale" content="${LOCALES[lang]}"`)
    .replace(`property="og:locale:alternate" content="${LOCALES[lang]}"`, 'property="og:locale:alternate" content="en_US"')
    .replace(/<!doctype html>\n/, (line) => `${line}<!-- Erzeugt von tools/build-langs.mjs, nicht von Hand ändern. -->\n`);
  return withLangLinks(page, `${lang}/index.html`);
}

/** Die Sitemap zu den englischen Seiten, je Seite mit allen Sprachen. */
export function renderSitemap(englishPages) {
  const entries = englishPages.flatMap((page) => {
    const alternates = LANGS.map(
      (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${urlOf(page, lang)}" />\n`,
    ).join('');
    return LANGS.map((lang) => `  <url>\n    <loc>${urlOf(page, lang)}</loc>\n${alternates}  </url>\n`);
  });
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    `${entries.join('')}</urlset>\n`
  );
}

const root = new URL('../', import.meta.url);

/** Alle Seiten im Repo als Pfade mit Schrägstrich, auch unter Windows. */
const pageFiles = () =>
  readdirSync(root, { recursive: true })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => /(^|\/)index\.html$/.test(file) && !/^(node_modules|\.)/.test(file));

/** Pfade der englischen Seiten in fester Reihenfolge, ohne Weiterleitungen. */
export const englishPages = () =>
  pageFiles()
    .filter((file) => !TRANSLATIONS.includes(file.split('/')[0]))
    .filter((file) => !readFileSync(new URL(file, root), 'utf8').includes('http-equiv="refresh"'))
    .map((file) => file.replace(/index\.html$/, ''))
    .sort();

/** Vergleiche und GZCLP-Seite in allen Sprachen, fertig mit Sprachmenü, als [Pfad, HTML]. */
export const renderComparePages = () =>
  comparePages({ site: SITE, locales: LOCALES }).map(([file, html]) => [file, withLangLinks(html, file)]);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [file, html] of renderComparePages()) {
    mkdirSync(new URL('./', new URL(file, root)), { recursive: true });
    writeFileSync(new URL(file, root), html);
  }
  for (const file of pageFiles()) {
    const before = readFileSync(new URL(file, root), 'utf8');
    const after = withLangLinks(before, file);
    if (after !== before) writeFileSync(new URL(file, root), after);
  }
  const source = readFileSync(new URL('index.html', root), 'utf8');
  for (const lang of TRANSLATIONS) {
    writeFileSync(new URL(`${lang}/index.html`, root), renderPage(source, lang));
    console.log(`${lang}/index.html geschrieben`);
  }
  writeFileSync(new URL('sitemap.xml', root), renderSitemap(englishPages()));
}

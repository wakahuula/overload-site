/**
 * Schreibt `de/index.html` und `el/index.html` aus `index.html` und den Texten in
 * `scripts/content.js`. Nach jeder Änderung an einer der beiden Quellen laufen
 * lassen, ein Test vergleicht das Ergebnis.
 *
 *   node tools/build-langs.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { content } from '../scripts/content.js';

const SITE = 'https://pamegym.app/';
const LOCALES = { en: 'en_US', de: 'de_DE', el: 'el_GR' };

/** Bis zu dieser Fensterbreite klappt die Navigation ein, sonst gilt der Wert aus index.html. */
const NAV_BREAKPOINTS = { el: 1330 };

/** Sprachen mit eigenem Ordner. Englisch liegt an der Wurzel. */
export const TRANSLATIONS = ['de', 'el'];

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Pfade gelten ab der Startseite, die übersetzte Seite liegt eine Ebene tiefer. */
function fromFolder(path, lang) {
  if (/^(https?:|#)/.test(path)) return path;
  if (path === './') return '../';
  if (path.startsWith(`${lang}/`)) return path.slice(lang.length + 1) || './';
  return `../${path}`;
}

export function renderPage(html, lang) {
  const { en } = content;
  const text = content[lang];
  return html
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
    .replace('data-lang-option="en" aria-current="true"', 'data-lang-option="en"')
    .replace(`data-lang-option="${lang}">`, `data-lang-option="${lang}" aria-current="true">`)
    .replace(/<!doctype html>\n/, (line) => `${line}<!-- Erzeugt von tools/build-langs.mjs, nicht von Hand ändern. -->\n`);
}

const root = new URL('../', import.meta.url);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const source = readFileSync(new URL('index.html', root), 'utf8');
  for (const lang of TRANSLATIONS) {
    writeFileSync(new URL(`${lang}/index.html`, root), renderPage(source, lang));
    console.log(`${lang}/index.html geschrieben`);
  }
}

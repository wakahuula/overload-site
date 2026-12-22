/**
 * Schreibt `en/index.html` aus `index.html` und den englischen Texten in
 * `scripts/content.js`. Nach jeder Änderung an einer der beiden Dateien laufen
 * lassen, ein Test vergleicht das Ergebnis.
 *
 *   node tools/build-en.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { content } from '../scripts/content.js';

const SITE = 'https://wakahuula.github.io/overload-site/';

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Pfade gelten ab der Startseite, die englische Seite liegt eine Ebene tiefer. */
function fromEn(path) {
  if (/^(https?:|#)/.test(path)) return path;
  if (path === './') return '../';
  if (path.startsWith('en/')) return path.slice(3) || './';
  return `../${path}`;
}

export function renderEn(html) {
  const { de, en } = content;
  return html
    .replaceAll('\r\n', '\n')
    .replace(/[ \t]*<!-- nur-de -->[\s\S]*?<!-- \/nur-de -->\s*?\n\n?/g, '')
    .replaceAll(de['meta.title'], en['meta.title'])
    .replaceAll(de['meta.description'], en['meta.description'])
    .replace(/(<[a-z0-9]+\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + escape(en[key]))
    .replace(/<[a-z0-9]+\b[^>]*\bdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, pairs) =>
      pairs.split(',').reduce((result, pair) => {
        const [attr, key] = pair.split(':');
        return result.replace(new RegExp(`(\\s${attr}=")[^"]*`), (_, start) => start + escape(en[key]));
      }, tag),
    )
    .replace(/ data-i18n(-attr)?="[^"]*"/g, '')
    .replace(/(images\/\w+)-de-(light|dark)/g, '$1-en-$2')
    .replace(/\b(src|href)="([^"]+)"/g, (_, attr, path) => `${attr}="${fromEn(path)}"`)
    .replace('<html lang="de">', '<html lang="en">')
    .replace(`rel="canonical" href="${SITE}"`, `rel="canonical" href="${SITE}en/"`)
    .replace(`property="og:url" content="${SITE}"`, `property="og:url" content="${SITE}en/"`)
    .replace(`"url": "${SITE}"`, `"url": "${SITE}en/"`)
    .replace('property="og:locale" content="de_DE"', 'property="og:locale" content="en_US"')
    .replace('property="og:locale:alternate" content="en_US"', 'property="og:locale:alternate" content="de_DE"')
    .replace('data-lang-option="de" aria-current="true"', 'data-lang-option="de"')
    .replace('data-lang-option="en">', 'data-lang-option="en" aria-current="true">')
    .replace(/<!doctype html>\n/, (line) => `${line}<!-- Erzeugt von tools/build-en.mjs, nicht von Hand ändern. -->\n`);
}

const root = new URL('../', import.meta.url);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = new URL('en/index.html', root);
  writeFileSync(target, renderEn(readFileSync(new URL('index.html', root), 'utf8')));
  console.log('en/index.html geschrieben');
}

/**
 * Schreibt `de/index.html` aus `index.html` und den deutschen Texten in
 * `scripts/content.js`. Nach jeder Änderung an einer der beiden Dateien laufen
 * lassen, ein Test vergleicht das Ergebnis.
 *
 *   node tools/build-de.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { content } from '../scripts/content.js';

const SITE = 'https://pamegym.app/';

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Pfade gelten ab der Startseite, die deutsche Seite liegt eine Ebene tiefer. */
function fromDe(path) {
  if (/^(https?:|#)/.test(path)) return path;
  if (path === './') return '../';
  if (path.startsWith('de/')) return path.slice(3) || './';
  return `../${path}`;
}

export function renderDe(html) {
  const { de, en } = content;
  return html
    .replaceAll('\r\n', '\n')
    .replace(/[ \t]*<!-- nur-en -->[\s\S]*?<!-- \/nur-en -->\s*?\n\n?/g, '')
    .replaceAll(en['meta.title'], de['meta.title'])
    .replaceAll(en['meta.description'], de['meta.description'])
    .replace(/(<[a-z0-9]+\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + escape(de[key]))
    .replace(/<[a-z0-9]+\b[^>]*\bdata-i18n-attr="([^"]+)"[^>]*>/g, (tag, pairs) =>
      pairs.split(',').reduce((result, pair) => {
        const [attr, key] = pair.split(':');
        return result.replace(new RegExp(`(\\s${attr}=")[^"]*`), (_, start) => start + escape(de[key]));
      }, tag),
    )
    .replace(/ data-i18n(-attr)?="[^"]*"/g, '')
    .replace(/(images\/\w+)-en-(light|dark)/g, '$1-de-$2')
    .replaceAll('images/og.jpg', 'images/og-de.jpg')
    .replace(/\b(src|href)="([^"]+)"/g, (_, attr, path) => `${attr}="${fromDe(path)}"`)
    .replace('<html lang="en">', '<html lang="de">')
    .replace(`rel="canonical" href="${SITE}"`, `rel="canonical" href="${SITE}de/"`)
    .replace(`property="og:url" content="${SITE}"`, `property="og:url" content="${SITE}de/"`)
    .replace(`"url": "${SITE}"`, `"url": "${SITE}de/"`)
    .replace('property="og:locale" content="en_US"', 'property="og:locale" content="de_DE"')
    .replace('property="og:locale:alternate" content="de_DE"', 'property="og:locale:alternate" content="en_US"')
    .replace('data-lang-option="en" aria-current="true"', 'data-lang-option="en"')
    .replace('data-lang-option="de">', 'data-lang-option="de" aria-current="true">')
    .replace(/<!doctype html>\n/, (line) => `${line}<!-- Erzeugt von tools/build-de.mjs, nicht von Hand ändern. -->\n`);
}

const root = new URL('../', import.meta.url);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = new URL('de/index.html', root);
  writeFileSync(target, renderDe(readFileSync(new URL('index.html', root), 'utf8')));
  console.log('de/index.html geschrieben');
}

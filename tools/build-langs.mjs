/**
 * Schreibt `de/index.html` und `el/index.html` aus `index.html` und den Texten in
 * `scripts/content.js` und setzt das Sprachmenü in jede Seite. Nach jeder Änderung an einer der beiden Quellen laufen
 * lassen, ein Test vergleicht das Ergebnis.
 *
 *   node tools/build-langs.mjs
 */

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANGS, LANG_NAMES, content } from '../scripts/content.js';

const SITE = 'https://pamegym.app/';
const LOCALES = { en: 'en_US', de: 'de_DE', el: 'el_GR' };

/** Bis zu dieser Fensterbreite klappt die Navigation ein, sonst gilt der Wert aus index.html. */
const NAV_BREAKPOINTS = { el: 1279 };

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

/**
 * Setzt das Sprachmenü ein. `file` ist der Pfad im Repo wie `de/help/index.html`,
 * daraus folgen die Sprache und die Links zur selben Seite in den anderen Sprachen.
 */
export function withLangMenu(html, file) {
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
  return html.replace(/<details class="lang-menu">[\s\S]*?<\/details>/, menu);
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
  return withLangMenu(page, `${lang}/index.html`);
}

const root = new URL('../', import.meta.url);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const file of readdirSync(root, { recursive: true })) {
    if (!/(^|\/)index\.html$/.test(file) || file.startsWith('node_modules/')) continue;
    const before = readFileSync(new URL(file, root), 'utf8');
    const after = withLangMenu(before, file);
    if (after !== before) writeFileSync(new URL(file, root), after);
  }
  const source = readFileSync(new URL('index.html', root), 'utf8');
  for (const lang of TRANSLATIONS) {
    writeFileSync(new URL(`${lang}/index.html`, root), renderPage(source, lang));
    console.log(`${lang}/index.html geschrieben`);
  }
}

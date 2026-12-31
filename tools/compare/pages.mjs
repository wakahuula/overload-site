/**
 * Baut die Vergleiche (`compare/`) und die GZCLP-Seite in allen Sprachen aus den Fakten in
 * `facts.mjs` und den Texten in `<sprache>.mjs`. Aufgerufen von `tools/build-langs.mjs`.
 */

import { apps, checked, gzclpSources } from './facts.mjs';
import de from './de.mjs';
import el from './el.mjs';
import en from './en.mjs';
import es from './es.mjs';
import fr from './fr.mjs';
import pt from './pt.mjs';

const TEXTS = { de, en, el, es, pt, fr };
const ROWS = ['price', 'limits', 'devices', 'plans', 'next', 'plates', 'account', 'export'];
const PLAY = 'https://play.google.com/store/apps/details?id=de.stoupas.overload';

/** Quellen, die auf den Seiten verlinkt sein dürfen. */
export const sourceLinks = [...Object.values(apps).flatMap((app) => app.sources), ...gzclpSources].map(([, url]) => url);

const attr = (text) => text.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');

/** Zahlen und Preise in der Schreibweise der Sprache. Fest im Code, damit jede Node-Version gleich baut. */
function format(value, lang) {
  if (typeof value === 'number') {
    if (value < 1000) return String(value);
    return `${Math.floor(value / 1000)}${{ en: ',', fr: '\u00A0' }[lang] ?? '.'}${String(value % 1000).padStart(3, '0')}`;
  }
  if (lang === 'en') return value;
  const amount = value.slice(1).replace('.', ',');
  return lang === 'pt' ? `US$\u00A0${amount}` : `${amount}\u00A0$`;
}

function fill(text, values, lang) {
  return text.replace(/\{(\w+)\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`${lang}: Platzhalter {${key}} ohne Wert in „${text}“`);
    return format(values[key], lang);
  });
}

const list = (items) => `<ul>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</ul>`;
const sourceList = (sources) => list(sources.map(([name, url]) => `<a href="${url}">${attr(name)}</a>`));

function table(columns, t, lang) {
  const head = columns.map((id) => `<th scope="col">${id === 'pame' ? 'Páme' : apps[id].name}</th>`).join('');
  const rows = ROWS.map((row) => {
    const cells = columns.map((id) => `<td>${fill(t.cells[id][row], apps[id]?.values ?? {}, lang)}</td>`);
    return `<tr><th scope="row">${t.rows[row]}</th>${cells.join('')}</tr>`;
  });
  return (
    `<div class="table-scroll${columns.length > 2 ? ' is-wide' : ''}"><table class="compare">\n` +
    `<tr><td></td>${head}</tr>\n${rows.join('\n')}\n</table></div>`
  );
}

function hub(t, lang) {
  const date = t.date(checked);
  return [
    `<h1>${t.hub.h1}</h1>`,
    table(['pame', ...Object.keys(apps)], t, lang),
    `<ul class="topics">\n${Object.entries(apps)
      .map(([id, { name }]) => `<li><a href="${id}/">${t.versus(name)}</a></li>`)
      .join('\n')}\n</ul>`,
    `<h2>${t.hub.missing}</h2>`,
    `<p>${t.hub.missingText}</p>`,
    `<h2>${t.sources}</h2>`,
    `<p>${t.hub.checked(date)} ${t.prices}</p>`,
  ].join('\n');
}

function versus(id, t, lang) {
  const { name, values, sources } = apps[id];
  const page = t.pages[id];
  const text = (value) => fill(value, values, lang);
  return [
    `<h1>${t.versus(name)}</h1>`,
    list([page.takePame, page.takeOther].map(text)),
    table(['pame', id], t, lang),
    `<h2>${t.better(name)}</h2>`,
    list(page.other.map(text)),
    `<h2>${t.better('Páme')}</h2>`,
    list(page.pame.map(text)),
    `<h2>${t.move(name)}</h2>`,
    `<p>${text(page.move)} ${t.moveMore}</p>`,
    `<h2>${t.sources}</h2>`,
    `<p>${t.checked(name, t.date(checked))}${values.month ? ` ${t.prices}` : ''}</p>`,
    sourceList(sources),
  ].join('\n');
}

const grid = ([head, ...rows]) =>
  `<div class="table-scroll"><table>\n<tr>${head.map((cell) => `<th>${cell}</th>`).join('')}</tr>\n` +
  `${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n')}\n</table></div>`;

const gzclp = (t) =>
  [
    `<h1>${t.gzclp.h1}</h1>`,
    ...t.gzclp.body.map((block) => {
      if (Array.isArray(block)) return grid(block);
      return block.startsWith('# ') ? `<h2>${block.slice(2)}</h2>` : `<p>${block}</p>`;
    }),
    `<h2>${t.sources}</h2>`,
    sourceList(gzclpSources),
  ].join('\n');

/**
 * Alle Seiten als [Pfad im Repo, HTML]. Sprachmenü und hreflang-Links sind nur Platzhalter, die
 * `withLangLinks` füllt.
 */
export function comparePages({ site, locales }) {
  return Object.entries(TEXTS).flatMap(([lang, t]) => {
    const folder = lang === 'en' ? '' : `${lang}/`;
    const pages = [
      ['compare/', t.hub, hub(t, lang), []],
      ...Object.keys(apps).map((id) => [
        `compare/${id}/`,
        { ...t.pages[id], short: apps[id].name },
        versus(id, t, lang),
        [[t.compare, 'compare/']],
      ]),
      ['gzclp/', { ...t.gzclp, short: 'GZCLP' }, gzclp(t), []],
    ];
    return pages.map(([page, { title, description, short = t.compare }, body, parents]) => {
      const home = '../'.repeat(page.split('/').length - 1);
      const assets = lang === 'en' ? home : `../${home}`;
      const url = site + folder + page;
      const crumbs = [['Páme', ''], ...parents, [short, page]].map(([name, path], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: site + folder + path,
      }));
      const breadcrumb = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs,
      });
      const up = parents.length ? `<a href="../">${t.compare}</a>` : `<a href="${home}help/">${t.help}</a>`;
      const html = `<!doctype html>
<!-- Erzeugt von tools/build-langs.mjs, nicht von Hand ändern. -->
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${attr(title)}</title>
    <meta name="description" content="${attr(description)}" />
    <meta name="color-scheme" content="dark light" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="x-default" href="" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${attr(title)}" />
    <meta property="og:description" content="${attr(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}images/${lang === 'en' ? 'og' : `og-${lang}`}.jpg" />
    <meta property="og:locale" content="${locales[lang]}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/png" href="${assets}favicon.png" />
    <link rel="stylesheet" href="${assets}styles/tokens.css" />
    <link rel="stylesheet" href="${assets}styles/doc.css" />
    <link rel="stylesheet" href="${assets}styles/lang-menu.css" />
    <script type="module" src="${assets}scripts/lang-menu.js"></script>
    <script type="application/ld+json">${breadcrumb}</script>
  </head>
  <body>
    <main class="doc">
      <nav class="doc-top">
        <a class="logo" href="${home}" aria-label="${attr(t.home)}"><span>Páme</span></a>
        <div class="doc-links">${up}<details class="lang-menu"></details></div>
      </nav>
${body.replaceAll('%home%', home)}
<p><a class="doc-btn" href="${PLAY}">${t.install}</a></p>
    </main>
  </body>
</html>
`;
      return [`${folder}${page}index.html`, html];
    });
  });
}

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

export const TEXTS = { de, en, el, es, pt, fr };
/** `og:locale` je Sprache. */
export const LOCALES = {
  en: 'en_US',
  de: 'de_DE',
  el: 'el_GR',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
};
const ROWS = ['price', 'limits', 'devices', 'plans', 'next', 'plates', 'account', 'export'];
/** Apps mit eigener Umzugsanleitung aus `tools/guides/`. */
const GUIDES = ['strong', 'hevy', 'fitnotes'];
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

export const list = (items) => `<ul>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</ul>`;
export const sourceList = (sources) => list(sources.map(([name, url]) => `<a href="${url}">${attr(name)}</a>`));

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
    `<p>${text(page.move)} ${GUIDES.includes(id) ? t.moveMore.replace('help/import-export/', `help/import-export/${id}/`) : t.moveMore}</p>`,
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
 * Eine fertige Seite als [Pfad im Repo, HTML]. `parents` sind die Ebenen zwischen Startseite und
 * Seite als [Name, Pfad]. Sprachmenü und hreflang-Links sind nur Platzhalter, die `withLangLinks` füllt.
 */
export function shell(site, lang, { path, title, description, short, body, parents = [], calculator = false }) {
  const t = TEXTS[lang];
  const folder = lang === 'en' ? '' : `${lang}/`;
  const home = '../'.repeat(path.split('/').length - 1);
  const assets = lang === 'en' ? home : `../${home}`;
  const url = site + folder + path;
  const crumbs = [['Páme', ''], ...parents, [short, path]].map(([name, page], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: site + folder + page,
  }));
  const breadcrumb = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs,
  });
  const [upName, upPath] = parents.at(-1) ?? [t.help, 'help/'];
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
    <meta property="og:locale" content="${LOCALES[lang]}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/png" href="${assets}favicon.png" />
    <link rel="stylesheet" href="${assets}styles/tokens.css" />
${calculator ? `    <link rel="stylesheet" href="${assets}styles/controls.css" />\n` : ''}    <link rel="stylesheet" href="${assets}styles/doc.css" />
    <link rel="stylesheet" href="${assets}styles/lang-menu.css" />
    <script type="module" src="${assets}scripts/lang-menu.js"></script>
${calculator ? `    <script type="module" src="${assets}scripts/one-rep-max-demo.js"></script>\n` : ''}    <script type="application/ld+json">${breadcrumb}</script>
  </head>
  <body>
    <main class="doc">
      <nav class="doc-top">
        <a class="logo" href="${home}" aria-label="${attr(t.home)}"><span>Páme</span></a>
        <div class="doc-links"><a href="${home}${upPath}">${upName}</a><details class="lang-menu"></details></div>
      </nav>
${body.replaceAll('%home%', home)}
<p><a class="doc-btn" href="${PLAY}">${t.install}</a></p>
    </main>
  </body>
</html>
`;
  return [`${folder}${path}index.html`, html];
}

/** Vergleiche und GZCLP-Seite in allen Sprachen. */
export function comparePages(site) {
  return Object.entries(TEXTS).flatMap(([lang, t]) => [
    shell(site, lang, { ...t.hub, path: 'compare/', short: t.compare, body: hub(t, lang) }),
    ...Object.keys(apps).map((id) =>
      shell(site, lang, {
        ...t.pages[id],
        path: `compare/${id}/`,
        short: apps[id].name,
        parents: [[t.compare, 'compare/']],
        body: versus(id, t, lang),
      }),
    ),
    shell(site, lang, { ...t.gzclp, path: 'gzclp/', short: 'GZCLP', body: gzclp(t) }),
  ]);
}

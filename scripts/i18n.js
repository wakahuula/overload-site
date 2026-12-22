/**
 * Texte für die Demos. Jede Sprache hat ihre eigene Seite (`/` und `/en/`), die
 * Sprache steht im `lang` des Dokuments. Die Texte im HTML sind fest, nur was
 * die Demos schreiben, kommt zur Laufzeit von hier.
 */

import { content } from './content.js';

const STORAGE_KEY = 'overload-lang';

/** Sprache der Seite. */
export function getLang() {
  return document.documentElement.lang;
}

/** Text zu einem Schlüssel, mit `{name}`-Platzhaltern. */
export function t(key, vars = {}) {
  return content[getLang()][key].replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match,
  );
}

/**
 * Merkt sich die gewählte Sprache. Die deutsche Seite leitet beim nächsten
 * Besuch danach weiter (Skript im <head>). Von allein leitet sie nicht weiter:
 * Suchmaschinen rufen sie mit englischem Browser ab und fänden sie sonst nie.
 */
export function initLangLinks() {
  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    /* Speicher gesperrt: ohne gespeicherte Wahl. */
  }

  for (const link of document.querySelectorAll('[data-lang-option]')) {
    link.addEventListener('click', () => {
      try {
        localStorage.setItem(STORAGE_KEY, link.dataset.langOption);
      } catch {
        /* Speicher gesperrt: der Link führt trotzdem zur anderen Seite. */
      }
    });
  }

  const hint = document.querySelector('[data-lang-hint]');
  if (hint) hint.hidden = stored !== null || navigator.language.toLowerCase().startsWith('de');
}

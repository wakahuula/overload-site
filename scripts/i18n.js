/**
 * Texte für die Demos. Jede Sprache hat ihre eigene Seite (`/`, `/de/` und `/el/`), die
 * Sprache steht im `lang` des Dokuments. Die Texte im HTML sind fest, nur was
 * die Demos schreiben, kommt zur Laufzeit von hier.
 */

import { content } from './content.js';

const STORAGE_KEY = 'pame-lang';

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
 * Merkt sich die gewählte Sprache. Die englische Seite leitet beim nächsten
 * Besuch danach weiter (Skript im <head>). Von allein leitet sie nicht weiter:
 * Wer Englisch will, soll trotz deutschem oder griechischem Browser dort bleiben können.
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

  const preferred = navigator.language.toLowerCase().split('-')[0];
  for (const hint of document.querySelectorAll('[data-lang-hint]')) {
    hint.hidden = stored !== null || hint.lang !== preferred;
  }
}

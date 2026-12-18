/** Einstieg der Website: Theme, Navigation, App-Bilder und die Demos. */

import { getLang, initI18n } from './i18n.js';
import { initBarbell } from './barbell.js';
import { initPlateDemo } from './plate-demo.js';
import { initProgressionDemo } from './progression-demo.js';

const THEME_KEY = 'overload-theme';
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

/** Die App-Bilder gibt es je Sprache und Farbschema. */
function updateShots() {
  for (const img of document.querySelectorAll('[data-shot]')) {
    const src = `images/${img.dataset.shot}-${getLang()}-${isDark() ? 'dark' : 'light'}.webp`;
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
  }
}

function applyTheme() {
  document.querySelector('[data-theme-toggle]').setAttribute('aria-pressed', String(isDark()));
  updateShots();
}

function initTheme() {
  document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, root.dataset.theme);
    } catch {
      /* Speicher gesperrt: das Theme gilt nur für diese Sitzung. */
    }
    applyTheme();
  });
  systemDark.addEventListener('change', applyTheme);
  document.addEventListener('overload:lang', updateShots);
  applyTheme();
}

function initNav() {
  const nav = document.querySelector('[data-nav]');
  const toggle = nav.querySelector('[data-nav-toggle]');
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    setOpen(false);
    toggle.focus();
  });
  for (const link of nav.querySelectorAll('.nav-links a')) {
    link.addEventListener('click', () => setOpen(false));
  }
}

initI18n();
initTheme();
initNav();
initBarbell();
initPlateDemo();
initProgressionDemo();

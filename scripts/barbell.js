/**
 * Die Hantel, die sich beim Scrollen belädt. Die Bilder kommen aus der 3D-Szene
 * des Scheibenrechners der App, ein Bild je Scheibenpaar.
 */

import { getLang, t } from './i18n.js';
import { formatWeight } from './plate-math.js';

const BAR_KG = 20;
const PLATES = [25, 25, 20, 15, 10, 5];

export function initBarbell() {
  const section = document.querySelector('[data-principle]');
  if (!section) return;

  const frames = section.querySelectorAll('[data-bar-frame]');
  const weightEl = section.querySelector('[data-load-weight]');
  const captionEl = section.querySelector('[data-load-caption]');
  let shown = -1;

  function paint(loaded) {
    shown = loaded;
    frames.forEach((frame, index) => frame.classList.toggle('is-on', index === loaded));
    const perSide = PLATES.slice(0, loaded).reduce((sum, kg) => sum + kg, 0);
    weightEl.textContent = formatWeight(BAR_KG + 2 * perSide, 'kg', getLang());
    captionEl.textContent =
      loaded === 0
        ? t('principle.empty')
        : t('principle.loaded', { plate: formatWeight(PLATES[loaded - 1], 'kg', getLang()) });
  }

  // Ohne Bewegung ist der Abschnitt nicht verlängert: gleich die volle Stange.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    paint(PLATES.length);
    document.addEventListener('overload:lang', () => paint(shown));
    return;
  }

  let request = 0;
  const update = () => {
    request = 0;
    const rect = section.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 0;
    // Das letzte Zehntel des Wegs bleibt die volle Stange stehen.
    const loaded = Math.min(Math.round((progress / 0.9) * PLATES.length), PLATES.length);
    if (loaded !== shown) paint(loaded);
  };
  const schedule = () => {
    if (!request) request = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.addEventListener('overload:lang', () => paint(shown));
  update();
}

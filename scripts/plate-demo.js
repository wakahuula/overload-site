/** Scheiben pro Seite, gerechnet in Kilogramm oder Pfund und gezeichnet wie in der App. */

import { calculatePlates, formatWeight, kgToLb, lbToKg, plateColorToken } from './plate-math.js';
import { getLang, t } from './i18n.js';

const LIMITS = {
  kg: { min: 20, max: 220, step: 2.5 },
  lb: { min: 45, max: 495, step: 5 },
};

/** Maße aus `plateGeometry.ts` der App: ab kg, Höhe, Breite. */
const SIZES = [
  [24, 32, 8],
  [19, 32, 7],
  [14, 28, 6],
  [9, 23, 5],
  [4.5, 17, 4],
  [2.25, 14, 3],
  [0, 11, 2.5],
];
const GRIP = 46;

/** Die Langhantel als SVG, beide Seiten gespiegelt (`Barbell` in `PlateSleeve.tsx`). */
function barbellSvg(platesKg) {
  let offset = 0;
  const plates = platesKg.map((kg) => {
    const [, height, width] = SIZES.find(([from]) => kg >= from);
    const x = offset;
    offset += width + 1.5;
    return [-GRIP / 2 - 3 - x - width, GRIP / 2 + 3 + x]
      .map(
        (left) =>
          `<rect x="${left}" y="${-height / 2}" width="${width}" height="${height}" rx="2" style="fill:var(${plateColorToken(kg)})"/>`,
      )
      .join('');
  });
  const half = GRIP / 2 + Math.max(offset + 9, 21);
  return `<svg viewBox="-74 -17 148 34" aria-hidden="true">
    <rect x="${-half}" y="-1.5" width="${2 * half}" height="3" rx="1.5" style="fill:var(--faint)"/>
    <rect x="${-GRIP / 2 - 3}" y="-6" width="3" height="12" rx="1" style="fill:var(--faint)"/>
    <rect x="${GRIP / 2}" y="-6" width="3" height="12" rx="1" style="fill:var(--faint)"/>
    ${plates.join('')}</svg>`;
}

export function initPlateDemo() {
  const root = document.querySelector('[data-plate-demo]');
  if (!root) return;

  const range = root.querySelector('[data-demo-range]');
  const valueEl = root.querySelector('[data-demo-value]');
  const barEl = root.querySelector('[data-demo-bar]');
  const platesEl = root.querySelector('[data-demo-plates]');
  const unitButtons = root.querySelectorAll('[data-unit]');

  let unit = 'kg';
  let value = 100;

  function render() {
    const { min, max, step } = LIMITS[unit];
    Object.assign(range, { min, max, step });
    range.value = String(value);
    range.style.setProperty('--fill', `${((value - min) / (max - min)) * 100}%`);

    const { perSide } = calculatePlates(value, { unit });
    const format = (n) => formatWeight(n, unit === 'lb' ? 'lbs' : 'kg', getLang());
    valueEl.textContent = format(value);
    range.setAttribute('aria-valuetext', format(value));
    barEl.innerHTML = barbellSvg(perSide.map((n) => (unit === 'lb' ? lbToKg(n) : n)));
    platesEl.textContent = perSide.length
      ? t('demo.perSide', { plates: perSide.map(format).join(' + ') })
      : t('demo.barOnly');
    for (const button of unitButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.unit === unit));
    }
  }

  function setValue(next) {
    const { min, max, step } = LIMITS[unit];
    value = Math.min(Math.max(Math.round(next / step) * step, min), max);
    render();
  }

  range.addEventListener('input', () => setValue(Number(range.value)));
  root
    .querySelector('[data-demo-minus]')
    .addEventListener('click', () => setValue(value - LIMITS[unit].step));
  root
    .querySelector('[data-demo-plus]')
    .addEventListener('click', () => setValue(value + LIMITS[unit].step));
  for (const button of unitButtons) {
    button.addEventListener('click', () => {
      if (button.dataset.unit === unit) return;
      unit = button.dataset.unit;
      setValue(unit === 'kg' ? lbToKg(value) : kgToLb(value));
    });
  }

  document.addEventListener('overload:lang', render);
  render();
}

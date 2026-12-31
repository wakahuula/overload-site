/** Der 1RM-Rechner. Ohne Skript bleiben die festen Beispielwerte der Tabelle stehen. */

import { brzycki, epley, MAX_REPS, weightForReps } from './one-rep-max.js';
import { formatWeight, kgToLb, lbToKg } from './plate-math.js';

const root = document.querySelector('[data-rm]');
const weightInput = root.querySelector('[data-rm-weight]');
const repsInput = root.querySelector('[data-rm-reps]');
const unitButtons = root.querySelectorAll('[data-unit]');
const round = (value) => Math.round(value * 10) / 10;

let unit = 'kg';

function render() {
  const weight = weightInput.valueAsNumber;
  const reps = repsInput.valueAsNumber;
  const valid = weight > 0 && weight <= 1500 && Number.isInteger(reps) && reps >= 1 && reps <= MAX_REPS;
  const show = (value) =>
    valid ? formatWeight(round(value), unit === 'lb' ? 'lbs' : 'kg', document.documentElement.lang) : '?';
  const max = epley(weight, reps);
  root.querySelector('[data-rm-epley]').textContent = show(max);
  root.querySelector('[data-rm-brzycki]').textContent = show(brzycki(weight, reps));
  for (const cell of document.querySelectorAll('[data-rm-for]')) {
    cell.textContent = show(weightForReps(max, Number(cell.dataset.rmFor)));
  }
  for (const button of unitButtons) button.setAttribute('aria-pressed', String(button.dataset.unit === unit));
}

for (const input of [weightInput, repsInput]) input.addEventListener('input', render);
for (const button of unitButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.unit === unit) return;
    unit = button.dataset.unit;
    const weight = weightInput.valueAsNumber;
    if (weight > 0) weightInput.value = String(round(unit === 'kg' ? lbToKg(weight) : kgToLb(weight)));
    render();
  });
}

root.hidden = false;
render();

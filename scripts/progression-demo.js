/**
 * Simulator: dieselben Einheiten, gerechnet nach der Regel des gewählten Plans. Gemerkt werden nur
 * die Ergebnisse, die Gewichte kommen aus `progression.js`. So zeigt ein Planwechsel sofort, was
 * die andere Regel aus denselben Fehlversuchen macht.
 */

import { PLANS, STEP_KG, sessionsOf } from './progression.js';
import { formatWeight } from './plate-math.js';
import { getLang, t } from './i18n.js';

/** Steigerung, drei Fehlversuche, neuer Anlauf: Darin unterscheiden sich alle vier Pläne. */
const EXAMPLE = [true, true, true, false, false, false, true, true];
const COLUMN_PX = 46;
const MAX_COLUMNS = 11;
/** So viel Kilogramm zeigt die Achse mindestens, sonst sähe ein kleiner Schritt groß aus. */
const MIN_SPAN_KG = 10;
const TWEEN_MS = 280;

const kg = (weight) => formatWeight(weight, 'kg', getLang());
const amount = (value) => formatWeight(value, '', getLang()).trim();
const stillness = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initProgressionDemo() {
  const root = document.querySelector('[data-prog-demo]');
  if (!root) return;

  const find = (name) => root.querySelector(`[data-prog-${name}]`);
  const track = find('track');
  const list = find('sessions');
  const line = find('line');
  const planButtons = root.querySelectorAll('[data-prog-plan]');

  let planId = 'foundation';
  let results = EXAMPLE;
  /** Gezeichnete Höhe je Einheit, von 0 (unten) bis 1. Ausgangspunkt der nächsten Bewegung. */
  let heights = [];
  let frame = 0;

  function eventText(plan, { event, weight, stage, fails }) {
    const scheme = plan.schemes[stage];
    const percent = amount(100 - plan.resetPercent);
    const key =
      event === 'hold' && plan.resetAfter - fails > 1
        ? 'holdMore'
        : event === 'reset' && plan.ladder
          ? 'resetLadder'
          : event;
    return t(`prog.event.${key}`, {
      weight: kg(weight),
      step: kg(STEP_KG),
      scheme,
      percent,
      left: plan.resetAfter - fails,
    });
  }

  function draw(first, columns) {
    const points = [];
    for (const item of list.children) {
      const index = first + points.length;
      const x = ((points.length + 0.5) / columns) * 100;
      item.style.left = `${x}%`;
      item.style.bottom = `${heights[index] * 100}%`;
      points.push(`${x},${(1 - heights[index]) * 100}`);
    }
    line.setAttribute('points', points.join(' '));
  }

  function moveTo(target, first, columns) {
    cancelAnimationFrame(frame);
    // Eine neue Einheit beginnt auf der Höhe der letzten.
    const from = target.map((height, i) => heights[i] ?? heights.at(-1) ?? height);
    if (stillness.matches || heights.length === 0) {
      heights = target;
      draw(first, columns);
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(Math.max((now - start) / TWEEN_MS, 0), 1);
      const eased = 1 - (1 - progress) ** 4;
      heights = target.map((height, i) => from[i] + (height - from[i]) * eased);
      draw(first, columns);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    step(start);
  }

  function render() {
    const plan = PLANS[planId];
    const sessions = sessionsOf(plan, results);
    const last = sessions.length - 1;
    const columns = Math.min(MAX_COLUMNS, Math.max(4, Math.floor(track.clientWidth / COLUMN_PX)));
    const first = Math.max(0, sessions.length - columns);

    const shown = sessions.slice(first).map(({ weight }) => weight);
    const low = Math.min(...shown);
    const span = Math.max(Math.max(...shown) - low, MIN_SPAN_KG);

    list.replaceChildren(
      ...sessions.slice(first).map(({ weight, stage }, position) => {
        const index = first + position;
        const before = position > 0 ? sessions[index - 1] : null;
        const result = index === last ? 'next' : results[index] ? 'made' : 'missed';
        const item = document.createElement('li');
        item.className = `is-${result}`;

        const spoken = document.createElement('span');
        spoken.className = 'sr-only';
        spoken.textContent = t(`prog.point.${result}`, {
          n: index + 1,
          weight: kg(weight),
          scheme: plan.schemes[stage],
        });
        item.append(spoken);

        // Beschriftet wird nur, was sich ändert.
        const label = (className, text) => {
          const node = document.createElement('span');
          node.className = className;
          node.setAttribute('aria-hidden', 'true');
          node.textContent = text;
          item.append(node);
        };
        if (!before || before.weight !== weight || result === 'next') {
          // Nach einer Senkung kommt die Linie von oben, dann steht die Zahl unter dem Punkt.
          if (before && before.weight > weight) item.classList.add('is-lowered');
          label('track-weight', amount(weight));
        }
        if (plan.ladder && (!before || before.stage !== stage)) label('track-scheme', plan.schemes[stage]);
        return item;
      }),
    );

    const next = sessions[last];
    find('weight').textContent = kg(next.weight);
    find('scheme').textContent = plan.schemes[next.stage];
    find('rule').textContent = t(`prog.rule.${planId}`);
    find('event').textContent = eventText(plan, next);
    for (const button of planButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.progPlan === planId));
    }
    moveTo(sessions.map(({ weight }) => (weight - low) / span), first, columns);
  }

  for (const button of planButtons) {
    button.addEventListener('click', () => {
      planId = button.dataset.progPlan;
      render();
    });
  }
  const setResults = (next) => () => {
    results = next();
    render();
  };
  find('success').addEventListener('click', setResults(() => [...results, true]));
  find('fail').addEventListener('click', setResults(() => [...results, false]));
  find('reset').addEventListener('click', setResults(() => []));

  let width = track.clientWidth;
  new ResizeObserver(() => {
    if (track.clientWidth === width) return;
    width = track.clientWidth;
    render();
  }).observe(track);
  render();
}

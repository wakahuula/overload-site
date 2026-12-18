/** Simulator: zeigt Einheit für Einheit, was `progression.js` vorgibt. */

import { SCHEMES, STEP_KG, nextSession } from './progression.js';
import { formatWeight } from './plate-math.js';
import { getLang, t } from './i18n.js';

const START = { session: 1, weight: 80, stage: 0, event: 'start' };

export function initProgressionDemo() {
  const root = document.querySelector('[data-prog-demo]');
  if (!root) return;

  const sessionEl = root.querySelector('[data-prog-session]');
  const weightEl = root.querySelector('[data-prog-weight]');
  const eventEl = root.querySelector('[data-prog-event]');
  const ladder = root.querySelectorAll('[data-prog-ladder] li');

  let state = START;

  function render() {
    const weight = formatWeight(state.weight, 'kg', getLang());
    sessionEl.textContent = t('prog.session', { n: state.session });
    weightEl.textContent = weight;
    ladder.forEach((node, index) => {
      if (index === state.stage) node.setAttribute('aria-current', 'step');
      else node.removeAttribute('aria-current');
    });
    eventEl.textContent = t(`prog.event.${state.event}`, {
      weight,
      step: formatWeight(STEP_KG, 'kg', getLang()),
      scheme: SCHEMES[state.stage],
    });
  }

  function advance(success) {
    state = { session: state.session + 1, ...nextSession(state, success) };
    render();
  }

  root.querySelector('[data-prog="success"]').addEventListener('click', () => advance(true));
  root.querySelector('[data-prog="fail"]').addEventListener('click', () => advance(false));
  root.querySelector('[data-prog="reset"]').addEventListener('click', () => {
    state = START;
    render();
  });

  document.addEventListener('overload:lang', render);
  render();
}

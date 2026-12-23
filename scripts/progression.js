/**
 * Was nach einer Einheit Bankdrücken als Nächstes kommt, je Plan. Regeln und Zahlen stammen aus der
 * App (`programs.ts` und `freeWeightAdjustment` in `utils/progression.ts`).
 *
 * `ladder`: Ein Fehlversuch führt bei gleichem Gewicht zur nächsten Stufe, nach der letzten geht es
 * leichter zurück auf die erste. `resetAfter`: So viele Fehlversuche in Folge senken das Gewicht,
 * davor bleibt es.
 */

/** Schritt der App für Bankdrücken, zugleich das kleinste Gewicht, das sich laden lässt. */
export const STEP_KG = 2.5;
export const START_KG = 80;
/** Die leere Stange. Die App kennt diese Grenze nicht, hier hält sie die Demo im Rahmen. */
const BAR_KG = 20;

export const PLANS = Object.freeze({
  foundation: { schemes: ['4×5+'], resetAfter: 2, resetPercent: 92.5 },
  gzclp: { schemes: ['5×3+', '6×2+', '10×1+'], ladder: true, resetPercent: 90 },
  icf: { schemes: ['5×5'], resetAfter: 2, resetPercent: 90 },
  ppl: { schemes: ['5×5+'], resetAfter: 3, resetPercent: 90 },
});

/**
 * @param {typeof PLANS[keyof typeof PLANS]} plan
 * @param {{ weight: number, stage: number, fails: number }} state
 * @param {boolean} success Ziel erreicht?
 * @returns {{ weight: number, stage: number, fails: number, event: 'increase' | 'step' | 'hold' | 'reset' }}
 */
export function nextSession(plan, { weight, stage, fails }, success) {
  if (success) return { weight: weight + STEP_KG, stage, fails: 0, event: 'increase' };

  const lowered = (weight * plan.resetPercent) / 100 / STEP_KG;
  // Die Leiter rundet auf das nächste ladbare Gewicht, die anderen Pläne runden ab.
  const reset = (round) => ({
    weight: Math.max(BAR_KG, round(lowered) * STEP_KG),
    stage: 0,
    fails: 0,
    event: 'reset',
  });

  if (plan.ladder) {
    if (stage < plan.schemes.length - 1) return { weight, stage: stage + 1, fails: 0, event: 'step' };
    return reset(Math.round);
  }
  if (fails + 1 < plan.resetAfter) return { weight, stage, fails: fails + 1, event: 'hold' };
  return reset((value) => Math.floor(value + 1e-9));
}

/** Alle Einheiten zu einer Folge von Ergebnissen. Die letzte steht noch aus. */
export function sessionsOf(plan, results) {
  const sessions = [{ weight: START_KG, stage: 0, fails: 0, event: 'start' }];
  for (const success of results) sessions.push(nextSession(plan, sessions.at(-1), success));
  return sessions;
}

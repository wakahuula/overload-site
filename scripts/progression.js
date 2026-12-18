/**
 * Progressions-Engine für den Simulator: die T1-Regel von GZCLP wie in der App
 * (`programs.ts` GZCLP_T1_LADDER, `utils/progression.ts`). Geschafft heißt mehr
 * Gewicht. Ein Fehlversuch führt bei gleichem Gewicht zur nächsten Stufe, nach
 * der letzten geht es mit 90 % zurück auf die erste.
 */

export const SCHEMES = Object.freeze(['5×3+', '6×2+', '10×1+']);

/** Schritt der App für Bankdrücken und Überkopfdrücken. */
export const STEP_KG = 2.5;
const RESET_FACTOR = 0.9;

/**
 * @param {{ weight: number, stage: number }} state
 * @param {boolean} success Ziel erreicht?
 * @returns {{ weight: number, stage: number, event: 'increase' | 'step' | 'reset' }}
 */
export function nextSession({ weight, stage }, success) {
  if (success) return { weight: weight + STEP_KG, stage, event: 'increase' };
  if (stage < SCHEMES.length - 1) return { weight, stage: stage + 1, event: 'step' };
  return {
    weight: Math.round((weight * RESET_FACTOR) / STEP_KG) * STEP_KG,
    stage: 0,
    event: 'reset',
  };
}

/** Schätzformeln für das 1RM. Epley rechnet wie `calculateEstimated1RM` in der App. */

/** Mehr Wiederholungen schätzt auch die App nicht, die Formeln werden dort zu ungenau. */
export const MAX_REPS = 12;

export const epley = (weight, reps) => (reps === 1 ? weight : weight * (1 + reps / 30));

export const brzycki = (weight, reps) => (weight * 36) / (37 - reps);

/** Gewicht für so viele Wiederholungen, Epley umgestellt. */
export const weightForReps = (max, reps) => (reps === 1 ? max : max / (1 + reps / 30));

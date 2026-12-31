/**
 * Baut die Anleitungen zum Umzug (`help/import-export/<app>/`), den 1RM-Rechner und die Seiten zu
 * nSuns und PPL in allen Sprachen. Zahlen und Quellen stehen hier, Texte in `<sprache>.mjs`.
 * Aufgerufen von `tools/build-langs.mjs`.
 */

import { epley, MAX_REPS, weightForReps } from '../../scripts/one-rep-max.js';
import { formatWeight } from '../../scripts/plate-math.js';
import { apps } from '../compare/facts.mjs';
import { list, shell, sourceList, TEXTS as COMMON } from '../compare/pages.mjs';
import de from './de.mjs';
import el from './el.mjs';
import en from './en.mjs';
import es from './es.mjs';
import fr from './fr.mjs';
import pt from './pt.mjs';

const TEXTS = { de, en, el, es, pt, fr };

const SOURCES = {
  strong: [['Strong Help Center: Export', 'https://help.strongapp.io/article/235-export-workout-data']],
  hevy: [apps.hevy.sources.find(([name]) => name.endsWith('Export'))],
  fitnotes: [['FitNotes: Settings', 'http://www.fitnotesapp.com/settings/']],
  rm: [
    ['Reynolds et al. 2006, J Strength Cond Res', 'https://pubmed.ncbi.nlm.nih.gov/16937972/'],
    ['Mayhew et al. 2008, J Strength Cond Res', 'https://pubmed.ncbi.nlm.nih.gov/18714230/'],
    ['Wikipedia: One-repetition maximum', 'https://en.wikipedia.org/wiki/One-repetition_maximum'],
  ],
  nsuns: [
    ['nSuns: 4 Day LP (Google Sheets)', 'https://docs.google.com/spreadsheets/d/1O0scKzbV22jNs3yYcNYymon4fsY7b7PQbWPjstorM4o/'],
    ['The Fitness Wiki: nSuns LP', 'https://thefitness.wiki/routines/nsuns-lp/'],
  ],
  ppl: [
    [
      'The Fitness Wiki: A Linear Progression Based PPL Program for Beginners',
      'https://thefitness.wiki/reddit-archive/a-linear-progression-based-ppl-program-for-beginners/',
    ],
    ['Lift Vault: Coolcicada PPL', 'https://liftvault.com/programs/bodybuilding/coolcicada-ppl-spreadsheet/'],
  ],
};

/** Sätze aus dem Tabellenblatt „4 Day LP“: Prozent vom Training Max × Wiederholungen. */
const NSUNS_T1 = {
  bench: '65×8 75×6 85×4 85×4 85×4 80×5 75×6 70×7 65×8+',
  squat: '75×5 85×3 95×1+ 90×3 85×3 80×3 75×5 70×5 65×5+',
  benchHeavy: '75×5 85×3 95×1+ 90×3 85×5 80×3 75×5 70×3 65×5+',
  deadlift: '75×5 85×3 95×1+ 90×3 85×3 80×3 75×3 70×3 65×3+',
};
const NSUNS_T2 = {
  overheadPress: '50×6 60×5 70×3 70×5 70×7 70×4 70×6 70×8',
  sumo: '50×5 60×5 70×3 70×5 70×7 70×4 70×6 70×8',
  closeGrip: '40×6 50×5 60×3 60×5 60×7 60×4 60×6 60×8',
  frontSquat: '35×5 45×5 55×3 55×5 55×7 55×4 55×6 55×8',
};

/** Übung, Metallicadpa, Coolcicada. Leer heißt: kommt dort nicht vor. */
const MAIN = '4×5, 1×5+ / 3×8-12';
const PPL = {
  pull: [
    ['deadlift', '1×5+', '1×5'],
    ['row', '4×5, 1×5+', '3×5'],
    ['pulldown', '3×8-12', '3×8-10'],
    ['cableRow', '3×8-12', '3×8-10'],
    ['facePull', '5×15-20', '3×10-12'],
    ['hammerCurl', '4×8-12', ''],
    ['barbellCurl', '', '4×10-12'],
    ['curl', '4×8-12', '3×10-12'],
  ],
  push: [
    ['bench', MAIN, '3×5'],
    ['overheadPress', MAIN, '3×5'],
    ['inclineBench', '', '3×5'],
    ['inclineDumbbell', '3×8-12', ''],
    ['pushdown', '3×8-12', '3×10-12'],
    ['overheadExtension', '3×8-12', '3×10-12'],
    ['lateralRaise', '6×15-20', '3×10-12'],
    ['shrug', '', '3×10-12'],
  ],
  legs: [
    ['squat', '2×5, 1×5+', '4×5-6'],
    ['romanian', '3×8-12', ''],
    ['legPress', '3×8-12', '3×8-10'],
    ['legExtension', '', '3×10-12'],
    ['legCurl', '3×8-12', '3×10-12'],
    ['calfRaise', '5×8-12', '5×10-12'],
  ],
};

const table = ([head, ...rows]) =>
  `<div class="table-scroll"><table>\n<tr>${head.map((cell) => `<th>${cell}</th>`).join('')}</tr>\n` +
  `${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n')}\n</table></div>`;

/** Bausteine, die in den Texten als `{ part: 'name' }` stehen. */
function parts(t, lang) {
  const percent = (value) => `${value}${['de', 'es', 'fr'].includes(lang) ? '&nbsp;' : ''}%`;
  const nsuns = (days) =>
    table([
      [t.set, ...Object.keys(days).map((id, day) => `${t.day} ${day + 1}<br />${t.exercises[id] ?? t.exercises.bench}`)],
      ...Object.values(days)[0]
        .split(' ')
        .map((_, i) => [
          i + 1,
          ...Object.values(days).map((sets) => {
            const [weight, reps] = sets.split(' ')[i].split('×');
            return `${percent(weight)}&nbsp;×&nbsp;${reps}`;
          }),
        ]),
    ]);
  const ppl = (day) =>
    table([
      [t.exercise, 'Metallicadpa', 'Coolcicada'],
      ...PPL[day].map(([id, ...sets]) => [t.exercises[id], ...sets.map((cell) => cell || t.none)]),
    ]);
  const example = epley(100, 5);
  const weight = (value) => formatWeight(Math.round(value * 10) / 10, 'kg', lang);
  const field = (name, label, value, max, step) =>
    `<label class="field"><span>${label}</span><input type="number" inputmode="decimal" min="1" max="${max}" step="${step}" value="${value}" data-rm-${name} /></label>`;
  return {
    nsunsFirst: nsuns(NSUNS_T1),
    nsunsSecond: nsuns(NSUNS_T2),
    pull: ppl('pull'),
    push: ppl('push'),
    legs: ppl('legs'),
    calculator: `<div class="calculator" data-rm hidden>
<div class="fields">
${field('weight', t.rm.weight, 100, 1500, 'any')}
${field('reps', `${t.rm.reps} (1-${MAX_REPS})`, 5, MAX_REPS, 1)}
<div class="group" role="group" aria-label="${t.rm.unit}">
<button type="button" data-unit="kg" aria-pressed="true">kg</button>
<button type="button" data-unit="lb" aria-pressed="false">lbs</button>
</div>
</div>
<div role="status">
<p>${t.rm.result}</p>
<span class="big-num" data-rm-epley>${weight(example)}</span>
<p>${t.rm.other} <span data-rm-brzycki>${weight(112.5)}</span></p>
</div>
</div>`,
    percentages:
      `<div class="table-scroll"><table>\n<tr><th>${t.rm.reps}</th><th>${t.rm.share}</th><th>${t.rm.weight}</th></tr>\n` +
      `${Array.from({ length: MAX_REPS }, (_, i) => i + 1)
        .map(
          (reps) =>
            `<tr><td>${reps}</td><td>${percent(Math.round(weightForReps(100, reps)))}</td>` +
            `<td data-rm-for="${reps}">${weight(weightForReps(example, reps))}</td></tr>`,
        )
        .join('\n')}\n</table></div>`,
  };
}

function article({ h1, body }, sources, t, lang) {
  const known = parts(t, lang);
  const blocks = body.map((block) => {
    if (block.part) return known[block.part];
    if (block.steps) return list(block.steps).replace('<ul>', '<ol>').replace('</ul>', '</ol>');
    if (block.items) return list(block.items);
    if (Array.isArray(block)) return table(block);
    return block.startsWith('# ') ? `<h2>${block.slice(2)}</h2>` : `<p>${block}</p>`;
  });
  return [
    `<h1>${h1}</h1>`,
    ...blocks,
    `<h2>${COMMON[lang].sources}</h2>`,
    sourceList(sources),
  ].join('\n');
}

/** Alle Seiten als [Pfad im Repo, HTML], Sprachmenü und hreflang wie bei `comparePages`. */
export function guidePages(site) {
  return Object.entries(TEXTS).flatMap(([lang, t]) => {
    const common = COMMON[lang];
    const help = [common.help, 'help/'];
    const page = (path, short, text, sources, parents, options) =>
      shell(site, lang, { ...text, path, short, parents, body: article(text, sources, t, lang), ...options });
    return [
      ...['strong', 'hevy', 'fitnotes'].map((id) =>
        page(
          `help/import-export/${id}/`,
          apps[id].name,
          { ...t.imports[id], body: t.importBody(t.imports[id]) },
          SOURCES[id],
          [help, [t.importTitle, 'help/import-export/']],
        ),
      ),
      page('1rm-calculator/', t.rm.short, t.rm, SOURCES.rm, [], { calculator: true }),
      page('nsuns/', 'nSuns LP', t.nsuns, SOURCES.nsuns, []),
      page('ppl/', 'PPL', t.ppl, SOURCES.ppl, []),
    ];
  });
}

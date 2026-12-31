/**
 * Fakten zu den anderen Apps, einmal für alle Sprachen. Jede Angabe steht in einer der Quellen, die
 * auch auf der Seite verlinkt sind. Nach einer Prüfung die Werte und `checked` anpassen, dann
 * `node tools/build-langs.mjs` ausführen.
 */

/** Tag der letzten Prüfung, Jahr-Monat-Tag. */
export const checked = '2026-12-31';

/** `values` füllt die Platzhalter in den Texten, Zahlen mit `$` sind Preise aus dem US-App-Store. */
export const apps = {
  strong: {
    name: 'Strong',
    values: { month: '$4.99', year: '$29.99', routines: 3 },
    sources: [
      ['App Store (US)', 'https://apps.apple.com/us/app/strong-workout-tracker-gym-log/id464254577'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=io.strongapp.strong'],
      ['Strong Help Center: Strong PRO', 'https://help.strongapp.io/article/132-strong-pro'],
      ['Strong Help Center: Templates', 'https://help.strongapp.io/article/105-about-templates'],
      ['Strong Help Center: Account', 'https://help.strongapp.io/article/143-strong-account'],
      ['Strong Help Center: Export', 'https://help.strongapp.io/article/235-export-workout-data'],
    ],
  },
  hevy: {
    name: 'Hevy',
    values: { month: '$2.99', year: '$23.99', lifetime: '$74.99', routines: 4, exercises: 7, months: 3 },
    sources: [
      ['App Store (US)', 'https://apps.apple.com/us/app/hevy-workout-tracker-gym-log/id1458862350'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.hevy'],
      [
        'Hevy Help Centre: Hevy Pro',
        'https://help.hevyapp.com/hc/en-us/articles/35119778922263-Hevy-Pro-Subscription-How-to-get-Pro-and-What-Does-It-Include',
      ],
      [
        'Hevy Help Centre: Hevy Trainer',
        'https://help.hevyapp.com/hc/en-us/articles/45793537203991-How-does-progressive-overload-work-in-Hevy-Trainer',
      ],
      [
        'Hevy Help Centre: Export',
        'https://help.hevyapp.com/hc/en-us/articles/43708290987415-Exporting-Your-Data-from-Hevy',
      ],
      ['Hevy: Hevy vs Strong', 'https://www.hevyapp.com/compare/strong/'],
    ],
  },
  fitnotes: {
    name: 'FitNotes',
    values: {},
    sources: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.github.jamesgay.fitnotes'],
      ['FitNotes: FAQ', 'http://www.fitnotesapp.com/faq/'],
      ['FitNotes: Routines', 'http://www.fitnotesapp.com/routines/'],
      ['FitNotes: Workout Tools', 'http://www.fitnotesapp.com/workout_tools/'],
      ['FitNotes: Settings', 'http://www.fitnotesapp.com/settings/'],
    ],
  },
  boostcamp: {
    name: 'Boostcamp',
    values: { month: '$14.99', year: '$59.99', programs: 14000, coach: 99, plates: 10 },
    sources: [
      ['App Store (US)', 'https://apps.apple.com/us/app/boostcamp-workout-tracker/id1529354455'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.bpmhealth.boostcamp'],
      ['Boostcamp: Free vs Pro', 'https://www.boostcamp.app/is-boostcamp-free'],
      ['Boostcamp: Auto Progression', 'https://www.boostcamp.app/features/auto-progression'],
      ['Boostcamp: Workout tracker', 'https://www.boostcamp.app/workout-tracker'],
      ['Boostcamp: Apple Watch', 'https://www.boostcamp.app/watch-app'],
    ],
  },
};

export const gzclpSources = [
  ['Cody LeFever: GZCL Applications & Adaptations', 'https://swoleateveryheight.blogspot.com/2016/02/gzcl-applications-adaptations.html'],
  ['The Fitness Wiki: GZCLP', 'https://thefitness.wiki/routines/gzclp/'],
  ['Liftosaur: GZCLP apps', 'https://www.liftosaur.com/compare/gzclp-apps'],
];

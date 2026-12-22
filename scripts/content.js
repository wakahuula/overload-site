/**
 * Zweisprachiger Inhalt der Website. `de` ist die Referenz, `en` muss dieselbe
 * Schlüsselmenge tragen (tests/content.test.js erzwingt das). Aussagen nur, wenn
 * die veröffentlichte App sie erfüllt: Quelle sind der Eintrag bei Google Play
 * und das README der App.
 */

export const LANGS = ['de', 'en'];

export const content = {
  de: {
    'meta.title': 'Overload: Krafttraining-App und Trainingstagebuch für Android',
    'meta.description':
      'Kostenlose Krafttraining-App mit automatischer Steigerung, Pausentimer, Scheibenrechner und Trainingsplänen. Für Android, offline, ohne Konto und Werbung.',
    skip: 'Zum Inhalt springen',

    'nav.training': 'Training',
    'nav.plans': 'Pläne',
    'nav.analysis': 'Statistik',
    'nav.data': 'Deine Daten',
    'nav.faq': 'Fragen',
    'nav.help': 'Hilfe',
    'nav.helpHref': 'hilfe/',
    'nav.install': 'Installieren',
    'nav.menuLabel': 'Menü',
    'nav.themeLabel': 'Dunkles Design',
    'nav.langLabel': 'Sprache',

    'hero.title1': 'Mehr Gewicht.',
    'hero.title2': 'Jede Woche.',
    'hero.lead':
      'Overload ist eine Krafttraining-App mit Trainingstagebuch. Du bestätigst deine Sätze, die App rechnet aus, was nächstes Mal auf die Stange kommt.',
    'hero.cta': 'Bei Google Play installieren',
    'hero.note': 'Kostenlos für Android, ohne Konto und ohne Werbung.',
    'hero.shotAlt':
      'Startseite der App: nächstes Training Unterkörper Volumen, Woche 5 von 12, mit sechs Übungen',

    'principle.title': 'Jedes Mal ein bisschen mehr',
    'principle.lead':
      'Das heißt Progressive Overload. Die App macht daraus eine Regel und gibt dir für jede Einheit das Gewicht vor.',
    'principle.empty': 'Leere Stange',
    'principle.loaded': '{plate} mehr pro Seite',

    'training.title': 'Dein nächster Satz steht schon da',
    'training.lead':
      'Gewicht und Wiederholungen sind ausgefüllt. Ein Tipp bestätigt den Satz, dann läuft die Pause.',
    'training.item1': 'Die letzte Einheit steht direkt bei der Übung.',
    'training.item2': 'Der Pausentimer meldet sich auch, wenn die App im Hintergrund ist.',
    'training.item3': 'Im Supersatz wechselt die App von selbst zwischen den Übungen.',
    'training.item4': 'Einen Rekord erkennt sie, sobald du den Satz bestätigst.',
    'training.link': 'So läuft ein Training ab',
    'training.linkHref': 'hilfe/training/',
    'training.shotAlt':
      'Laufendes Training: Bankdrücken mit vier Sätzen, zwei davon erledigt, darunter der Pausentimer',

    'demo.title': 'Welche Scheiben müssen drauf?',
    'demo.lead':
      'Beim Training zeigt dir die App die Scheiben pro Seite, in den Farben des IPF-Codes. Probier es aus.',
    'demo.unitLabel': 'Einheit',
    'demo.minus': 'Gewicht verringern',
    'demo.plus': 'Gewicht erhöhen',
    'demo.weightLabel': 'Gewicht auf der Stange',
    'demo.perSide': 'Pro Seite: {plates}',
    'demo.barOnly': 'Nur die Stange',
    'demo.link': 'Eigene Scheiben einstellen',
    'demo.linkHref': 'hilfe/scheibenrechner/',

    'prog.title': 'Und wenn es mal nicht klappt?',
    'prog.lead':
      'Dann greift die Regel deines Plans. Hier siehst du die Hauptübung von GZCLP am Beispiel Bankdrücken.',
    'prog.exercise': 'Bankdrücken',
    'prog.session': 'Einheit {n}',
    'prog.ladder': 'Stufen: Sätze mal Wiederholungen',
    'prog.success': 'Geschafft',
    'prog.fail': 'Nicht geschafft',
    'prog.reset': 'Von vorn',
    'prog.link': 'Alle Steigerungsregeln erklärt',
    'prog.linkHref': 'hilfe/progression/',
    'prog.event.start': 'Du startest mit {weight} und {scheme}.',
    'prog.event.increase': 'Geschafft, {step} mehr. Nächstes Mal {weight}.',
    'prog.event.step': 'Das Gewicht bleibt bei {weight}. Weiter mit {scheme}.',
    'prog.event.reset': 'Rund zehn Prozent runter auf {weight} und zurück zu {scheme}.',

    'plans.title': 'Nimm einen fertigen Plan oder bau deinen eigenen',
    'plans.lead':
      'Neun Pläne sind von Overload, drei davon kommen ohne Langhantel aus. Im Builder legst du Übungen, Supersätze und Deload-Wochen selbst fest.',
    'plans.name1': 'Overload Fundament',
    'plans.name2': 'Overload Aufbau',
    'plans.name3': 'Overload Gezeiten',
    'plans.name4': 'Overload Gipfel',
    'plans.name5': 'Overload Schichtwerk',
    'plans.name6': 'Overload Sechsertakt',
    'plans.name7': 'Overload Heimspiel',
    'plans.name8': 'Overload Hantelpaar',
    'plans.name9': 'Overload Zwischenstopp',
    'plans.home7': 'Ohne Geräte, 3 Tage pro Woche',
    'plans.home8': 'Kurzhanteln und Bank, 3 Tage',
    'plans.home9': 'Kleines Hotelgym, 2 Tage',
    'plans.days3': '3 Tage pro Woche',
    'plans.days4': '4 Tage pro Woche',
    'plans.days5': '5 Tage pro Woche',
    'plans.days6': '6 Tage pro Woche',
    'plans.more': 'Auch dabei: GZCLP, nSuns, Ice Cream Fitness, zwei PPL-Pläne und der Dumbbell Stopgap.',
    'plans.link': 'Alle Pläne im Vergleich',
    'plans.linkHref': 'hilfe/plaene/',
    'plans.aiTitle': 'Plan von deiner KI',
    'plans.aiText':
      'Overload schreibt dir einen Prompt für einen KI-Assistenten. Die Antwort fügst du in der App wieder ein.',
    'plans.aiLink': 'Plan-Format ansehen',
    'plans.shotAlt': 'Planliste der App mit dem aktiven Plan Overload Aufbau',

    'analysis.title': 'Sieh, was sich tut',
    'analysis.lead':
      'Für jede Übung siehst du dein geschätztes Maximum über die Zeit. Dazu kommen deine Rekorde, ein Kalender und der Wochenreport.',
    'analysis.muscles':
      'Die App zählt deine Sätze pro Muskel und vergleicht, wie viel du drückst und ziehst.',
    'analysis.link': 'So liest du die Statistik',
    'analysis.linkHref': 'hilfe/statistik/',
    'analysis.statsAlt': 'Statistik zur Kniebeuge: geschätztes Maximum als Verlauf über drei Monate',
    'analysis.musclesAlt': 'Sätze pro Muskelgruppe in dieser Woche und das Verhältnis Drücken zu Ziehen',
    'analysis.note': 'Alle App-Bilder zeigen Beispieldaten.',
    'extras.title': 'Weitere Funktionen',
    'extras.freeTitle': 'Freies Training ohne Plan',
    'extras.warmupTitle': 'Aufwärmsätze aus dem Arbeitsgewicht',
    'extras.cardioTitle': 'Ausdauer mit Zeit, Strecke und Tempo',
    'extras.figureTitle': 'Bewegte 3D-Figur für 272 Übungen',
    'extras.widgetTitle': 'Fünf Widgets für den Startbildschirm',
    'extras.medalTitle': 'Medaillen in vier Stufen',

    'data.title': 'Dein Training bleibt bei dir',
    'data.lead':
      'Overload speichert alles auf deinem Gerät und läuft ohne Internet. Es gibt kein Konto, keine Werbung und kein Tracking.',
    'data.importTitle': 'Umziehen',
    'data.importText':
      'Deinen Verlauf aus Strong, Hevy, JEFIT, FitNotes oder Boostcamp importierst du als Datei.',
    'data.exportTitle': 'Mitnehmen',
    'data.exportText': 'Du exportierst deine Trainings als CSV oder alles zusammen als JSON-Backup.',
    'data.backupTitle': 'Sichern',
    'data.backupText':
      'Ist die Android-Sicherung eingeschaltet, liegt eine Kopie in deinem Google-Konto. Wir sehen sie nicht.',
    'data.moveLink': 'Trainings aus einer anderen App übernehmen',
    'data.moveHref': 'hilfe/import-export/',
    'data.privacyLink': 'Datenschutzerklärung lesen',

    'faq.title': 'Häufige Fragen',
    'faq.q1': 'Ist Overload kostenlos?',
    'faq.a1':
      'Ja. Training, Pläne und Export sind kostenlos. Geld kosten könnten später höchstens Zusatzfunktionen wie Sync oder eine erweiterte Analyse.',
    'faq.q2': 'Gibt es Overload für das iPhone?',
    'faq.a2': 'Zurzeit nicht. Overload gibt es für Android.',
    'faq.q3': 'Brauche ich im Studio Internet?',
    'faq.a3': 'Nein. Training, Statistik und Export laufen offline.',
    'faq.q4': 'Kann ich in Pfund trainieren?',
    'faq.a4':
      'Ja. Du stellst auf Pfund um, dann rechnet die App auch mit Pfundscheiben. Distanzen zeigt sie in Metern oder Fuß.',
    'faq.q5': 'Welche Sprachen gibt es?',
    'faq.a5': 'Deutsch und Englisch.',
    'faq.q6': 'Kann ich meine Trainings aus Hevy oder Strong mitnehmen?',
    'faq.a6': 'Ja. Du exportierst sie dort als Datei und öffnest die Datei in Overload. Das geht auch mit JEFIT, FitNotes und Boostcamp.',
    'faq.q7': 'Was heißt Progressive Overload?',
    'faq.a7': 'Du steigerst die Belastung nach und nach, mit mehr Gewicht, mehr Wiederholungen oder mehr Sätzen. Overload rechnet diese Schritte nach der Regel deines Plans aus.',

    'download.title': 'Bereit für die nächste Einheit?',
    'download.lead': 'Installiere Overload, wähl einen Plan und leg los.',

    'footer.privacy': 'Datenschutzerklärung',
    'footer.privacyHref': 'datenschutz/',
    'footer.plan': 'Plan-Format',
    'footer.planHref': 'plan/',
    'footer.help': 'Hilfe',
    'footer.repo': 'Quellcode der Website',
    'footer.note': 'Diese Seite setzt keine Cookies und lädt kein Tracking.',
    'footer.trademark': 'Google Play ist eine Marke von Google LLC.',
  },

  en: {
    'meta.title': 'Overload: workout tracker and gym log for Android',
    'meta.description':
      'Free workout tracker with automatic progression, rest timer, plate calculator and training plans. For Android, offline, no account and no ads.',
    skip: 'Skip to content',

    'nav.training': 'Training',
    'nav.plans': 'Plans',
    'nav.analysis': 'Statistics',
    'nav.data': 'Your data',
    'nav.faq': 'Questions',
    'nav.help': 'Help',
    'nav.helpHref': 'en/help/',
    'nav.install': 'Install',
    'nav.menuLabel': 'Menu',
    'nav.themeLabel': 'Dark theme',
    'nav.langLabel': 'Language',

    'hero.title1': 'More weight.',
    'hero.title2': 'Every week.',
    'hero.lead':
      'Overload is a workout tracker for strength training. You confirm your sets, and the app works out what goes on the bar next time.',
    'hero.cta': 'Get it on Google Play',
    'hero.note': 'Free for Android, with no account and no ads.',
    'hero.shotAlt':
      'Home screen of the app: the next lower body workout, week 5 of 12, with six exercises',

    'principle.title': 'A little more each time',
    'principle.lead':
      'That is progressive overload. The app turns it into a rule and gives you the weight for every session.',
    'principle.empty': 'Empty bar',
    'principle.loaded': '{plate} more per side',

    'training.title': 'Your next set is already filled in',
    'training.lead': 'Weight and reps are in place. One tap confirms the set, then your rest starts.',
    'training.item1': 'Your last session is shown right at the exercise.',
    'training.item2': 'The rest timer notifies you even when the app is in the background.',
    'training.item3': 'In a superset, the app switches between the exercises for you.',
    'training.item4': 'It spots a record as soon as you confirm the set.',
    'training.link': 'How a workout works',
    'training.linkHref': 'en/help/workouts/',
    'training.shotAlt':
      'Workout in progress: bench press with four sets, two of them done, and the rest timer below',

    'demo.title': 'Which plates do you need?',
    'demo.lead':
      'During training the app shows the plates per side, in the colours of the IPF code. Try it.',
    'demo.unitLabel': 'Unit',
    'demo.minus': 'Decrease weight',
    'demo.plus': 'Increase weight',
    'demo.weightLabel': 'Weight on the bar',
    'demo.perSide': 'Per side: {plates}',
    'demo.barOnly': 'Just the bar',
    'demo.link': 'Set up your own plates',
    'demo.linkHref': 'en/help/plate-calculator/',

    'prog.title': 'And when you miss a lift?',
    'prog.lead':
      'Then the rule of your plan applies. This is the main lift of GZCLP, with the bench press as the example.',
    'prog.exercise': 'Bench press',
    'prog.session': 'Session {n}',
    'prog.ladder': 'Stages: sets times reps',
    'prog.success': 'Made it',
    'prog.fail': 'Missed it',
    'prog.reset': 'Start over',
    'prog.link': 'All progression rules explained',
    'prog.linkHref': 'en/help/progression/',
    'prog.event.start': 'You start with {weight} and {scheme}.',
    'prog.event.increase': 'Done, {step} more. Next time {weight}.',
    'prog.event.step': 'The weight stays at {weight}. Continue with {scheme}.',
    'prog.event.reset': 'About ten percent off, down to {weight} and back to {scheme}.',

    'plans.title': 'Pick a ready-made plan or build your own',
    'plans.lead':
      'Nine plans are by Overload, and three of them need no barbell. In the builder you set exercises, supersets and deload weeks yourself.',
    'plans.name1': 'Overload Foundation',
    'plans.name2': 'Overload Build',
    'plans.name3': 'Overload Tides',
    'plans.name4': 'Overload Summit',
    'plans.name5': 'Overload Layers',
    'plans.name6': 'Overload Six-Beat',
    'plans.name7': 'Overload Home Game',
    'plans.name8': 'Overload Dumbbell Pair',
    'plans.name9': 'Overload Stopover',
    'plans.home7': 'No equipment, 3 days a week',
    'plans.home8': 'Dumbbells and bench, 3 days',
    'plans.home9': 'Small hotel gym, 2 days',
    'plans.days3': '3 days a week',
    'plans.days4': '4 days a week',
    'plans.days5': '5 days a week',
    'plans.days6': '6 days a week',
    'plans.more': 'Also included: GZCLP, nSuns, Ice Cream Fitness, two PPL plans and the Dumbbell Stopgap.',
    'plans.link': 'Compare all plans',
    'plans.linkHref': 'en/help/plans/',
    'plans.aiTitle': 'A plan from your AI',
    'plans.aiText':
      'Overload writes a prompt for an AI assistant. You paste the answer back into the app.',
    'plans.aiLink': 'See the plan format',
    'plans.shotAlt': 'Plan list of the app with Overload Build as the active plan',

    'analysis.title': 'See what changes',
    'analysis.lead':
      'For every exercise you see your estimated max over time. You also get your records, a calendar and a weekly report.',
    'analysis.muscles':
      'The app counts your sets per muscle and compares how much you push and pull.',
    'analysis.link': 'How to read your statistics',
    'analysis.linkHref': 'en/help/statistics/',
    'analysis.statsAlt': 'Statistics for the squat: estimated max as a three-month chart',
    'analysis.musclesAlt': 'Sets per muscle group this week and the ratio of push to pull',
    'analysis.note': 'All app images show sample data.',
    'extras.title': 'More features',
    'extras.freeTitle': 'Free workouts without a plan',
    'extras.warmupTitle': 'Warm-up sets from your working weight',
    'extras.cardioTitle': 'Cardio with time, distance and pace',
    'extras.figureTitle': 'Animated 3D figure for 272 exercises',
    'extras.widgetTitle': 'Five home screen widgets',
    'extras.medalTitle': 'Medals in four tiers',

    'data.title': 'Your training stays with you',
    'data.lead':
      'Overload stores everything on your device and runs without internet. There is no account, no advertising and no tracking.',
    'data.importTitle': 'Move in',
    'data.importText':
      'You import your history from Strong, Hevy, JEFIT, FitNotes or Boostcamp as a file.',
    'data.exportTitle': 'Take it with you',
    'data.exportText': 'You export your workouts as CSV or everything together as a JSON backup.',
    'data.backupTitle': 'Back it up',
    'data.backupText':
      'If Android backup is on, a copy is kept in your Google account. We cannot see it.',
    'data.moveLink': 'Bring your workouts from another app',
    'data.moveHref': 'en/help/import-export/',
    'data.privacyLink': 'Read the privacy policy',

    'faq.title': 'Common questions',
    'faq.q1': 'Is Overload free?',
    'faq.a1':
      'Yes. Training, plans and export are free. Only extras such as sync or advanced analysis might cost money later.',
    'faq.q2': 'Is there an iPhone version?',
    'faq.a2': 'Not at the moment. Overload is available for Android.',
    'faq.q3': 'Do I need internet at the gym?',
    'faq.a3': 'No. Training, statistics and export run offline.',
    'faq.q4': 'Can I train in pounds?',
    'faq.a4':
      'Yes. Switch to pounds and the app also works with pound plates. It shows distances in metres or feet.',
    'faq.q5': 'Which languages are there?',
    'faq.a5': 'German and English.',
    'faq.q6': 'Can I bring my workouts from Hevy or Strong?',
    'faq.a6': 'Yes. You export them there as a file and open the file in Overload. This also works with JEFIT, FitNotes and Boostcamp.',
    'faq.q7': 'What does progressive overload mean?',
    'faq.a7': 'You raise the load bit by bit, with more weight, more reps or more sets. Overload works out these steps with the rule of your plan.',

    'download.title': 'Ready for your next session?',
    'download.lead': 'Install Overload, pick a plan and start.',

    'footer.privacy': 'Privacy policy',
    'footer.privacyHref': 'datenschutz/en/',
    'footer.plan': 'Plan format',
    'footer.planHref': 'plan/en/',
    'footer.help': 'Help',
    'footer.repo': 'Website source code',
    'footer.note': 'This page sets no cookies and loads no tracking.',
    'footer.trademark': 'Google Play is a trademark of Google LLC.',
  },
};

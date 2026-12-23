/**
 * Zweisprachiger Inhalt der Website. `de` ist die Referenz, `en` muss dieselbe
 * Schlüsselmenge tragen (tests/content.test.js erzwingt das). Aussagen nur, wenn
 * die veröffentlichte App sie erfüllt: Quelle sind der Eintrag bei Google Play
 * und das README der App.
 */

export const LANGS = ['de', 'en'];

export const content = {
  de: {
    'meta.title': 'KALYDON: Krafttraining-App und Trainingstagebuch für Android',
    'meta.description':
      'Kostenlose Krafttraining-App mit automatischer Steigerung, Pausentimer, Scheibenrechner und Trainingsplänen. Für Android, offline, ohne Konto und Werbung.',
    skip: 'Zum Inhalt springen',

    'nav.training': 'Training',
    'nav.plans': 'Pläne',
    'nav.analysis': 'Statistik',
    'nav.data': 'Deine Daten',
    'nav.faq': 'Fragen',
    'nav.help': 'Hilfe',
    'nav.helpHref': 'de/help/',
    'nav.install': 'Installieren',
    'nav.menuLabel': 'Menü',
    'nav.themeLabel': 'Dunkles Design',
    'nav.langLabel': 'Sprache',

    'hero.title1': 'Stärker,',
    'hero.title2': 'Stück für Stück.',
    'hero.lead':
      'KALYDON ist eine Krafttraining-App mit Trainingstagebuch. Du bestätigst deine Sätze, die App rechnet aus, was nächstes Mal auf die Stange kommt.',
    'hero.cta': 'Bei Google Play installieren',
    'hero.web': 'Im Browser öffnen',
    'hero.note': 'Kostenlos für Android und im Browser, ohne Konto und ohne Werbung.',
    'hero.shotAlt':
      'Startseite der App: nächstes Training Unterkörper Volumen, Woche 5 von 12, mit sechs Übungen',

    'training.title': 'Dein nächster Satz steht schon da',
    'training.lead':
      'Gewicht und Wiederholungen sind ausgefüllt. Ein Tipp bestätigt den Satz, dann läuft die Pause.',
    'training.item1': 'Die letzte Einheit steht direkt bei der Übung.',
    'training.item2': 'Der Pausentimer meldet sich auch, wenn die App im Hintergrund ist.',
    'training.item3': 'Im Supersatz wechselt die App von selbst zwischen den Übungen.',
    'training.item4': 'Einen Rekord erkennt sie, sobald du den Satz bestätigst.',
    'training.plates': 'Neben dem Gewicht stehen die Scheiben pro Seite.',
    'training.platesHref': 'de/help/plate-calculator/',
    'training.link': 'So läuft ein Training ab',
    'training.linkHref': 'de/help/workouts/',
    'training.shotAlt':
      'Laufendes Training: Bankdrücken mit vier Sätzen, zwei davon erledigt, darunter der Pausentimer',

    'demo.perSide': 'Pro Seite: {plates}',
    'demo.barOnly': 'Nur die Stange',

    'prog.title1': 'Jedes Mal ein bisschen mehr.',
    'prog.title2': 'Und wenn es mal nicht klappt?',
    'prog.lead':
      'Nach jedem geschafften Bankdrücken legen diese vier Pläne 2,5 kg drauf. Schaffst du es nicht, reagiert jeder anders.',
    'prog.planLabel': 'Plan',
    'prog.sessions': 'Einheiten',
    'prog.rule.foundation':
      '4×5+ heißt vier Sätze mit fünf Wiederholungen, im letzten so viele wie möglich. Zwei Fehlversuche in Folge nehmen 7,5 % vom Gewicht.',
    'prog.rule.gzclp':
      'Nach einem Fehlversuch bleibt das Gewicht, und du machst mehr Sätze mit weniger Wiederholungen: erst 5×3+, dann 6×2+, dann 10×1+. Klappt auch 10×1+ nicht, geht es mit 10 % weniger zurück zu 5×3+.',
    'prog.rule.icf':
      '5×5 heißt fünf Sätze mit fünf Wiederholungen. Zwei Fehlversuche in Folge nehmen 10 % vom Gewicht.',
    'prog.rule.ppl':
      '5×5+ heißt fünf Sätze mit fünf Wiederholungen, im letzten so viele wie möglich. Erst drei Fehlversuche in Folge nehmen 10 % vom Gewicht.',
    'prog.point.made': 'Einheit {n}: {weight}, {scheme}, geschafft',
    'prog.point.missed': 'Einheit {n}: {weight}, {scheme}, nicht geschafft',
    'prog.point.next': 'Einheit {n}: {weight}, {scheme}, als Nächstes',
    'prog.success': 'Geschafft',
    'prog.fail': 'Nicht geschafft',
    'prog.reset': 'Von vorn',
    'prog.link': 'Alle Steigerungsregeln erklärt',
    'prog.linkHref': 'de/help/progression/',
    'prog.event.start': 'Du startest mit {weight} und {scheme}.',
    'prog.event.increase': 'Geschafft, {step} mehr. Nächstes Mal {weight}.',
    'prog.event.step': 'Das Gewicht bleibt bei {weight}. Weiter mit {scheme}.',
    'prog.event.hold':
      'Das Gewicht bleibt. Schaffst du es wieder nicht, geht es um {percent} % runter.',
    'prog.event.holdMore':
      'Das Gewicht bleibt. Nach {left} weiteren Fehlversuchen in Folge geht es um {percent} % runter.',
    'prog.event.reset': 'Wieder nicht geschafft: {percent} % weniger, abgerundet auf {weight}.',
    'prog.event.resetLadder':
      'Wieder nicht geschafft: {percent} % weniger, gerundet {weight}, und zurück zu {scheme}.',
    'prog.fact1':
      'Nach dem Training siehst du, in welchem Satz wie viele Wiederholungen gefehlt haben.',
    'prog.fact2': 'Lässt du eine Übung aus, zählt das nicht als Fehlversuch.',
    'prog.fact3':
      'GZCLP zählt die Wiederholungen aller Sätze zusammen. Ein starker letzter Satz gleicht einen schwachen aus.',
    'prog.fact4':
      'Hat dein Plan keine Regel für Fehlversuche, entscheidest du selbst, ob du das Gewicht hältst oder senkst.',

    'plans.title': 'Nimm einen fertigen Plan oder bau deinen eigenen',
    'plans.lead':
      'Neun Pläne sind von KALYDON, drei davon kommen ohne Langhantel aus. Im Builder legst du Übungen, Supersätze und Deload-Wochen selbst fest.',
    'plans.name1': 'Kalydon Fundament',
    'plans.name2': 'Kalydon Aufbau',
    'plans.name4': 'Kalydon Gipfel',
    'plans.name7': 'Kalydon Heimspiel',
    'plans.home7': 'Ohne Geräte, 3 Tage pro Woche',
    'plans.level1': 'Einsteiger, 3 Tage pro Woche',
    'plans.level2': 'Einsteiger bis Mittel, 4 Tage pro Woche',
    'plans.level4': 'Fortgeschritten, 4 Tage pro Woche',
    'plans.more': 'Auch dabei: GZCLP, nSuns, Ice Cream Fitness, zwei PPL-Pläne und der Dumbbell Stopgap.',
    'plans.link': 'Alle Pläne im Vergleich',
    'plans.linkHref': 'de/help/plans/',
    'plans.aiTitle': 'Plan von deiner KI',
    'plans.aiText':
      'KALYDON schreibt dir einen Prompt für einen KI-Assistenten. Die Antwort fügst du in der App wieder ein.',
    'plans.aiLink': 'Plan-Format ansehen',
    'plans.shotAlt': 'Planliste der App mit dem aktiven Plan Kalydon Aufbau',

    'analysis.title': 'Sieh, was sich tut',
    'analysis.lead':
      'Für jede Übung siehst du dein geschätztes Maximum über die Zeit. Dazu kommen deine Rekorde, ein Kalender und der Wochenreport.',
    'analysis.muscles':
      'Die App zählt deine Sätze pro Muskel und vergleicht, wie viel du drückst und ziehst.',
    'analysis.link': 'So liest du die Statistik',
    'analysis.linkHref': 'de/help/statistics/',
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
      'KALYDON speichert alles auf deinem Gerät und läuft ohne Internet. Es gibt kein Konto, keine Werbung und kein Tracking.',
    'data.importTitle': 'Umziehen',
    'data.importText':
      'Deinen Verlauf aus Strong, Hevy, JEFIT, FitNotes oder Boostcamp importierst du als Datei.',
    'data.exportTitle': 'Mitnehmen',
    'data.exportText': 'Du exportierst deine Trainings als CSV oder alles zusammen als JSON-Backup.',
    'data.backupTitle': 'Sichern',
    'data.backupText':
      'Ist die Android-Sicherung eingeschaltet, liegt eine Kopie in deinem Google-Konto. Wir sehen sie nicht.',
    'data.moveLink': 'Trainings aus einer anderen App übernehmen',
    'data.moveHref': 'de/help/import-export/',
    'data.privacyLink': 'Datenschutzerklärung lesen',

    'faq.title': 'Häufige Fragen',
    'faq.q1': 'Ist KALYDON kostenlos?',
    'faq.a1':
      'Ja. Training, Pläne und Export sind kostenlos. Geld kosten könnten später höchstens Zusatzfunktionen wie Sync oder eine erweiterte Analyse.',
    'faq.q2': 'Gibt es KALYDON für das iPhone?',
    'faq.a2':
      'Zurzeit nicht. Du kannst KALYDON aber im Browser öffnen. Trainings, die du dort einträgst, sind nur in diesem Browser gespeichert.',
    'faq.q3': 'Brauche ich im Studio Internet?',
    'faq.a3':
      'Nein. In der Android-App laufen Training, Statistik und Export offline. Die Webapp braucht zum Öffnen Internet.',
    'faq.q4': 'Kann ich in Pfund trainieren?',
    'faq.a4':
      'Ja. Du stellst auf Pfund um, dann rechnet die App auch mit Pfundscheiben. Distanzen zeigt sie in Metern oder Fuß.',
    'faq.q5': 'Welche Sprachen gibt es?',
    'faq.a5': 'Deutsch und Englisch.',
    'faq.q6': 'Kann ich meine Trainings aus Hevy oder Strong mitnehmen?',
    'faq.a6': 'Ja. Du exportierst sie dort als Datei und öffnest die Datei in KALYDON. Das geht auch mit JEFIT, FitNotes und Boostcamp.',
    'faq.q7': 'Was heißt Progressive Overload?',
    'faq.a7': 'Du steigerst die Belastung nach und nach, mit mehr Gewicht, mehr Wiederholungen oder mehr Sätzen. KALYDON rechnet diese Schritte nach der Regel deines Plans aus.',

    'download.title': 'Bereit für die nächste Einheit?',
    'download.lead': 'Installiere KALYDON, wähl einen Plan und leg los.',

    'footer.privacy': 'Datenschutzerklärung',
    'footer.privacyHref': 'de/privacy/',
    'footer.plan': 'Plan-Format',
    'footer.planHref': 'de/plan/',
    'footer.help': 'Hilfe',
    'footer.web': 'Webapp',
    'footer.note': 'Diese Seite setzt keine Cookies und lädt kein Tracking.',
    'footer.trademark': 'Google Play ist eine Marke von Google LLC.',
  },

  en: {
    'meta.title': 'KALYDON: workout tracker and gym log for Android',
    'meta.description':
      'Free workout tracker with automatic progression, rest timer, plate calculator and training plans. For Android, offline, no account and no ads.',
    skip: 'Skip to content',

    'nav.training': 'Training',
    'nav.plans': 'Plans',
    'nav.analysis': 'Statistics',
    'nav.data': 'Your data',
    'nav.faq': 'Questions',
    'nav.help': 'Help',
    'nav.helpHref': 'help/',
    'nav.install': 'Install',
    'nav.menuLabel': 'Menu',
    'nav.themeLabel': 'Dark theme',
    'nav.langLabel': 'Language',

    'hero.title1': 'Stronger,',
    'hero.title2': 'step by step.',
    'hero.lead':
      'KALYDON is a workout tracker for strength training. You confirm your sets, and the app works out what goes on the bar next time.',
    'hero.cta': 'Get it on Google Play',
    'hero.web': 'Open in browser',
    'hero.note': 'Free for Android and in the browser, with no account and no ads.',
    'hero.shotAlt':
      'Home screen of the app: the next lower body workout, week 5 of 12, with six exercises',

    'training.title': 'Your next set is already filled in',
    'training.lead': 'Weight and reps are in place. One tap confirms the set, then your rest starts.',
    'training.item1': 'Your last session is shown right at the exercise.',
    'training.item2': 'The rest timer notifies you even when the app is in the background.',
    'training.item3': 'In a superset, the app switches between the exercises for you.',
    'training.item4': 'It spots a record as soon as you confirm the set.',
    'training.plates': 'The plates for each side are next to the weight.',
    'training.platesHref': 'help/plate-calculator/',
    'training.link': 'How a workout works',
    'training.linkHref': 'help/workouts/',
    'training.shotAlt':
      'Workout in progress: bench press with four sets, two of them done, and the rest timer below',

    'demo.perSide': 'Per side: {plates}',
    'demo.barOnly': 'Just the bar',

    'prog.title1': 'A little more each time.',
    'prog.title2': 'And when you miss a lift?',
    'prog.lead':
      'After every successful bench press session, these four plans add 2.5 kg. When you miss, each one reacts differently.',
    'prog.planLabel': 'Plan',
    'prog.sessions': 'Sessions',
    'prog.rule.foundation':
      '4×5+ means four sets of five reps, with as many as you can in the last one. Two misses in a row take 7.5% off the weight.',
    'prog.rule.gzclp':
      'After a miss you keep the weight and do more sets of fewer reps: first 5×3+, then 6×2+, then 10×1+. If you miss 10×1+ too, you go back to 5×3+ with 10% less.',
    'prog.rule.icf':
      '5×5 means five sets of five reps. Two misses in a row take 10% off the weight.',
    'prog.rule.ppl':
      '5×5+ means five sets of five reps, with as many as you can in the last one. It takes three misses in a row to lose 10% of the weight.',
    'prog.point.made': 'Session {n}: {weight}, {scheme}, made',
    'prog.point.missed': 'Session {n}: {weight}, {scheme}, missed',
    'prog.point.next': 'Session {n}: {weight}, {scheme}, up next',
    'prog.success': 'Made it',
    'prog.fail': 'Missed it',
    'prog.reset': 'Start over',
    'prog.link': 'All progression rules explained',
    'prog.linkHref': 'help/progression/',
    'prog.event.start': 'You start with {weight} and {scheme}.',
    'prog.event.increase': 'Made it, {step} more. Next time {weight}.',
    'prog.event.step': 'The weight stays at {weight}. Continue with {scheme}.',
    'prog.event.hold': 'The weight stays. Miss it again and it drops by {percent}%.',
    'prog.event.holdMore':
      'The weight stays. After {left} more misses in a row it drops by {percent}%.',
    'prog.event.reset': 'Missed again: {percent}% less, rounded down to {weight}.',
    'prog.event.resetLadder':
      'Missed again: {percent}% less, rounded to {weight}, and back to {scheme}.',
    'prog.fact1': 'After the workout you see which set fell short and by how many reps.',
    'prog.fact2': 'Skipping an exercise does not count as a miss.',
    'prog.fact3': 'GZCLP adds up the reps of all sets. A strong last set makes up for a weak one.',
    'prog.fact4':
      'If your plan has no rule for misses, you decide whether to keep the weight or go lighter.',

    'plans.title': 'Pick a ready-made plan or build your own',
    'plans.lead':
      'Nine plans are by KALYDON, and three of them need no barbell. In the builder you set exercises, supersets and deload weeks yourself.',
    'plans.name1': 'Kalydon Foundation',
    'plans.name2': 'Kalydon Build',
    'plans.name4': 'Kalydon Summit',
    'plans.name7': 'Kalydon Home Game',
    'plans.home7': 'No equipment, 3 days a week',
    'plans.level1': 'Beginner, 3 days a week',
    'plans.level2': 'Beginner to intermediate, 4 days a week',
    'plans.level4': 'Advanced, 4 days a week',
    'plans.more': 'Also included: GZCLP, nSuns, Ice Cream Fitness, two PPL plans and the Dumbbell Stopgap.',
    'plans.link': 'Compare all plans',
    'plans.linkHref': 'help/plans/',
    'plans.aiTitle': 'A plan from your AI',
    'plans.aiText':
      'KALYDON writes a prompt for an AI assistant. You paste the answer back into the app.',
    'plans.aiLink': 'See the plan format',
    'plans.shotAlt': 'Plan list of the app with Kalydon Build as the active plan',

    'analysis.title': 'See what changes',
    'analysis.lead':
      'For every exercise you see your estimated max over time. You also get your records, a calendar and a weekly report.',
    'analysis.muscles':
      'The app counts your sets per muscle and compares how much you push and pull.',
    'analysis.link': 'How to read your statistics',
    'analysis.linkHref': 'help/statistics/',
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
      'KALYDON stores everything on your device and runs without internet. There is no account, no advertising and no tracking.',
    'data.importTitle': 'Move in',
    'data.importText':
      'You import your history from Strong, Hevy, JEFIT, FitNotes or Boostcamp as a file.',
    'data.exportTitle': 'Take it with you',
    'data.exportText': 'You export your workouts as CSV or everything together as a JSON backup.',
    'data.backupTitle': 'Back it up',
    'data.backupText':
      'If Android backup is on, a copy is kept in your Google account. We cannot see it.',
    'data.moveLink': 'Bring your workouts from another app',
    'data.moveHref': 'help/import-export/',
    'data.privacyLink': 'Read the privacy policy',

    'faq.title': 'Common questions',
    'faq.q1': 'Is KALYDON free?',
    'faq.a1':
      'Yes. Training, plans and export are free. Only extras such as sync or advanced analysis might cost money later.',
    'faq.q2': 'Is there an iPhone version?',
    'faq.a2':
      'Not at the moment, but you can open KALYDON in your browser. Workouts you log there are saved only in that browser.',
    'faq.q3': 'Do I need internet at the gym?',
    'faq.a3':
      'No. In the Android app, training, statistics and export run offline. The web app needs internet to open.',
    'faq.q4': 'Can I train in pounds?',
    'faq.a4':
      'Yes. Switch to pounds and the app also works with pound plates. It shows distances in metres or feet.',
    'faq.q5': 'Which languages are there?',
    'faq.a5': 'German and English.',
    'faq.q6': 'Can I bring my workouts from Hevy or Strong?',
    'faq.a6': 'Yes. You export them there as a file and open the file in KALYDON. This also works with JEFIT, FitNotes and Boostcamp.',
    'faq.q7': 'What does progressive overload mean?',
    'faq.a7': 'You raise the load bit by bit, with more weight, more reps or more sets. KALYDON works out these steps with the rule of your plan.',

    'download.title': 'Ready for your next session?',
    'download.lead': 'Install KALYDON, pick a plan and start.',

    'footer.privacy': 'Privacy policy',
    'footer.privacyHref': 'privacy/',
    'footer.plan': 'Plan format',
    'footer.planHref': 'plan/',
    'footer.help': 'Help',
    'footer.web': 'Web app',
    'footer.note': 'This page sets no cookies and loads no tracking.',
    'footer.trademark': 'Google Play is a trademark of Google LLC.',
  },
};

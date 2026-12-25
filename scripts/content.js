/**
 * Inhalt der Website in drei Sprachen. `de` ist die Referenz, `en` und `el` müssen dieselbe
 * Schlüsselmenge tragen (tests/content.test.js erzwingt das). Aussagen nur, wenn
 * die veröffentlichte App sie erfüllt: Quelle sind der Eintrag bei Google Play
 * und das README der App. Griechische Begriffe und Plannamen stammen aus `el.ts` und
 * `templateText.ts` der App.
 */

/** Name jeder Sprache in der Sprache selbst, in der Reihenfolge des Sprachmenüs. */
export const LANG_NAMES = { de: 'Deutsch', en: 'English', el: 'Ελληνικά' };

export const LANGS = Object.keys(LANG_NAMES);

export const content = {
  de: {
    'meta.title': 'Páme: Krafttraining-App und Trainingstagebuch für Android',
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
      'Páme ist eine Krafttraining-App mit Trainingstagebuch. Du bestätigst deine Sätze, die App rechnet aus, was nächstes Mal auf die Stange kommt.',
    'hero.cta': 'Bei Google Play installieren',
    'hero.web': 'Im Browser öffnen',
    'hero.note': 'Kostenlos für Android und im Browser, ohne Konto und ohne Werbung.',
    'og.subtitle': 'Trainings-Tracker für Android',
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
      'Neun Pläne sind von Páme, drei davon kommen ohne Langhantel aus. Im Builder legst du Übungen, Supersätze und Deload-Wochen selbst fest.',
    'plans.name1': 'Páme Fundament',
    'plans.name2': 'Páme Aufbau',
    'plans.name4': 'Páme Gipfel',
    'plans.name7': 'Páme Heimspiel',
    'plans.home7': 'Ohne Geräte, 3 Tage pro Woche',
    'plans.level1': 'Einsteiger, 3 Tage pro Woche',
    'plans.level2': 'Einsteiger bis Mittel, 4 Tage pro Woche',
    'plans.level4': 'Fortgeschritten, 4 Tage pro Woche',
    'plans.more': 'Auch dabei: GZCLP, nSuns, Ice Cream Fitness, zwei PPL-Pläne und der Dumbbell Stopgap.',
    'plans.link': 'Alle Pläne im Vergleich',
    'plans.linkHref': 'de/help/plans/',
    'plans.aiTitle': 'Plan von deiner KI',
    'plans.aiText':
      'Páme schreibt dir einen Prompt für einen KI-Assistenten. Die Antwort fügst du in der App wieder ein.',
    'plans.aiLink': 'Plan-Format ansehen',
    'plans.shotAlt': 'Planliste der App mit dem aktiven Plan Páme Aufbau',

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
      'Páme speichert alles auf deinem Gerät und läuft ohne Internet. Es gibt kein Konto, keine Werbung und kein Tracking.',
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
    'faq.q1': 'Ist Páme kostenlos?',
    'faq.a1':
      'Ja. Training, Pläne und Export sind kostenlos. Geld kosten könnten später höchstens Zusatzfunktionen wie Sync oder eine erweiterte Analyse.',
    'faq.q2': 'Gibt es Páme für das iPhone?',
    'faq.a2':
      'Zurzeit nicht. Du kannst Páme aber im Browser öffnen. Trainings, die du dort einträgst, sind nur in diesem Browser gespeichert.',
    'faq.q3': 'Brauche ich im Studio Internet?',
    'faq.a3':
      'Nein. In der Android-App laufen Training, Statistik und Export offline. Die Webapp braucht zum Öffnen Internet.',
    'faq.q4': 'Kann ich in Pfund trainieren?',
    'faq.a4':
      'Ja. Du stellst auf Pfund um, dann rechnet die App auch mit Pfundscheiben. Distanzen zeigt sie in Metern oder Fuß.',
    'faq.q5': 'Welche Sprachen gibt es?',
    'faq.a5': 'Deutsch, Englisch und Griechisch.',
    'faq.q6': 'Kann ich meine Trainings aus Hevy oder Strong mitnehmen?',
    'faq.a6': 'Ja. Du exportierst sie dort als Datei und öffnest die Datei in Páme. Das geht auch mit JEFIT, FitNotes und Boostcamp.',
    'faq.q7': 'Was heißt Progressive Overload?',
    'faq.a7': 'Du steigerst die Belastung nach und nach, mit mehr Gewicht, mehr Wiederholungen oder mehr Sätzen. Páme rechnet diese Schritte nach der Regel deines Plans aus.',

    'download.title': 'Bereit für die nächste Einheit?',
    'download.lead': 'Installiere Páme, wähl einen Plan und leg los.',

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
    'meta.title': 'Páme: workout tracker and gym log for Android',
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
      'Páme is a workout tracker for strength training. You confirm your sets, and the app works out what goes on the bar next time.',
    'hero.cta': 'Get it on Google Play',
    'hero.web': 'Open in browser',
    'hero.note': 'Free for Android and in the browser, with no account and no ads.',
    'og.subtitle': 'Workout tracker for Android',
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
      'Nine plans are by Páme, and three of them need no barbell. In the builder you set exercises, supersets and deload weeks yourself.',
    'plans.name1': 'Páme Foundation',
    'plans.name2': 'Páme Build',
    'plans.name4': 'Páme Summit',
    'plans.name7': 'Páme Home Game',
    'plans.home7': 'No equipment, 3 days a week',
    'plans.level1': 'Beginner, 3 days a week',
    'plans.level2': 'Beginner to intermediate, 4 days a week',
    'plans.level4': 'Advanced, 4 days a week',
    'plans.more': 'Also included: GZCLP, nSuns, Ice Cream Fitness, two PPL plans and the Dumbbell Stopgap.',
    'plans.link': 'Compare all plans',
    'plans.linkHref': 'help/plans/',
    'plans.aiTitle': 'A plan from your AI',
    'plans.aiText':
      'Páme writes a prompt for an AI assistant. You paste the answer back into the app.',
    'plans.aiLink': 'See the plan format',
    'plans.shotAlt': 'Plan list of the app with Páme Build as the active plan',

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
      'Páme stores everything on your device and runs without internet. There is no account, no advertising and no tracking.',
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
    'faq.q1': 'Is Páme free?',
    'faq.a1':
      'Yes. Training, plans and export are free. Only extras such as sync or advanced analysis might cost money later.',
    'faq.q2': 'Is there an iPhone version?',
    'faq.a2':
      'Not at the moment, but you can open Páme in your browser. Workouts you log there are saved only in that browser.',
    'faq.q3': 'Do I need internet at the gym?',
    'faq.a3':
      'No. In the Android app, training, statistics and export run offline. The web app needs internet to open.',
    'faq.q4': 'Can I train in pounds?',
    'faq.a4':
      'Yes. Switch to pounds and the app also works with pound plates. It shows distances in metres or feet.',
    'faq.q5': 'Which languages are there?',
    'faq.a5': 'German, English and Greek.',
    'faq.q6': 'Can I bring my workouts from Hevy or Strong?',
    'faq.a6': 'Yes. You export them there as a file and open the file in Páme. This also works with JEFIT, FitNotes and Boostcamp.',
    'faq.q7': 'What does progressive overload mean?',
    'faq.a7': 'You raise the load bit by bit, with more weight, more reps or more sets. Páme works out these steps with the rule of your plan.',

    'download.title': 'Ready for your next session?',
    'download.lead': 'Install Páme, pick a plan and start.',

    'footer.privacy': 'Privacy policy',
    'footer.privacyHref': 'privacy/',
    'footer.plan': 'Plan format',
    'footer.planHref': 'plan/',
    'footer.help': 'Help',
    'footer.web': 'Web app',
    'footer.note': 'This page sets no cookies and loads no tracking.',
    'footer.trademark': 'Google Play is a trademark of Google LLC.',
  },
  el: {
    'meta.title': 'Páme: εφαρμογή γυμναστηρίου και ημερολόγιο προπόνησης',
    'meta.description':
      'Δωρεάν εφαρμογή προπόνησης με αυτόματη πρόοδο, χρονόμετρο, υπολογισμό δίσκων και έτοιμα προγράμματα. Για Android, χωρίς ίντερνετ, λογαριασμό και διαφημίσεις.',
    skip: 'Μετάβαση στο περιεχόμενο',

    'nav.training': 'Προπόνηση',
    'nav.plans': 'Προγράμματα',
    'nav.analysis': 'Στατιστικά',
    'nav.data': 'Δεδομένα',
    'nav.faq': 'Ερωτήσεις',
    'nav.help': 'Βοήθεια',
    'nav.helpHref': 'el/help/',
    'nav.install': 'Λήψη',
    'nav.menuLabel': 'Μενού',
    'nav.themeLabel': 'Σκούρα εμφάνιση',
    'nav.langLabel': 'Γλώσσα',

    'hero.title1': 'Πιο δυνατά,',
    'hero.title2': 'βήμα βήμα.',
    'hero.lead':
      'Το Páme είναι ημερολόγιο για προπόνηση δύναμης. Επιβεβαιώνεις τα σετ σου και η εφαρμογή υπολογίζει πόσα κιλά θα βάλεις στην μπάρα την επόμενη φορά.',
    'hero.cta': 'Λήψη από το Google Play',
    'hero.web': 'Άνοιγμα στον περιηγητή',
    'hero.note': 'Δωρεάν για Android και στον περιηγητή, χωρίς λογαριασμό και χωρίς διαφημίσεις.',
    'og.subtitle': 'Ημερολόγιο προπόνησης για Android',
    'hero.shotAlt':
      'Αρχική οθόνη της εφαρμογής: η επόμενη προπόνηση για το κάτω μέρος του σώματος, εβδομάδα 5 από 12, με έξι ασκήσεις',

    'training.title': 'Το επόμενο σετ είναι ήδη συμπληρωμένο',
    'training.lead':
      'Βάρος και επαναλήψεις είναι στη θέση τους. Με ένα πάτημα επιβεβαιώνεις το σετ και ξεκινά το διάλειμμα.',
    'training.item1': 'Η τελευταία σου προπόνηση φαίνεται δίπλα στην άσκηση.',
    'training.item2': 'Το χρονόμετρο σε ειδοποιεί ακόμα και όταν η εφαρμογή είναι στο παρασκήνιο.',
    'training.item3': 'Στα σούπερ σετ η εφαρμογή αλλάζει μόνη της άσκηση.',
    'training.item4': 'Αναγνωρίζει ένα ρεκόρ μόλις επιβεβαιώσεις το σετ.',
    'training.plates': 'Οι δίσκοι για κάθε πλευρά φαίνονται δίπλα στο βάρος.',
    'training.platesHref': 'el/help/plate-calculator/',
    'training.link': 'Πώς γίνεται μια προπόνηση',
    'training.linkHref': 'el/help/workouts/',
    'training.shotAlt':
      'Προπόνηση σε εξέλιξη: πιέσεις πάγκου με τέσσερα σετ, τα δύο ολοκληρωμένα, και από κάτω το χρονόμετρο διαλείμματος',

    'demo.perSide': 'Ανά πλευρά: {plates}',
    'demo.barOnly': 'Μόνο η μπάρα',

    'prog.title1': 'Κάθε φορά λίγο παραπάνω.',
    'prog.title2': 'Κι αν δεν τα καταφέρεις;',
    'prog.lead':
      'Μετά από κάθε πετυχημένη προπόνηση στον πάγκο, αυτά τα τέσσερα προγράμματα προσθέτουν 2,5 kg. Στην αποτυχία το καθένα αντιδρά διαφορετικά.',
    'prog.planLabel': 'Πρόγραμμα',
    'prog.sessions': 'Προπονήσεις',
    'prog.rule.foundation':
      '4×5+ σημαίνει τέσσερα σετ των πέντε επαναλήψεων, με όσες περισσότερες μπορείς στο τελευταίο. Δύο αποτυχίες στη σειρά μειώνουν το βάρος κατά 7,5%.',
    'prog.rule.gzclp':
      'Μετά από μια αποτυχία κρατάς το βάρος και κάνεις περισσότερα σετ με λιγότερες επαναλήψεις: πρώτα 5×3+, μετά 6×2+, μετά 10×1+. Αν δεν βγει ούτε το 10×1+, επιστρέφεις στο 5×3+ με 10% λιγότερο βάρος.',
    'prog.rule.icf':
      '5×5 σημαίνει πέντε σετ των πέντε επαναλήψεων. Δύο αποτυχίες στη σειρά μειώνουν το βάρος κατά 10%.',
    'prog.rule.ppl':
      '5×5+ σημαίνει πέντε σετ των πέντε επαναλήψεων, με όσες περισσότερες μπορείς στο τελευταίο. Το βάρος μειώνεται κατά 10% μόνο μετά από τρεις αποτυχίες στη σειρά.',
    'prog.point.made': 'Προπόνηση {n}: {weight}, {scheme}, επιτυχία',
    'prog.point.missed': 'Προπόνηση {n}: {weight}, {scheme}, αποτυχία',
    'prog.point.next': 'Προπόνηση {n}: {weight}, {scheme}, επόμενη',
    'prog.success': 'Τα κατάφερα',
    'prog.fail': 'Δεν βγήκε',
    'prog.reset': 'Από την αρχή',
    'prog.link': 'Όλοι οι κανόνες προόδου',
    'prog.linkHref': 'el/help/progression/',
    'prog.event.start': 'Ξεκινάς με {weight} και {scheme}.',
    'prog.event.increase': 'Τα κατάφερες, {step} παραπάνω. Την επόμενη φορά {weight}.',
    'prog.event.step': 'Το βάρος μένει στα {weight}. Συνεχίζεις με {scheme}.',
    'prog.event.hold':
      'Το βάρος μένει ίδιο. Αν δεν βγει ούτε την επόμενη φορά, μειώνεται κατά {percent}%.',
    'prog.event.holdMore':
      'Το βάρος μένει ίδιο. Μετά από {left} ακόμα αποτυχίες στη σειρά μειώνεται κατά {percent}%.',
    'prog.event.reset':
      'Νέα αποτυχία: {percent}% λιγότερο, με στρογγυλοποίηση προς τα κάτω στα {weight}.',
    'prog.event.resetLadder':
      'Νέα αποτυχία: {percent}% λιγότερο, με στρογγυλοποίηση στα {weight}, και πίσω στο {scheme}.',
    'prog.fact1':
      'Μετά την προπόνηση βλέπεις σε ποιο σετ έλειψαν επαναλήψεις και πόσες.',
    'prog.fact2': 'Αν παραλείψεις μια άσκηση, δεν μετρά ως αποτυχία.',
    'prog.fact3':
      'Το GZCLP αθροίζει τις επαναλήψεις όλων των σετ. Ένα δυνατό τελευταίο σετ καλύπτει ένα αδύναμο.',
    'prog.fact4':
      'Αν το πρόγραμμά σου δεν έχει κανόνα για τις αποτυχίες, αποφασίζεις εσύ αν θα κρατήσεις ή θα μειώσεις το βάρος.',

    'plans.title': 'Διάλεξε έτοιμο πρόγραμμα ή φτιάξε το δικό σου',
    'plans.lead':
      'Εννέα προγράμματα είναι του Páme και τα τρία δεν χρειάζονται μπάρα. Στο δικό σου πρόγραμμα ορίζεις ασκήσεις, σούπερ σετ και εβδομάδες αποφόρτισης.',
    'plans.name1': 'Páme Θεμέλια',
    'plans.name2': 'Páme Ανάπτυξη',
    'plans.name4': 'Páme Κορυφή',
    'plans.name7': 'Páme Στο σπίτι',
    'plans.home7': 'Χωρίς εξοπλισμό, 3 ημέρες την εβδομάδα',
    'plans.level1': 'Αρχάριο επίπεδο, 3 ημέρες την εβδομάδα',
    'plans.level2': 'Αρχάριο έως μέσο επίπεδο, 4 ημέρες την εβδομάδα',
    'plans.level4': 'Προχωρημένο επίπεδο, 4 ημέρες την εβδομάδα',
    'plans.more':
      'Θα βρεις επίσης GZCLP, nSuns, Ice Cream Fitness, δύο προγράμματα PPL και το Dumbbell Stopgap.',
    'plans.link': 'Σύγκριση όλων των προγραμμάτων',
    'plans.linkHref': 'el/help/plans/',
    'plans.aiTitle': 'Πρόγραμμα από την AI σου',
    'plans.aiText':
      'Το Páme ετοιμάζει οδηγίες για έναν βοηθό AI. Την απάντηση την επικολλάς στην εφαρμογή.',
    'plans.aiLink': 'Δες τη μορφή προγράμματος',
    'plans.shotAlt': 'Λίστα προγραμμάτων της εφαρμογής με ενεργό το Páme Ανάπτυξη',

    'analysis.title': 'Δες τι αλλάζει',
    'analysis.lead':
      'Για κάθε άσκηση βλέπεις πώς εξελίσσεται το εκτιμώμενο μέγιστό σου. Έχεις ακόμα τα ρεκόρ σου, ημερολόγιο και εβδομαδιαία αναφορά.',
    'analysis.muscles':
      'Η εφαρμογή μετρά τα σετ ανά μυ και συγκρίνει πόσο βάρος σηκώνεις σε πιέσεις και σε έλξεις.',
    'analysis.link': 'Πώς διαβάζεις τα στατιστικά',
    'analysis.linkHref': 'el/help/statistics/',
    'analysis.statsAlt':
      'Στατιστικά για τα καθίσματα: γράφημα του εκτιμώμενου μέγιστου για τρεις μήνες',
    'analysis.musclesAlt':
      'Σετ ανά μυϊκή ομάδα αυτή την εβδομάδα και η αναλογία πιέσεων προς έλξεις',
    'analysis.note': 'Όλες οι εικόνες της εφαρμογής δείχνουν ενδεικτικά δεδομένα.',
    'extras.title': 'Περισσότερες λειτουργίες',
    'extras.freeTitle': 'Ελεύθερη προπόνηση χωρίς πρόγραμμα',
    'extras.warmupTitle': 'Σετ προθέρμανσης με βάση το βάρος εργασίας',
    'extras.cardioTitle': 'Αερόβια με χρόνο, απόσταση και ρυθμό',
    'extras.figureTitle': 'Κινούμενη τρισδιάστατη φιγούρα για 272 ασκήσεις',
    'extras.widgetTitle': 'Πέντε widget για την αρχική οθόνη',
    'extras.medalTitle': 'Μετάλλια σε τέσσερις βαθμίδες',

    'data.title': 'Η προπόνησή σου μένει σε σένα',
    'data.lead':
      'Το Páme αποθηκεύει τα πάντα στη συσκευή σου και λειτουργεί χωρίς ίντερνετ. Δεν υπάρχει λογαριασμός, διαφήμιση ή παρακολούθηση.',
    'data.importTitle': 'Μεταφορά',
    'data.importText':
      'Εισάγεις ως αρχείο το ιστορικό σου από Strong, Hevy, JEFIT, FitNotes ή Boostcamp.',
    'data.exportTitle': 'Εξαγωγή',
    'data.exportText':
      'Εξάγεις τις προπονήσεις σου σε CSV ή όλα τα δεδομένα σε αντίγραφο ασφαλείας JSON.',
    'data.backupTitle': 'Αντίγραφο ασφαλείας',
    'data.backupText':
      'Αν είναι ενεργό το αντίγραφο ασφαλείας του Android, ένα αντίγραφο μένει στον λογαριασμό σου Google. Εμείς δεν το βλέπουμε.',
    'data.moveLink': 'Μεταφορά προπονήσεων από άλλη εφαρμογή',
    'data.moveHref': 'el/help/import-export/',
    'data.privacyLink': 'Διάβασε την πολιτική απορρήτου',

    'faq.title': 'Συχνές ερωτήσεις',
    'faq.q1': 'Είναι δωρεάν το Páme;',
    'faq.a1':
      'Ναι. Προπόνηση, προγράμματα και εξαγωγή είναι δωρεάν. Στο μέλλον ίσως κοστίζουν μόνο πρόσθετες λειτουργίες, όπως συγχρονισμός ή πιο αναλυτικά στατιστικά.',
    'faq.q2': 'Υπάρχει έκδοση για iPhone;',
    'faq.a2':
      'Προς το παρόν όχι, αλλά μπορείς να ανοίξεις το Páme στον περιηγητή. Οι προπονήσεις που καταγράφεις εκεί αποθηκεύονται μόνο σε αυτόν τον περιηγητή.',
    'faq.q3': 'Χρειάζομαι ίντερνετ στο γυμναστήριο;',
    'faq.a3':
      'Όχι. Στην εφαρμογή Android, προπόνηση, στατιστικά και εξαγωγή λειτουργούν χωρίς σύνδεση. Η εφαρμογή στον περιηγητή χρειάζεται ίντερνετ για να ανοίξει.',
    'faq.q4': 'Μπορώ να προπονούμαι σε λίβρες;',
    'faq.a4':
      'Ναι. Αν αλλάξεις τη μονάδα σε λίβρες, η εφαρμογή υπολογίζει και με δίσκους σε λίβρες. Τις αποστάσεις τις δείχνει σε μέτρα ή πόδια.',
    'faq.q5': 'Ποιες γλώσσες υπάρχουν;',
    'faq.a5': 'Ελληνικά, αγγλικά και γερμανικά.',
    'faq.q6': 'Μπορώ να φέρω τις προπονήσεις μου από το Hevy ή το Strong;',
    'faq.a6':
      'Ναι. Τις εξάγεις από εκεί ως αρχείο και ανοίγεις το αρχείο στο Páme. Το ίδιο ισχύει για JEFIT, FitNotes και Boostcamp.',
    'faq.q7': 'Τι σημαίνει προοδευτική υπερφόρτωση;',
    'faq.a7':
      'Αυξάνεις σιγά σιγά την επιβάρυνση, με περισσότερο βάρος, περισσότερες επαναλήψεις ή περισσότερα σετ. Το Páme υπολογίζει αυτά τα βήματα με τον κανόνα του προγράμματός σου.',

    'download.title': 'Πάμε για την επόμενη προπόνηση;',
    'download.lead': 'Εγκατάστησε το Páme, διάλεξε πρόγραμμα και ξεκίνα.',

    'footer.privacy': 'Πολιτική απορρήτου',
    'footer.privacyHref': 'el/privacy/',
    'footer.plan': 'Μορφή προγράμματος',
    'footer.planHref': 'el/plan/',
    'footer.help': 'Βοήθεια',
    'footer.web': 'Εφαρμογή web',
    'footer.note': 'Η σελίδα δεν χρησιμοποιεί cookies και δεν φορτώνει εργαλεία παρακολούθησης.',
    'footer.trademark': 'Το Google Play είναι εμπορικό σήμα της Google LLC.',
  },
};

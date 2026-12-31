/**
 * Inhalt der Website in allen Sprachen. `de` ist die Referenz, die anderen müssen dieselbe
 * Schlüsselmenge tragen (tests/content.test.js erzwingt das). Aussagen nur, wenn
 * die veröffentlichte App sie erfüllt: Quelle sind der Eintrag bei Google Play
 * und das README der App. Begriffe und Plannamen stammen aus den Sprachdateien der App
 * (`src/shared/i18n/`, `templateText*.ts`).
 */

/** Name jeder Sprache in der Sprache selbst, in der Reihenfolge des Sprachmenüs. */
export const LANG_NAMES = {
  de: 'Deutsch',
  en: 'English',
  el: 'Ελληνικά',
  es: 'Español',
  pt: 'Português (Brasil)',
  fr: 'Français',
};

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
    'hero.name': 'Páme',
    'hero.originStart': '(griechisch ',
    'hero.originEnd': ' [ˈpame], „los geht’s“)',
    'hero.lead':
      'ist eine Krafttraining-App mit Trainingstagebuch. Du bestätigst deine Sätze, die App rechnet aus, was nächstes Mal auf die Stange kommt.',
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
    'training.plates': 'Über den Sätzen stehen die Scheiben pro Seite.',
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
    'plans.level2': 'Einsteiger bis Geübt, 4 Tage pro Woche',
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
      'Die App zählt deine Sätze pro Muskel, vergleicht, wie viel du drückst und ziehst, und schätzt, welche Muskeln erholt sind.',
    'analysis.link': 'So liest du die Statistik',
    'analysis.linkHref': 'de/help/statistics/',
    'analysis.statsAlt': 'Statistik zur Kniebeuge: geschätztes Maximum als Verlauf über drei Monate',
    'analysis.musclesAlt': 'Sätze pro Muskelgruppe in dieser Woche und das Verhältnis Drücken zu Ziehen',
    'analysis.note': 'Alle App-Bilder zeigen Beispieldaten.',
    'extras.title': 'Weitere Funktionen',
    'extras.freeTitle': 'Freies Training ohne Plan',
    'extras.warmupTitle': 'Aufwärmsätze aus dem Arbeitsgewicht',
    'extras.cardioTitle': 'Ausdauer mit Zeit, Strecke und Tempo',
    'extras.figureTitle': 'Bewegte 3D-Figur für über 400 Übungen',
    'extras.widgetTitle': 'Sieben Widgets für den Startbildschirm',
    'extras.medalTitle': 'Medaillen in vier Stufen',

    'data.title': 'Dein Training bleibt bei dir',
    'data.lead':
      'Páme speichert alles auf deinem Gerät und läuft ohne Internet. Es gibt kein Konto, keine Werbung und kein Tracking.',
    'data.importTitle': 'Umziehen',
    'data.importText':
      'Deinen Verlauf aus Strong, Hevy, JEFIT, FitNotes oder Boostcamp importierst du als Datei.',
    'data.exportTitle': 'Mitnehmen',
    'data.exportText': 'Ein Backup legt alle Daten in eine Datei, auf dem Handy oder in Drive.',
    'data.backupTitle': 'Android-Sicherung',
    'data.backupText':
      'Ist die Android-Sicherung eingeschaltet, liegt eine Kopie in deinem Google-Konto. Wir sehen sie nicht.',
    'data.moveLink': 'Trainings aus einer anderen App übernehmen',
    'data.moveHref': 'de/help/import-export/',
    'data.privacyLink': 'Datenschutzerklärung lesen',

    'faq.title': 'Häufige Fragen',
    'faq.q1': 'Ist Páme kostenlos?',
    'faq.a1':
      'Ja. Training, Pläne und Backup sind kostenlos. Geld kosten könnten später höchstens Zusatzfunktionen wie Sync oder eine erweiterte Analyse.',
    'faq.q2': 'Gibt es Páme für das iPhone?',
    'faq.a2':
      'Zurzeit nicht. Du kannst Páme aber im Browser öffnen. Trainings, die du dort einträgst, sind nur in diesem Browser gespeichert.',
    'faq.q3': 'Brauche ich im Studio Internet?',
    'faq.a3':
      'Nein. In der Android-App laufen Training, Statistik und Backup offline. Die Webapp braucht zum Öffnen Internet.',
    'faq.q4': 'Kann ich in Pfund trainieren?',
    'faq.a4':
      'Ja. Du stellst auf Pfund um, dann rechnet die App auch mit Pfundscheiben. Distanzen zeigt sie in Metern oder Fuß.',
    'faq.q5': 'Welche Sprachen gibt es?',
    'faq.a5': 'Deutsch, Englisch, Griechisch, Spanisch, Portugiesisch (Brasilien) und Französisch.',
    'faq.q6': 'Kann ich meine Trainings aus Hevy oder Strong mitnehmen?',
    'faq.a6': 'Ja. Du exportierst sie dort als Datei und öffnest die Datei in Páme. Das geht auch mit JEFIT und FitNotes. Bei Boostcamp forderst du deine Daten per Mail an.',
    'faq.q7': 'Was heißt Progressive Overload?',
    'faq.a7': 'Du steigerst die Belastung nach und nach, mit mehr Gewicht, mehr Wiederholungen oder mehr Sätzen. Páme rechnet diese Schritte nach der Regel deines Plans aus.',

    'download.title': 'Bereit für die nächste Einheit?',
    'download.lead': 'Installiere Páme, wähl einen Plan und leg los.',

    'footer.privacy': 'Datenschutzerklärung',
    'footer.privacyHref': 'de/privacy/',
    'footer.plan': 'Plan-Format',
    'footer.planHref': 'de/plan/',
    'footer.compare': 'Vergleich',
    'footer.compareHref': 'de/compare/',
    'faq.compare': 'Die Apps im Vergleich',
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
    'hero.name': 'Páme',
    'hero.originStart': '(Greek ',
    'hero.originEnd': ' [ˈpame], “let’s go”)',
    'hero.lead':
      'is a workout tracker for strength training. You confirm your sets, and the app works out what goes on the bar next time.',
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
    'training.plates': 'The plates for each side are shown above the sets.',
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
      'The app counts your sets per muscle, compares how much you push and pull, and estimates which muscles have recovered.',
    'analysis.link': 'How to read your statistics',
    'analysis.linkHref': 'help/statistics/',
    'analysis.statsAlt': 'Statistics for the squat: estimated max as a three-month chart',
    'analysis.musclesAlt': 'Sets per muscle group this week and the ratio of push to pull',
    'analysis.note': 'All app images show sample data.',
    'extras.title': 'More features',
    'extras.freeTitle': 'Free workouts without a plan',
    'extras.warmupTitle': 'Warm-up sets from your working weight',
    'extras.cardioTitle': 'Cardio with time, distance and pace',
    'extras.figureTitle': 'Animated 3D figure for over 400 exercises',
    'extras.widgetTitle': 'Seven home screen widgets',
    'extras.medalTitle': 'Medals in four tiers',

    'data.title': 'Your training stays with you',
    'data.lead':
      'Páme stores everything on your device and runs without internet. There is no account, no advertising and no tracking.',
    'data.importTitle': 'Move in',
    'data.importText':
      'You import your history from Strong, Hevy, JEFIT, FitNotes or Boostcamp as a file.',
    'data.exportTitle': 'Take it with you',
    'data.exportText': 'A backup puts all your data into one file, on your phone or in Drive.',
    'data.backupTitle': 'Android backup',
    'data.backupText':
      'If Android backup is on, a copy is kept in your Google account. We cannot see it.',
    'data.moveLink': 'Bring your workouts from another app',
    'data.moveHref': 'help/import-export/',
    'data.privacyLink': 'Read the privacy policy',

    'faq.title': 'Common questions',
    'faq.q1': 'Is Páme free?',
    'faq.a1':
      'Yes. Training, plans and backups are free. Only extras such as sync or advanced analysis might cost money later.',
    'faq.q2': 'Is there an iPhone version?',
    'faq.a2':
      'Not at the moment, but you can open Páme in your browser. Workouts you log there are saved only in that browser.',
    'faq.q3': 'Do I need internet at the gym?',
    'faq.a3':
      'No. In the Android app, training, statistics and backups work offline. The web app needs internet to open.',
    'faq.q4': 'Can I train in pounds?',
    'faq.a4':
      'Yes. Switch to pounds and the app also works with pound plates. It shows distances in metres or feet.',
    'faq.q5': 'Which languages are there?',
    'faq.a5': 'German, English, Greek, Spanish, Portuguese (Brazil) and French.',
    'faq.q6': 'Can I bring my workouts from Hevy or Strong?',
    'faq.a6': 'Yes. You export them there as a file and open the file in Páme. This also works with JEFIT and FitNotes. For Boostcamp, you ask for your data by email.',
    'faq.q7': 'What does progressive overload mean?',
    'faq.a7': 'You raise the load bit by bit, with more weight, more reps or more sets. Páme works out these steps with the rule of your plan.',

    'download.title': 'Ready for your next session?',
    'download.lead': 'Install Páme, pick a plan and start.',

    'footer.privacy': 'Privacy policy',
    'footer.privacyHref': 'privacy/',
    'footer.plan': 'Plan format',
    'footer.planHref': 'plan/',
    'footer.compare': 'Compare',
    'footer.compareHref': 'compare/',
    'faq.compare': 'Compare the apps',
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
    'hero.name': 'Το Páme',
    'hero.originStart': '(',
    'hero.originEnd': ')',
    'hero.lead':
      'είναι ημερολόγιο για προπόνηση δύναμης. Επιβεβαιώνεις τα σετ σου και η εφαρμογή υπολογίζει πόσα κιλά θα βάλεις στην μπάρα την επόμενη φορά.',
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
    'training.plates': 'Οι δίσκοι για κάθε πλευρά φαίνονται πάνω από τα σετ.',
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
      'Η εφαρμογή μετρά τα σετ ανά μυ, συγκρίνει πόσο βάρος σηκώνεις σε πιέσεις και σε έλξεις και εκτιμά ποιοι μύες έχουν αποκατασταθεί.',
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
    'extras.figureTitle': 'Κινούμενη τρισδιάστατη φιγούρα για πάνω από 400 ασκήσεις',
    'extras.widgetTitle': 'Επτά widget για την αρχική οθόνη',
    'extras.medalTitle': 'Μετάλλια σε τέσσερις βαθμίδες',

    'data.title': 'Η προπόνησή σου μένει σε σένα',
    'data.lead':
      'Το Páme αποθηκεύει τα πάντα στη συσκευή σου και λειτουργεί χωρίς ίντερνετ. Δεν υπάρχει λογαριασμός, διαφήμιση ή παρακολούθηση.',
    'data.importTitle': 'Μεταφορά',
    'data.importText':
      'Εισάγεις ως αρχείο το ιστορικό σου από Strong, Hevy, JEFIT, FitNotes ή Boostcamp.',
    'data.exportTitle': 'Πάρ’ τα μαζί σου',
    'data.exportText':
      'Ένα αντίγραφο ασφαλείας βάζει όλα τα δεδομένα σου σε ένα αρχείο, στο κινητό ή στο Drive.',
    'data.backupTitle': 'Αντίγραφο του Android',
    'data.backupText':
      'Αν είναι ενεργό το αντίγραφο ασφαλείας του Android, ένα αντίγραφο μένει στον λογαριασμό σου Google. Εμείς δεν το βλέπουμε.',
    'data.moveLink': 'Μεταφορά προπονήσεων από άλλη εφαρμογή',
    'data.moveHref': 'el/help/import-export/',
    'data.privacyLink': 'Διάβασε την πολιτική απορρήτου',

    'faq.title': 'Συχνές ερωτήσεις',
    'faq.q1': 'Είναι δωρεάν το Páme;',
    'faq.a1':
      'Ναι. Προπόνηση, προγράμματα και αντίγραφα ασφαλείας είναι δωρεάν. Στο μέλλον ίσως κοστίζουν μόνο πρόσθετες λειτουργίες, όπως συγχρονισμός ή πιο αναλυτικά στατιστικά.',
    'faq.q2': 'Υπάρχει έκδοση για iPhone;',
    'faq.a2':
      'Προς το παρόν όχι, αλλά μπορείς να ανοίξεις το Páme στον περιηγητή. Οι προπονήσεις που καταγράφεις εκεί αποθηκεύονται μόνο σε αυτόν τον περιηγητή.',
    'faq.q3': 'Χρειάζομαι ίντερνετ στο γυμναστήριο;',
    'faq.a3':
      'Όχι. Στην εφαρμογή Android, προπόνηση, στατιστικά και αντίγραφα ασφαλείας λειτουργούν χωρίς σύνδεση. Η εφαρμογή στον περιηγητή χρειάζεται ίντερνετ για να ανοίξει.',
    'faq.q4': 'Μπορώ να προπονούμαι σε λίβρες;',
    'faq.a4':
      'Ναι. Αν αλλάξεις τη μονάδα σε λίβρες, η εφαρμογή υπολογίζει και με δίσκους σε λίβρες. Τις αποστάσεις τις δείχνει σε μέτρα ή πόδια.',
    'faq.q5': 'Ποιες γλώσσες υπάρχουν;',
    'faq.a5': 'Ελληνικά, αγγλικά, γερμανικά, ισπανικά, πορτογαλικά (Βραζιλίας) και γαλλικά.',
    'faq.q6': 'Μπορώ να φέρω τις προπονήσεις μου από το Hevy ή το Strong;',
    'faq.a6':
      'Ναι. Τις εξάγεις από εκεί ως αρχείο και ανοίγεις το αρχείο στο Páme. Το ίδιο ισχύει για JEFIT και FitNotes. Από το Boostcamp ζητάς τα δεδομένα σου με email.',
    'faq.q7': 'Τι σημαίνει προοδευτική υπερφόρτωση;',
    'faq.a7':
      'Αυξάνεις σιγά σιγά την επιβάρυνση, με περισσότερο βάρος, περισσότερες επαναλήψεις ή περισσότερα σετ. Το Páme υπολογίζει αυτά τα βήματα με τον κανόνα του προγράμματός σου.',

    'download.title': 'Πάμε για την επόμενη προπόνηση;',
    'download.lead': 'Εγκατάστησε το Páme, διάλεξε πρόγραμμα και ξεκίνα.',

    'footer.privacy': 'Πολιτική απορρήτου',
    'footer.privacyHref': 'el/privacy/',
    'footer.plan': 'Μορφή προγράμματος',
    'footer.planHref': 'el/plan/',
    'footer.compare': 'Σύγκριση',
    'footer.compareHref': 'el/compare/',
    'faq.compare': 'Σύγκριση των εφαρμογών',
    'footer.help': 'Βοήθεια',
    'footer.web': 'Εφαρμογή web',
    'footer.note': 'Η σελίδα δεν χρησιμοποιεί cookies και δεν φορτώνει εργαλεία παρακολούθησης.',
    'footer.trademark': 'Το Google Play είναι εμπορικό σήμα της Google LLC.',
  },
  es: {
    'meta.title': 'Páme: app de gimnasio y diario de entrenamiento para Android',
    'meta.description':
      'App gratis de fuerza para el gimnasio: progresión automática, descansos, calculadora de discos y planes. Android, sin conexión, sin cuenta ni anuncios.',
    skip: 'Ir al contenido',

    'nav.training': 'Entreno',
    'nav.plans': 'Planes',
    'nav.analysis': 'Estadísticas',
    'nav.data': 'Tus datos',
    'nav.faq': 'Preguntas',
    'nav.help': 'Ayuda',
    'nav.helpHref': 'es/help/',
    'nav.install': 'Instalar',
    'nav.menuLabel': 'Menú',
    'nav.themeLabel': 'Tema oscuro',
    'nav.langLabel': 'Idioma',

    'hero.title1': 'Más fuerte,',
    'hero.title2': 'paso a paso.',
    'hero.name': 'Páme',
    'hero.originStart': '(en griego ',
    'hero.originEnd': ' [ˈpame], «vamos»)',
    'hero.lead':
      'es una app de entrenamiento de fuerza con diario incluido. Confirmas tus series y la app calcula cuánto poner en la barra la próxima vez.',
    'hero.cta': 'Instalar en Google Play',
    'hero.web': 'Abrir en el navegador',
    'hero.note': 'Gratis para Android y en el navegador, sin cuenta y sin anuncios.',
    'og.subtitle': 'Diario de entrenamiento para Android',
    'hero.shotAlt':
      'Inicio de la app: próximo entrenamiento Inferior volumen, semana 5 de 12, con seis ejercicios',

    'training.title': 'Tu próxima serie ya está preparada',
    'training.lead':
      'El peso y las repeticiones vienen rellenos. Un toque confirma la serie y empieza el descanso.',
    'training.item1': 'Tu última sesión aparece junto al ejercicio.',
    'training.item2': 'El temporizador de descanso te avisa aunque la app esté en segundo plano.',
    'training.item3': 'En una superserie, la app alterna sola entre los ejercicios.',
    'training.item4': 'Detecta un récord en cuanto confirmas la serie.',
    'training.plates': 'Encima de las series ves los discos de cada lado.',
    'training.platesHref': 'es/help/plate-calculator/',
    'training.link': 'Así va un entrenamiento',
    'training.linkHref': 'es/help/workouts/',
    'training.shotAlt':
      'Entrenamiento en curso: press de banca con cuatro series, dos hechas, y debajo el descanso',

    'demo.perSide': 'Por lado: {plates}',
    'demo.barOnly': 'Solo la barra',

    'prog.title1': 'Cada vez un poco más.',
    'prog.title2': '¿Y si un día no sale?',
    'prog.lead':
      'Cada vez que completas el press de banca, estos cuatro planes suman 2,5\u00A0kg. Si no lo consigues, cada uno reacciona distinto.',
    'prog.planLabel': 'Plan',
    'prog.sessions': 'Sesiones',
    'prog.rule.foundation':
      '4×5+ significa cuatro series de cinco repeticiones y, en la última, todas las que puedas. Dos fallos seguidos quitan un 7,5\u00A0% del peso.',
    'prog.rule.gzclp':
      'Tras un fallo el peso se mantiene y haces más series con menos repeticiones: primero 5×3+, luego 6×2+ y luego 10×1+. Si tampoco sale 10×1+, vuelves a 5×3+ con un 10\u00A0% menos.',
    'prog.rule.icf':
      '5×5 significa cinco series de cinco repeticiones. Dos fallos seguidos quitan un 10\u00A0% del peso.',
    'prog.rule.ppl':
      '5×5+ significa cinco series de cinco repeticiones y, en la última, todas las que puedas. Solo tres fallos seguidos quitan un 10\u00A0% del peso.',
    'prog.point.made': 'Sesión {n}: {weight}, {scheme}, conseguida',
    'prog.point.missed': 'Sesión {n}: {weight}, {scheme}, no conseguida',
    'prog.point.next': 'Sesión {n}: {weight}, {scheme}, la siguiente',
    'prog.success': 'Conseguido',
    'prog.fail': 'No conseguido',
    'prog.reset': 'Reiniciar',
    'prog.link': 'Todas las reglas de progresión',
    'prog.linkHref': 'es/help/progression/',
    'prog.event.start': 'Empiezas con {weight} y {scheme}.',
    'prog.event.increase': 'Conseguido, {step} más. La próxima vez, {weight}.',
    'prog.event.step': 'El peso se queda en {weight}. Sigues con {scheme}.',
    'prog.event.hold':
      'El peso se mantiene. Si vuelves a fallar, baja un {percent}\u00A0%.',
    'prog.event.holdMore':
      'El peso se mantiene. Tras {left} fallos seguidos más, baja un {percent}\u00A0%.',
    'prog.event.reset': 'Otra vez sin conseguirlo: {percent}\u00A0% menos, redondeado hacia abajo a {weight}.',
    'prog.event.resetLadder':
      'Otra vez sin conseguirlo: {percent}\u00A0% menos, redondeado a {weight}, y vuelta a {scheme}.',
    'prog.fact1':
      'Después del entrenamiento ves en qué serie te faltaron repeticiones y cuántas.',
    'prog.fact2': 'Si te saltas un ejercicio, no cuenta como fallo.',
    'prog.fact3':
      'GZCLP suma las repeticiones de todas las series. Una última serie fuerte compensa una floja.',
    'prog.fact4':
      'Si tu plan no tiene regla para los fallos, tú decides si mantienes el peso o lo bajas.',

    'plans.title': 'Elige un plan hecho o crea el tuyo',
    'plans.lead':
      'Nueve planes son de Páme y tres de ellos no necesitan barra. En el editor defines tú los ejercicios, las superseries y las semanas de descarga.',
    'plans.name1': 'Páme Cimientos',
    'plans.name2': 'Páme Construcción',
    'plans.name4': 'Páme Cumbre',
    'plans.name7': 'Páme En casa',
    'plans.home7': 'Sin equipo, 3 días por semana',
    'plans.level1': 'Principiante, 3 días por semana',
    'plans.level2': 'Principiante a intermedio, 4 días por semana',
    'plans.level4': 'Avanzado, 4 días por semana',
    'plans.more': 'También: GZCLP, nSuns, Ice Cream Fitness, dos planes PPL y el Dumbbell Stopgap.',
    'plans.link': 'Comparar todos los planes',
    'plans.linkHref': 'es/help/plans/',
    'plans.aiTitle': 'Un plan hecho con tu IA',
    'plans.aiText':
      'Páme te escribe las instrucciones para un asistente de IA. Luego pegas su respuesta en la app.',
    'plans.aiLink': 'Ver el formato de plan',
    'plans.shotAlt': 'Lista de planes de la app con el plan activo Páme Construcción',

    'analysis.title': 'Mira cómo avanzas',
    'analysis.lead':
      'De cada ejercicio ves tu máximo estimado a lo largo del tiempo. Además, tus récords, un calendario y el informe semanal.',
    'analysis.muscles':
      'La app cuenta tus series por músculo, compara cuánto empujas y cuánto tiras y estima qué músculos se han recuperado.',
    'analysis.link': 'Cómo leer las estadísticas',
    'analysis.linkHref': 'es/help/statistics/',
    'analysis.statsAlt': 'Estadísticas de sentadilla: evolución del máximo estimado en tres meses',
    'analysis.musclesAlt': 'Series por grupo muscular de esta semana y la relación entre empuje y tirón',
    'analysis.note': 'Todas las capturas de la app muestran datos de ejemplo.',
    'extras.title': 'Más funciones',
    'extras.freeTitle': 'Entrenamiento libre sin plan',
    'extras.warmupTitle': 'Series de calentamiento según el peso de trabajo',
    'extras.cardioTitle': 'Cardio con tiempo, distancia y ritmo',
    'extras.figureTitle': 'Figura 3D animada para más de 400 ejercicios',
    'extras.widgetTitle': 'Siete widgets para la pantalla de inicio',
    'extras.medalTitle': 'Medallas de cuatro niveles',

    'data.title': 'Tus entrenamientos se quedan contigo',
    'data.lead':
      'Páme guarda todo en tu dispositivo y funciona sin internet. No hay cuenta, ni anuncios, ni rastreo.',
    'data.importTitle': 'Trae tu historial',
    'data.importText':
      'Importas como archivo tu historial de Strong, Hevy, JEFIT, FitNotes o Boostcamp.',
    'data.exportTitle': 'Llévatelo',
    'data.exportText': 'Una copia de seguridad reúne todos tus datos en un archivo, en el móvil o en Drive.',
    'data.backupTitle': 'Copia de Android',
    'data.backupText':
      'Si la copia de seguridad de Android está activada, hay una copia en tu cuenta de Google. Nosotros no la vemos.',
    'data.moveLink': 'Traer entrenamientos de otra app',
    'data.moveHref': 'es/help/import-export/',
    'data.privacyLink': 'Leer la política de privacidad',

    'faq.title': 'Preguntas frecuentes',
    'faq.q1': '¿Páme es gratis?',
    'faq.a1':
      'Sí. Entrenar, usar planes y crear copias de seguridad es gratis. Más adelante, como mucho, podrían costar dinero funciones extra como la sincronización o un análisis ampliado.',
    'faq.q2': '¿Hay Páme para iPhone?',
    'faq.a2':
      'Por ahora no. Pero puedes abrir Páme en el navegador. Los entrenamientos que anotes ahí se guardan solo en ese navegador.',
    'faq.q3': '¿Necesito internet en el gimnasio?',
    'faq.a3':
      'No. En la app de Android, los entrenamientos, las estadísticas y las copias de seguridad funcionan sin conexión. La versión web necesita internet para abrirse.',
    'faq.q4': '¿Puedo entrenar en libras?',
    'faq.a4':
      'Sí. Cambias a libras y la app calcula también con discos en libras. Las distancias las muestra en metros o pies.',
    'faq.q5': '¿En qué idiomas está?',
    'faq.a5': 'Alemán, inglés, griego, español, portugués (Brasil) y francés.',
    'faq.q6': '¿Puedo traer mis entrenamientos de Hevy o Strong?',
    'faq.a6': 'Sí. Allí los exportas como archivo y abres el archivo en Páme. También funciona con JEFIT y FitNotes. A Boostcamp le pides tus datos por correo.',
    'faq.q7': '¿Qué es la sobrecarga progresiva?',
    'faq.a7': 'Subes la carga poco a poco, con más peso, más repeticiones o más series. Páme calcula esos pasos según la regla de tu plan.',

    'download.title': '¿Listo para la próxima sesión?',
    'download.lead': 'Instala Páme, elige un plan y empieza.',

    'footer.privacy': 'Política de privacidad',
    'footer.privacyHref': 'es/privacy/',
    'footer.plan': 'Formato de plan',
    'footer.planHref': 'es/plan/',
    'footer.compare': 'Comparativa',
    'footer.compareHref': 'es/compare/',
    'faq.compare': 'Comparar las apps',
    'footer.help': 'Ayuda',
    'footer.web': 'Versión web',
    'footer.note': 'Esta página no usa cookies ni carga rastreadores.',
    'footer.trademark': 'Google Play es una marca de Google LLC.',
  },
  pt: {
    'meta.title': 'Páme: app de musculação e diário de treino para Android',
    'meta.description':
      'App de academia grátis para musculação: progressão automática, timer de descanso, calculadora de anilhas e planos de treino. Android, offline e sem conta.',
    skip: 'Ir para o conteúdo',

    'nav.training': 'Treino',
    'nav.plans': 'Planos',
    'nav.analysis': 'Estatísticas',
    'nav.data': 'Seus dados',
    'nav.faq': 'Dúvidas',
    'nav.help': 'Ajuda',
    'nav.helpHref': 'pt/help/',
    'nav.install': 'Instalar',
    'nav.menuLabel': 'Menu',
    'nav.themeLabel': 'Tema escuro',
    'nav.langLabel': 'Idioma',

    'hero.title1': 'Mais forte,',
    'hero.title2': 'passo a passo.',
    'hero.name': 'O Páme',
    'hero.originStart': '(em grego ',
    'hero.originEnd': ' [ˈpame], “vamos”)',
    'hero.lead':
      'é um app de musculação com diário de treino. Você confirma as séries e o app calcula o que vai na barra da próxima vez.',
    'hero.cta': 'Instalar pelo Google Play',
    'hero.web': 'Abrir no navegador',
    'hero.note': 'Grátis no Android e no navegador, sem conta e sem anúncios.',
    'og.subtitle': 'Registro de treinos para Android',
    'hero.shotAlt':
      'Tela inicial do app: próximo treino Inferiores (volume), semana 5 de 12, com seis exercícios',

    'training.title': 'Sua próxima série já está pronta',
    'training.lead':
      'Peso e repetições já vêm preenchidos. Um toque confirma a série e o descanso começa.',
    'training.item1': 'O último treino aparece junto do exercício.',
    'training.item2': 'O timer de descanso avisa mesmo com o app em segundo plano.',
    'training.item3': 'No superset, o app alterna sozinho entre os exercícios.',
    'training.item4': 'Ele reconhece um recorde assim que você confirma a série.',
    'training.plates': 'Acima das séries aparecem as anilhas de cada lado.',
    'training.platesHref': 'pt/help/plate-calculator/',
    'training.link': 'Como funciona um treino',
    'training.linkHref': 'pt/help/workouts/',
    'training.shotAlt':
      'Treino em andamento: supino reto com quatro séries, duas já feitas, com o timer de descanso embaixo',

    'demo.perSide': 'Por lado: {plates}',
    'demo.barOnly': 'Só a barra',

    'prog.title1': 'Um pouco mais a cada vez.',
    'prog.title2': 'E quando não dá certo?',
    'prog.lead':
      'Depois de cada supino reto concluído, estes quatro planos somam 2,5\u00A0kg. Se você não consegue, cada um reage de um jeito.',
    'prog.planLabel': 'Plano',
    'prog.sessions': 'Treinos',
    'prog.rule.foundation':
      '4×5+ são quatro séries de cinco repetições, fazendo na última o máximo possível. Duas falhas seguidas tiram 7,5% do peso.',
    'prog.rule.gzclp':
      'Depois de uma falha, o peso se mantém e você faz mais séries com menos repetições: primeiro 5×3+, depois 6×2+, depois 10×1+. Se o 10×1+ também não der certo, você volta para 5×3+ com 10% a menos.',
    'prog.rule.icf':
      '5×5 são cinco séries de cinco repetições. Duas falhas seguidas tiram 10% do peso.',
    'prog.rule.ppl':
      '5×5+ são cinco séries de cinco repetições, fazendo na última o máximo possível. Só três falhas seguidas tiram 10% do peso.',
    'prog.point.made': 'Treino {n}: {weight}, {scheme}, concluído',
    'prog.point.missed': 'Treino {n}: {weight}, {scheme}, não concluído',
    'prog.point.next': 'Treino {n}: {weight}, {scheme}, o próximo',
    'prog.success': 'Consegui',
    'prog.fail': 'Não consegui',
    'prog.reset': 'Recomeçar',
    'prog.link': 'Todas as regras de progressão explicadas',
    'prog.linkHref': 'pt/help/progression/',
    'prog.event.start': 'Você começa com {weight} e {scheme}.',
    'prog.event.increase': 'Conseguiu, {step} a mais. Na próxima vez, {weight}.',
    'prog.event.step': 'O peso continua em {weight}. Agora é {scheme}.',
    'prog.event.hold':
      'O peso se mantém. Se você não conseguir de novo, ele cai {percent}%.',
    'prog.event.holdMore':
      'O peso se mantém. Com mais {left} falhas seguidas, ele cai {percent}%.',
    'prog.event.reset': 'Não deu de novo: {percent}% a menos, arredondado para baixo para {weight}.',
    'prog.event.resetLadder':
      'Não deu de novo: {percent}% a menos, arredondado para {weight}, e de volta para {scheme}.',
    'prog.fact1':
      'Depois do treino, você vê em qual série faltaram repetições e quantas.',
    'prog.fact2': 'Pular um exercício não conta como falha.',
    'prog.fact3':
      'O GZCLP soma as repetições de todas as séries. Uma última série forte compensa uma fraca.',
    'prog.fact4':
      'Se o seu plano não tem regra para falhas, você decide se mantém ou baixa o peso.',

    'plans.title': 'Use um plano pronto ou monte o seu',
    'plans.lead':
      'Nove planos são do Páme, três deles dispensam a barra. No editor, você define exercícios, supersets e semanas de deload.',
    'plans.name1': 'Páme Base',
    'plans.name2': 'Páme Construção',
    'plans.name4': 'Páme Cume',
    'plans.name7': 'Páme Em casa',
    'plans.home7': 'Sem equipamento, 3 dias por semana',
    'plans.level1': 'Iniciante, 3 dias por semana',
    'plans.level2': 'Iniciante a intermediário, 4 dias por semana',
    'plans.level4': 'Avançado, 4 dias por semana',
    'plans.more': 'Também tem: GZCLP, nSuns, Ice Cream Fitness, dois planos PPL e o Dumbbell Stopgap.',
    'plans.link': 'Compare todos os planos',
    'plans.linkHref': 'pt/help/plans/',
    'plans.aiTitle': 'Plano feito pela sua IA',
    'plans.aiText':
      'O Páme escreve um prompt para um assistente de IA. Você cola a resposta de volta no app.',
    'plans.aiLink': 'Ver o formato de plano',
    'plans.shotAlt': 'Lista de planos do app com o plano ativo Páme Construção',

    'analysis.title': 'Veja sua evolução',
    'analysis.lead':
      'Em cada exercício, você vê seu máximo estimado ao longo do tempo. Também há seus recordes, um calendário e o relatório semanal.',
    'analysis.muscles':
      'O app conta suas séries por músculo, compara o quanto você empurra e puxa e estima quais músculos já se recuperaram.',
    'analysis.link': 'Como ler as estatísticas',
    'analysis.linkHref': 'pt/help/statistics/',
    'analysis.statsAlt': 'Estatísticas do agachamento: evolução do máximo estimado em três meses',
    'analysis.musclesAlt': 'Séries por grupo muscular nesta semana e proporção entre empurrar e puxar',
    'analysis.note': 'Todas as imagens do app mostram dados de exemplo.',
    'extras.title': 'Outras funções',
    'extras.freeTitle': 'Treino livre sem plano',
    'extras.warmupTitle': 'Séries de aquecimento a partir do peso de trabalho',
    'extras.cardioTitle': 'Cardio com tempo, distância e ritmo',
    'extras.figureTitle': 'Figura 3D animada para mais de 400 exercícios',
    'extras.widgetTitle': 'Sete widgets para a tela inicial',
    'extras.medalTitle': 'Medalhas em quatro níveis',

    'data.title': 'Seu treino fica com você',
    'data.lead':
      'O Páme salva tudo no seu aparelho e funciona sem internet. Não há conta, anúncios nem rastreamento.',
    'data.importTitle': 'Mudar de app',
    'data.importText':
      'Importe como arquivo seu histórico do Strong, Hevy, JEFIT, FitNotes ou Boostcamp.',
    'data.exportTitle': 'Levar com você',
    'data.exportText': 'Um backup reúne todos os seus dados em um arquivo, no celular ou no Drive.',
    'data.backupTitle': 'Backup do Android',
    'data.backupText':
      'Com o backup do Android ativado, há uma cópia na sua Conta do Google. Nós não temos acesso a ela.',
    'data.moveLink': 'Trazer treinos de outro app',
    'data.moveHref': 'pt/help/import-export/',
    'data.privacyLink': 'Ler a política de privacidade',

    'faq.title': 'Perguntas frequentes',
    'faq.q1': 'O Páme é grátis?',
    'faq.a1':
      'Sim. Treino, planos e backup são grátis. No futuro, no máximo recursos extras, como sincronização ou análises avançadas, poderão ser pagos.',
    'faq.q2': 'Tem Páme para iPhone?',
    'faq.a2':
      'No momento, não. Mas você pode abrir o Páme no navegador. Os treinos registrados ali ficam salvos só nesse navegador.',
    'faq.q3': 'Preciso de internet na academia?',
    'faq.a3':
      'Não. No app para Android, treino, estatísticas e backup funcionam offline. O app web precisa de internet para abrir.',
    'faq.q4': 'Posso treinar em libras?',
    'faq.a4':
      'Sim. Mude para libras e o app também calcula com anilhas em libras. As distâncias aparecem em metros ou pés.',
    'faq.q5': 'Quais idiomas estão disponíveis?',
    'faq.a5': 'Alemão, inglês, grego, espanhol, português (Brasil) e francês.',
    'faq.q6': 'Posso trazer meus treinos do Hevy ou do Strong?',
    'faq.a6': 'Sim. Exporte os treinos como arquivo nesses apps e abra o arquivo no Páme. Também funciona com JEFIT e FitNotes. No caso do Boostcamp, você pede seus dados por e-mail.',
    'faq.q7': 'O que é sobrecarga progressiva?',
    'faq.a7': 'É aumentar o esforço aos poucos, com mais peso, mais repetições ou mais séries. O Páme calcula esses passos de acordo com a regra do seu plano.',

    'download.title': 'Pronto para o próximo treino?',
    'download.lead': 'Instale o Páme, escolha um plano e comece.',

    'footer.privacy': 'Política de privacidade',
    'footer.privacyHref': 'pt/privacy/',
    'footer.plan': 'Formato de plano',
    'footer.planHref': 'pt/plan/',
    'footer.compare': 'Comparação',
    'footer.compareHref': 'pt/compare/',
    'faq.compare': 'Comparar os apps',
    'footer.help': 'Ajuda',
    'footer.web': 'App web',
    'footer.note': 'Este site não usa cookies e não carrega rastreadores.',
    'footer.trademark': 'Google Play é uma marca da Google LLC.',
  },
  fr: {
    'meta.title': 'Páme\u00A0: appli de musculation et carnet d’entraînement Android',
    'meta.description':
      'Appli de musculation gratuite avec progression automatique, minuteur de repos, calcul des disques et programmes. Android, hors ligne, sans compte ni pub.',
    skip: 'Aller au contenu',

    'nav.training': 'Séance',
    'nav.plans': 'Programmes',
    'nav.analysis': 'Stats',
    'nav.data': 'Tes données',
    'nav.faq': 'Questions',
    'nav.help': 'Aide',
    'nav.helpHref': 'fr/help/',
    'nav.install': 'Installer',
    'nav.menuLabel': 'Menu',
    'nav.themeLabel': 'Thème sombre',
    'nav.langLabel': 'Langue',

    'hero.title1': 'Plus fort,',
    'hero.title2': 'petit à petit.',
    'hero.name': 'Páme',
    'hero.originStart': '(en grec ',
    'hero.originEnd': ' [ˈpame], « on y va »)',
    'hero.lead':
      'est une appli de musculation avec carnet d’entraînement. Tu valides tes séries, l’appli calcule la charge à mettre sur la barre la prochaine fois.',
    'hero.cta': 'Installer sur Google Play',
    'hero.web': 'Ouvrir dans le navigateur',
    'hero.note': 'Gratuit sur Android et dans le navigateur, sans compte et sans publicité.',
    'og.subtitle': 'Carnet de musculation pour Android',
    'hero.shotAlt':
      'Écran d’accueil de l’appli\u00A0: prochaine séance Bas volume, semaine 5 sur 12, avec six exercices',

    'training.title': 'Ta prochaine série est déjà prête',
    'training.lead':
      'La charge et les répétitions sont remplies. Un appui valide la série, puis le repos démarre.',
    'training.item1': 'La dernière séance s’affiche directement sur l’exercice.',
    'training.item2': 'Le minuteur de repos te prévient aussi quand l’appli est en arrière-plan.',
    'training.item3': 'En superset, l’appli passe d’elle-même d’un exercice à l’autre.',
    'training.item4': 'Elle détecte un record dès que tu valides la série.',
    'training.plates': 'Au-dessus des séries s’affichent les disques par côté.',
    'training.platesHref': 'fr/help/plate-calculator/',
    'training.link': 'Comment se déroule une séance',
    'training.linkHref': 'fr/help/workouts/',
    'training.shotAlt':
      'Séance en cours\u00A0: développé couché avec quatre séries, dont deux faites, et le minuteur de repos en dessous',

    'demo.perSide': 'Par côté\u00A0: {plates}',
    'demo.barOnly': 'La barre seule',

    'prog.title1': 'Un peu plus à chaque fois.',
    'prog.title2': 'Et quand ça ne passe pas\u00A0?',
    'prog.lead':
      'Après chaque développé couché réussi, ces quatre programmes ajoutent 2,5\u00A0kg. Quand tu échoues, chacun réagit à sa façon.',
    'prog.planLabel': 'Programme',
    'prog.sessions': 'Séances',
    'prog.rule.foundation':
      '4×5+ veut dire quatre séries de cinq répétitions, avec autant de reps que possible à la dernière. Deux échecs d’affilée retirent 7,5\u00A0% de la charge.',
    'prog.rule.gzclp':
      'Après un échec, la charge reste la même et tu fais plus de séries avec moins de répétitions\u00A0: d’abord 5×3+, puis 6×2+, puis 10×1+. Si 10×1+ ne passe pas non plus, tu reviens à 5×3+ avec 10\u00A0% de moins.',
    'prog.rule.icf':
      '5×5 veut dire cinq séries de cinq répétitions. Deux échecs d’affilée retirent 10\u00A0% de la charge.',
    'prog.rule.ppl':
      '5×5+ veut dire cinq séries de cinq répétitions, avec autant de reps que possible à la dernière. Il faut trois échecs d’affilée pour retirer 10\u00A0% de la charge.',
    'prog.point.made': 'Séance {n}\u00A0: {weight}, {scheme}, réussie',
    'prog.point.missed': 'Séance {n}\u00A0: {weight}, {scheme}, ratée',
    'prog.point.next': 'Séance {n}\u00A0: {weight}, {scheme}, à venir',
    'prog.success': 'Réussi',
    'prog.fail': 'Raté',
    'prog.reset': 'Recommencer',
    'prog.link': 'Toutes les règles de progression expliquées',
    'prog.linkHref': 'fr/help/progression/',
    'prog.event.start': 'Tu commences avec {weight} et {scheme}.',
    'prog.event.increase': 'Réussi, {step} de plus. La prochaine fois, {weight}.',
    'prog.event.step': 'La charge reste à {weight}. On continue avec {scheme}.',
    'prog.event.hold':
      'La charge reste la même. Si tu échoues encore, elle baisse de {percent}\u00A0%.',
    'prog.event.holdMore':
      'La charge reste la même. Encore {left} échecs d’affilée et elle baisse de {percent}\u00A0%.',
    'prog.event.reset': 'Encore raté\u00A0: {percent}\u00A0% de moins, arrondi vers le bas à {weight}.',
    'prog.event.resetLadder':
      'Encore raté\u00A0: {percent}\u00A0% de moins, arrondi à {weight}, et retour à {scheme}.',
    'prog.fact1':
      'Après la séance, tu vois dans quelle série il t’a manqué des répétitions, et combien.',
    'prog.fact2': 'Sauter un exercice ne compte pas comme un échec.',
    'prog.fact3':
      'GZCLP additionne les répétitions de toutes les séries. Une grosse dernière série compense une série faible.',
    'prog.fact4':
      'Si ton programme n’a pas de règle pour les échecs, c’est toi qui décides de garder ou de baisser la charge.',

    'plans.title': 'Prends un programme tout fait ou crée le tien',
    'plans.lead':
      'Neuf programmes sont signés Páme, dont trois sans barre. Dans l’éditeur, tu choisis toi-même les exercices, les supersets et les semaines de deload.',
    'plans.name1': 'Páme Fondations',
    'plans.name2': 'Páme Construction',
    'plans.name4': 'Páme Sommet',
    'plans.name7': 'Páme À domicile',
    'plans.home7': 'Sans matériel, 3 jours par semaine',
    'plans.level1': 'Débutant, 3 jours par semaine',
    'plans.level2': 'Débutant à intermédiaire, 4 jours par semaine',
    'plans.level4': 'Avancé, 4 jours par semaine',
    'plans.more': 'Aussi inclus\u00A0: GZCLP, nSuns, Ice Cream Fitness, deux programmes PPL et le Dumbbell Stopgap.',
    'plans.link': 'Comparer tous les programmes',
    'plans.linkHref': 'fr/help/plans/',
    'plans.aiTitle': 'Un programme de ton IA',
    'plans.aiText':
      'Páme rédige une consigne pour un assistant IA. Tu colles ensuite la réponse dans l’appli.',
    'plans.aiLink': 'Voir le format des programmes',
    'plans.shotAlt': 'Liste des programmes de l’appli avec le programme actif Páme Construction',

    'analysis.title': 'Suis tes progrès',
    'analysis.lead':
      'Pour chaque exercice, tu vois ton 1RM estimé au fil du temps. S’y ajoutent tes records, un calendrier et le bilan de la semaine.',
    'analysis.muscles':
      'L’appli compte tes séries par muscle, compare la poussée et le tirage et estime quels muscles ont récupéré.',
    'analysis.link': 'Comment lire les statistiques',
    'analysis.linkHref': 'fr/help/statistics/',
    'analysis.statsAlt': 'Statistiques du squat\u00A0: courbe du 1RM estimé sur trois mois',
    'analysis.musclesAlt': 'Séries par groupe musculaire cette semaine et rapport entre poussée et tirage',
    'analysis.note': 'Toutes les captures de l’appli montrent des données d’exemple.',
    'extras.title': 'Autres fonctions',
    'extras.freeTitle': 'Séance libre sans programme',
    'extras.warmupTitle': 'Séries d’échauffement calculées à partir de la charge de travail',
    'extras.cardioTitle': 'Cardio avec durée, distance et allure',
    'extras.figureTitle': 'Figure 3D animée pour plus de 400 exercices',
    'extras.widgetTitle': 'Sept widgets pour l’écran d’accueil',
    'extras.medalTitle': 'Médailles sur quatre niveaux',

    'data.title': 'Ton entraînement reste chez toi',
    'data.lead':
      'Páme enregistre tout sur ton appareil et fonctionne sans Internet. Pas de compte, pas de publicité, pas de suivi.',
    'data.importTitle': 'Changer d’appli',
    'data.importText':
      'Tu importes ton historique de Strong, Hevy, JEFIT, FitNotes ou Boostcamp sous forme de fichier.',
    'data.exportTitle': 'Emporter',
    'data.exportText': 'Une sauvegarde réunit toutes tes données dans un fichier, sur le téléphone ou dans Drive.',
    'data.backupTitle': 'Sauvegarde Android',
    'data.backupText':
      'Si la sauvegarde Android est activée, une copie se trouve dans ton compte Google. Nous n’y avons pas accès.',
    'data.moveLink': 'Reprendre les séances d’une autre appli',
    'data.moveHref': 'fr/help/import-export/',
    'data.privacyLink': 'Lire la politique de confidentialité',

    'faq.title': 'Questions fréquentes',
    'faq.q1': 'Páme est-elle gratuite\u00A0?',
    'faq.a1':
      'Oui. Les séances, les programmes et les sauvegardes sont gratuits. Plus tard, seules des fonctions en plus comme la synchronisation ou une analyse avancée pourraient être payantes.',
    'faq.q2': 'Páme existe-t-elle sur iPhone\u00A0?',
    'faq.a2':
      'Pas pour le moment. Tu peux toutefois ouvrir Páme dans le navigateur. Les séances que tu y notes restent enregistrées uniquement dans ce navigateur.',
    'faq.q3': 'Faut-il Internet à la salle\u00A0?',
    'faq.a3':
      'Non. Dans l’appli Android, les séances, les statistiques et les sauvegardes fonctionnent hors ligne. La version web a besoin d’Internet pour s’ouvrir.',
    'faq.q4': 'Puis-je m’entraîner en livres\u00A0?',
    'faq.a4':
      'Oui. Tu passes en livres, et l’appli calcule aussi avec des disques en livres. Elle affiche les distances en mètres ou en pieds.',
    'faq.q5': 'Quelles langues sont disponibles\u00A0?',
    'faq.a5': 'Allemand, anglais, grec, espagnol, portugais (Brésil) et français.',
    'faq.q6': 'Puis-je récupérer mes séances de Hevy ou Strong\u00A0?',
    'faq.a6': 'Oui. Tu les exportes dans un fichier, puis tu ouvres ce fichier dans Páme. Ça marche aussi avec JEFIT et FitNotes. Pour Boostcamp, tu demandes tes données par e-mail.',
    'faq.q7': 'C’est quoi la surcharge progressive\u00A0?',
    'faq.a7': 'Tu augmentes la charge de travail petit à petit, avec plus de poids, plus de répétitions ou plus de séries. Páme calcule ces étapes selon la règle de ton programme.',

    'download.title': 'Prêt pour la prochaine séance\u00A0?',
    'download.lead': 'Installe Páme, choisis un programme et lance-toi.',

    'footer.privacy': 'Politique de confidentialité',
    'footer.privacyHref': 'fr/privacy/',
    'footer.plan': 'Format des programmes',
    'footer.planHref': 'fr/plan/',
    'footer.compare': 'Comparatif',
    'footer.compareHref': 'fr/compare/',
    'faq.compare': 'Comparer les applis',
    'footer.help': 'Aide',
    'footer.web': 'Version web',
    'footer.note': 'Ce site ne dépose aucun cookie et ne charge aucun traqueur.',
    'footer.trademark': 'Google Play est une marque de Google LLC.',
  },
};

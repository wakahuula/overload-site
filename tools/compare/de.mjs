const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

export default {
  home: 'Páme, zur Startseite',
  help: 'Hilfe',
  compare: 'Vergleich',
  install: 'Bei Google Play installieren',
  sources: 'Quellen',
  date: (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return `${day}. ${MONTHS[month - 1]} ${year}`;
  },
  versus: (name) => `Páme oder ${name}`,
  better: (name) => `Was ${name} besser kann`,
  move: (name) => `Von ${name} umziehen`,
  moveMore:
    'Öffne dann in Páme die Einstellungen, tipp unter <strong>Daten</strong> auf <strong>Importieren</strong> und wähl die Datei. <a href="%home%help/import-export/">Import Schritt für Schritt</a>',
  checked: (name, date) =>
    `Páme ist unsere App. Die Angaben zu ${name} stammen von den Seiten und Store-Einträgen des Anbieters, geprüft am ${date}. Selbst getestet haben wir die App nicht.`,
  prices: 'Die Preise stammen aus dem App Store der USA und sind je nach Land anders.',
  rows: {
    price: 'Preis',
    limits: 'Grenzen der Gratisversion',
    devices: 'Geräte',
    plans: 'Fertige Pläne',
    next: 'Rechnet das nächste Gewicht aus',
    plates: 'Scheibenrechner',
    account: 'Konto',
    export: 'Export',
  },
  cells: {
    pame: {
      price: 'Kostenlos',
      limits: 'Heute keine. Extras wie Synchronisierung könnten später Geld kosten.',
      devices: 'Android, Browser',
      plans: '9 von Páme, 6 bekannte',
      next: 'Ja, nach der Regel deines Plans',
      plates: 'Ja',
      account: 'Nicht nötig',
      export: 'Backup-Datei (.pame), kein CSV',
    },
    strong: {
      price: 'Kostenlos, PRO für {month} im Monat oder {year} im Jahr',
      limits: '{routines} Vorlagen, nicht alle Diagramme',
      devices: 'iPhone, Android, Apple Watch, Wear OS',
      plans: 'Einige Beispielvorlagen',
      next: 'In der Hilfe nicht erwähnt',
      plates: 'Nur mit PRO',
      account: 'Nötig',
      export: 'CSV',
    },
    hevy: {
      price: 'Kostenlos, Pro für {month} im Monat, {year} im Jahr oder einmalig {lifetime}',
      limits: '{routines} Routinen, {exercises} eigene Übungen, {months} Monate Statistik',
      devices: 'iPhone, iPad, Android, Apple Watch, Wear OS, Browser',
      plans: 'Sammlung mit Routinen und Programmen',
      next: 'Nur mit Pro, in Programmen von Hevy Trainer',
      plates: 'Ja',
      account: 'Nötig',
      export: 'CSV',
    },
    fitnotes: {
      price: 'Kostenlos',
      limits: 'Weitere Übungsarten und Einheiten je Übung brauchen die bezahlte Supporter-App',
      devices: 'Android',
      plans: 'Keine erwähnt, Routinen baust du selbst',
      next: 'In der Hilfe nicht erwähnt',
      plates: 'Ja',
      account: 'Nicht nötig',
      export: 'CSV und Backup-Datei',
    },
    boostcamp: {
      price: 'Kostenlos, Pro für {month} im Monat oder {year} im Jahr',
      limits: 'Scheibenrechner {plates}-mal, keine Auto Progression',
      devices: 'iPhone, iPad, Android, Apple Watch, Plan-Editor im Browser',
      plans: 'Über {programs}, darunter {coach} kostenlose von Trainern',
      next: 'Nur mit Pro (Auto Progression)',
      plates: '{plates}-mal kostenlos, mit Pro unbegrenzt',
      account: 'Nötig',
      export: 'Keine Exportfunktion, CSV auf Anfrage per Mail',
    },
  },
  hub: {
    title: 'Páme im Vergleich mit Strong, Hevy, FitNotes und Boostcamp',
    description:
      'Páme, Strong, Hevy, FitNotes und Boostcamp nebeneinander: Preis, Gratis-Grenzen, Geräte, Trainingspläne, Steigerung, Konto und Export.',
    h1: 'Trainings-Apps im Vergleich',
    missing: 'Was Páme nicht hat',
    missingText:
      'Es gibt keine iPhone-App, keine Uhren-App, keine Synchronisierung zwischen Geräten, keine Community und keinen CSV-Export. Brauchst du etwas davon, passt eine andere App aus der Tabelle besser.',
    checked: (date) =>
      `Páme ist unsere App. Die Angaben zu den anderen Apps stammen von den Seiten und Store-Einträgen der Anbieter, geprüft am ${date}. Selbst getestet haben wir sie nicht. Die Links stehen auf den einzelnen Vergleichsseiten.`,
  },
  pages: {
    strong: {
      title: 'Páme oder Strong: zwei Trainings-Apps im Vergleich',
      description:
        'Strong läuft auf iPhone und Uhr und exportiert CSV. Páme ist kostenlos, braucht kein Konto und rechnet dein nächstes Gewicht aus.',
      takePame: 'Páme passt, wenn du ein Android-Handy hast und die App dein nächstes Gewicht ausrechnen soll.',
      takeOther: 'Strong passt, wenn du ein iPhone oder eine Uhr benutzt oder deine Trainings auf mehreren Geräten brauchst.',
      other: [
        'Strong läuft auf iPhone, Apple Watch und Wear OS. Dafür hat Páme keine App.',
        'Über dein Konto sind die Trainings auf allen Geräten gleich. Páme synchronisiert nicht.',
        'Du kannst deine Trainings als CSV für eine Tabelle exportieren. Páme schreibt nur eine eigene Backup-Datei.',
      ],
      pame: [
        'Páme rechnet Gewicht und Wiederholungen fürs nächste Training nach der Regel deines Plans aus. In der Hilfe von Strong haben wir so eine Funktion nicht gefunden.',
        'Du speicherst beliebig viele Pläne. In der Gratisversion von Strong sind es {routines} Vorlagen.',
        'Scheibenrechner und Aufwärmrechner sind kostenlos. Bei Strong gehören beide zu PRO.',
        'Du kannst ohne Konto loslegen.',
      ],
      move: 'Öffne in Strong auf Android die Einstellungen und tipp auf <strong>Export Data</strong>.',
    },
    hevy: {
      title: 'Páme oder Hevy: Gratis-Grenzen, Pläne und Steigerung',
      description:
        'Hevy hat eine Community, Uhren-Apps und eine iPhone-App. Páme rechnet dein nächstes Gewicht kostenlos und ohne Konto aus. Mit Quellen.',
      takePame: 'Páme passt, wenn du nach Plan trainierst und deine Gewichte ohne Abo steigen sollen.',
      takeOther: 'Hevy passt, wenn du dich mit Freunden austauschen willst oder ein iPhone oder eine Uhr benutzt.',
      other: [
        'Du kannst Freunden folgen, ihre Routinen kopieren und dich in Ranglisten vergleichen. Páme hat keine Community.',
        'Hevy läuft auf iPhone, iPad, Apple Watch und Wear OS. Dafür hat Páme keine App.',
        'Deine Trainings liegen in deinem Konto, du siehst sie also auf jedem Gerät.',
        'Trainings und Körpermaße lassen sich als CSV exportieren.',
      ],
      pame: [
        'Páme rechnet dein nächstes Gewicht kostenlos aus, auch in eigenen Plänen. Hevy macht das nur in Programmen von Hevy Trainer, und der gehört zu Pro.',
        'Du speicherst beliebig viele Pläne und eigene Übungen. In der Gratisversion von Hevy sind es {routines} Routinen und {exercises} eigene Übungen.',
        'Die Statistik reicht bis zu deinem ersten Training zurück. Die Gratisversion von Hevy zeigt {months} Monate.',
        'Du kannst ohne Konto loslegen.',
      ],
      move: 'Öffne in Hevy das <strong>Profil</strong>, dann die Einstellungen (<strong>Settings</strong>), <strong>Export &amp; Import Data</strong>, <strong>Export Data</strong> und <strong>Export Workouts</strong>.',
    },
    fitnotes: {
      title: 'Páme oder FitNotes: zwei Gratis-Apps für Android',
      description:
        'Beide sind kostenlos, ohne Werbung und ohne Konto. FitNotes exportiert CSV, Páme bringt Pläne mit und rechnet dein nächstes Gewicht aus.',
      takePame: 'Páme passt, wenn du einen Plan willst, der dir das Gewicht fürs nächste Training nennt.',
      takeOther: 'FitNotes passt, wenn du selbst planst und ein schlichtes Trainingstagebuch suchst.',
      other: [
        'Du kannst deine Trainings als CSV für eine Tabelle exportieren. Páme schreibt nur eine eigene Backup-Datei.',
        'FitNotes kann nach jedem Training ein Backup in Google Drive ablegen. In Páme erstellst du die Backup-Datei selbst oder nutzt die Android-Sicherung.',
        'Es gibt eigene Rechner für dein Maximum (1RM) und für Sätze nach Prozent.',
      ],
      pame: [
        'Páme rechnet Gewicht und Wiederholungen fürs nächste Training nach der Regel deines Plans aus. In der Hilfe von FitNotes haben wir so eine Funktion nicht gefunden.',
        '15 Pläne sind dabei, darunter drei von uns ohne Langhantel. In FitNotes baust du deine Routinen selbst.',
        'Eine animierte 3D-Figur zeigt dir die Ausführung von über 400 Übungen.',
        'Páme läuft auch im Browser. Die Trainings dort sind von denen auf dem Handy getrennt.',
      ],
      move: 'Öffne in FitNotes die Einstellungen und tipp auf <strong>Spreadsheet Export</strong>. Wähl deine Trainingsdaten und speicher die CSV-Datei.',
    },
    boostcamp: {
      title: 'Páme oder Boostcamp: Pläne und Steigerung im Vergleich',
      description:
        'Boostcamp hat über 14.000 Programme. Páme hat 15 und rechnet dein nächstes Gewicht kostenlos und ohne Konto aus. Preise und Grenzen.',
      takePame: 'Páme passt, wenn dir eine kleine Auswahl an Plänen reicht und die Steigerung nichts kosten soll.',
      takeOther: 'Boostcamp passt, wenn du aus vielen Programmen wählen willst, auch aus solchen von Trainern.',
      other: [
        'Die Sammlung hat über {programs} Programme, {coach} Programme von Trainern sind kostenlos. Páme hat 15 Pläne.',
        'Boostcamp läuft auf iPhone, iPad und Apple Watch. Dafür hat Páme keine App.',
        'Du kannst Programme am Computer bauen und am Handy danach trainieren. In Páme überträgst du einen Plan als Datei.',
      ],
      pame: [
        'Páme rechnet dein nächstes Gewicht kostenlos aus. Bei Boostcamp gehört Auto Progression zu Pro.',
        'Den Scheibenrechner nutzt du ohne Grenze. In der Gratisversion von Boostcamp geht das {plates}-mal.',
        'Du kannst ohne Konto loslegen.',
        'Die App gibt es in sechs Sprachen, auch auf Deutsch. Für Boostcamp nennt der App Store nur Englisch.',
      ],
      move: 'Boostcamp hat keine Exportfunktion. Du kannst deine Daten per Mail anfordern, so haben wir unsere bekommen. Du erhältst eine CSV-Datei, die nur die Trainings enthält. Die inoffizielle Browser-Erweiterung „Boostcamp Exporter“ gibt dir eine JSON-Datei, in der auch der laufende Plan und die Aufwärmsätze stehen.',
    },
  },
  gzclp: {
    title: 'GZCLP: Sätze, Stufen und was bei Fehlversuchen passiert',
    description:
      'So funktioniert GZCLP: T1, T2 und T3, vier Einheiten im Wechsel, wann das Gewicht steigt und welche Stufe nach einem Fehlversuch kommt.',
    h1: 'GZCLP erklärt',
    body: [
      'GZCLP ist ein Anfängerprogramm von Cody LeFever. Jede Einheit hat eine schwere Übung (T1), eine mit mittlerem Gewicht (T2) und eine leichte (T3).',
      '# Sätze und Wiederholungen',
      [
        ['Stufe', 'T1', 'T2', 'T3'],
        ['1', '5×3+', '3×10', '3×15+'],
        ['2', '6×2+', '3×8', 'keine'],
        ['3', '10×1+', '3×6', 'keine'],
      ],
      '5×3 heißt fünf Sätze mit drei Wiederholungen. Beim Pluszeichen machst du im letzten Satz so viele saubere Wiederholungen, wie du schaffst.',
      '# Die vier Einheiten',
      [
        ['Einheit', 'T1', 'T2', 'T3'],
        ['A1', 'Kniebeuge', 'Bankdrücken', 'Latzug'],
        ['B1', 'Schulterdrücken', 'Kreuzheben', 'Kurzhantelrudern'],
        ['A2', 'Bankdrücken', 'Kniebeuge', 'Latzug'],
        ['B2', 'Kreuzheben', 'Schulterdrücken', 'Kurzhantelrudern'],
      ],
      'Bei drei Tagen machst du in der ersten Woche A1, B1 und A2, in der zweiten geht es mit B2 weiter. Bei vier Tagen kommt jede Einheit einmal pro Woche dran.',
      '# Wann das Gewicht steigt',
      'Schaffst du bei T1 oder T2 alle Wiederholungen, kommen beim nächsten Mal 2,5 kg dazu, bei Kniebeuge und Kreuzheben 5 kg. Bei T3 steigt das Gewicht, sobald du im letzten Satz 25 Wiederholungen schaffst.',
      '# Wenn Wiederholungen fehlen',
      'Das Gewicht bleibt, und du gehst zur nächsten Stufe. Bei der Kniebeuge als T1 sieht das in Páme so aus:',
      [
        ['Gewicht', 'Stufe', 'Ergebnis', 'Nächstes Mal'],
        ['100 kg', '5×3+', 'geschafft', '105 kg, 5×3+'],
        ['105 kg', '5×3+', 'nicht geschafft', '105 kg, 6×2+'],
        ['105 kg', '6×2+', 'nicht geschafft', '105 kg, 10×1+'],
        ['105 kg', '10×1+', 'nicht geschafft', '95 kg, 5×3+'],
      ],
      'Bei T2 gehst du nach einem Fehlversuch mit 3×6 zurück auf 3×10. Páme nimmt dafür dein letztes Gewicht mit 3×10 und legt 5 kg drauf, bei Kniebeuge und Kreuzheben 7,5 kg.',
      'Deinen eigenen Verlauf kannst du in der <a href="%home%#progression">Demo auf der Startseite</a> durchspielen.',
      '# GZCLP in Páme',
      'Páme hat GZCLP für drei und für vier Tage. Die Startgewichte trägst du im ersten Training ein. Danach erhöht die App das Gewicht, wechselt nach einem Fehlversuch die Stufe und zeigt die Scheiben pro Seite.',
      'Zwei Dinge weichen vom Original ab. Páme zählt die Wiederholungen aller Sätze zusammen, ein starker letzter Satz gleicht also einen schwachen aus. Und nach einem Fehlversuch bei 10×1+ testest du bei Cody LeFever dein neues Maximum für fünf Wiederholungen und fängst mit 85 % davon wieder an. Páme lässt den Test weg und nimmt 10 % vom Gewicht. Der Plan in der App ist eine inoffizielle Umsetzung.',
      'Liftosaur, selbst eine Trainings-App, hat GZCLP im November 2026 in 19 Apps ausprobiert. Drei davon wechselten nach einem Fehlversuch von allein die Stufe. Páme war nicht im Test, macht das aber auch.',
      'Weitere Programme: <a href="%home%nsuns/">nSuns LP</a> und <a href="%home%ppl/">PPL</a>',
      '<a href="%home%help/plans/">Alle Pläne in Páme</a>',
    ],
  },
};

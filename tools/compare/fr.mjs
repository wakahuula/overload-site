const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const of = (name) => (/^[AEIOU]/.test(name) ? `d’${name}` : `de ${name}`);

export default {
  home: 'Páme, retour à l’accueil',
  help: 'Aide',
  compare: 'Comparatif',
  install: 'Installer sur Google Play',
  sources: 'Sources',
  date: (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return `${day === 1 ? '1er' : day} ${MONTHS[month - 1]} ${year}`;
  },
  versus: (name) => `Páme ou ${name}`,
  better: (name) => `Ce que ${name} fait mieux`,
  move: (name) => `Venir ${of(name)}`,
  moveMore:
    'Ouvre ensuite les réglages de Páme, touche <strong>Importer</strong> sous <strong>Données</strong> et choisis le fichier. <a href="%home%help/import-export/">L’import étape par étape</a>',
  checked: (name, date) =>
    `Páme est notre appli. Les informations sur ${name} viennent de ses propres pages et de ses fiches dans les stores, consultées le ${date}. Nous n’avons pas testé l’appli nous-mêmes.`,
  prices: 'Les prix sont ceux de l’App Store américain et varient selon le pays.',
  rows: {
    price: 'Prix',
    limits: 'Limites de la version gratuite',
    devices: 'Appareils',
    plans: 'Programmes prêts à l’emploi',
    next: 'Calcule ta prochaine charge',
    plates: 'Calculateur de disques',
    account: 'Compte',
    export: 'Export',
  },
  cells: {
    pame: {
      price: 'Gratuit',
      limits: 'Aucune aujourd’hui. Des extras comme la synchronisation pourraient devenir payants.',
      devices: 'Android, navigateur',
      plans: '9 de Páme et 6 connus',
      next: 'Oui, selon la règle de ton programme',
      plates: 'Oui',
      account: 'Pas nécessaire',
      export: 'Fichier de sauvegarde (.pame), pas de CSV',
    },
    strong: {
      price: 'Gratuit, PRO à {month} par mois ou {year} par an',
      limits: '{routines} modèles de séance, pas tous les graphiques',
      devices: 'iPhone, Android, Apple Watch, Wear OS',
      plans: 'Quelques modèles d’exemple',
      next: 'Son aide n’en parle pas',
      plates: 'Seulement avec PRO',
      account: 'Obligatoire',
      export: 'CSV',
    },
    hevy: {
      price: 'Gratuit, Pro à {month} par mois, {year} par an ou {lifetime} en une fois',
      limits: '{routines} routines, {exercises} exercices personnels, {months} mois de statistiques',
      devices: 'iPhone, iPad, Android, Apple Watch, Wear OS, navigateur',
      plans: 'Bibliothèque de routines et de programmes',
      next: 'Seulement avec Pro, dans les programmes de Hevy Trainer',
      plates: 'Oui',
      account: 'Obligatoire',
      export: 'CSV',
    },
    fitnotes: {
      price: 'Gratuit',
      limits: 'D’autres types d’exercices et l’unité par exercice demandent l’appli payante Supporter',
      devices: 'Android',
      plans: 'Aucun mentionné, tu crées tes routines',
      next: 'Son aide n’en parle pas',
      plates: 'Oui',
      account: 'Pas nécessaire',
      export: 'CSV et fichier de sauvegarde',
    },
    boostcamp: {
      price: 'Gratuit, Pro à {month} par mois ou {year} par an',
      limits: '{plates} utilisations du calculateur de disques, pas d’Auto Progression',
      devices: 'iPhone, iPad, Android, Apple Watch, éditeur de programmes dans le navigateur',
      plans: 'Plus de {programs}, dont {coach} gratuits écrits par des coachs',
      next: 'Seulement avec Pro (Auto Progression)',
      plates: '{plates} utilisations gratuites, illimité avec Pro',
      account: 'Obligatoire',
      export: 'Pas de fonction d’export, CSV par e-mail sur demande',
    },
  },
  hub: {
    title: 'Páme face à Strong, Hevy, FitNotes et Boostcamp',
    description:
      'Páme, Strong, Hevy, FitNotes et Boostcamp côte à côte\u00A0: prix, limites gratuites, appareils, programmes, progression, compte, export.',
    h1: 'Comparatif d’applis de musculation',
    missing: 'Ce que Páme n’a pas',
    missingText:
      'Il n’y a pas d’appli pour iPhone ni pour montre, pas de synchronisation entre appareils, pas de communauté et pas d’export CSV. Si tu as besoin de l’un d’eux, une autre appli du tableau te conviendra mieux.',
    checked: (date) =>
      `Páme est notre appli. Les informations sur les autres viennent de leurs propres pages et de leurs fiches dans les stores, consultées le ${date}. Nous ne les avons pas testées nous-mêmes. Les liens sont sur chaque page de comparaison.`,
  },
  pages: {
    strong: {
      title: 'Páme ou Strong\u00A0: deux applis de musculation comparées',
      description:
        'Strong existe sur iPhone et montre et exporte en CSV. Páme est gratuit, sans compte, et calcule ta prochaine charge. Prix et limites.',
      takePame: 'Páme te convient si tu t’entraînes avec un téléphone Android et veux que l’appli calcule ta prochaine charge.',
      takeOther: 'Strong te convient si tu utilises un iPhone ou une montre, ou si tu veux tes séances sur plusieurs appareils.',
      other: [
        'Strong existe sur iPhone, Apple Watch et Wear OS. Páme n’a d’appli pour aucun d’eux.',
        'Ton compte synchronise les séances entre tes appareils. Páme ne synchronise pas.',
        'Tes séances s’exportent en CSV pour un tableur. Páme ne crée que son propre fichier de sauvegarde.',
      ],
      pame: [
        'Páme calcule la charge et les répétitions de la prochaine séance avec la règle de ton programme. Nous n’avons pas trouvé cette fonction dans l’aide de Strong.',
        'Tu enregistres autant de programmes que tu veux. La version gratuite de Strong s’arrête à {routines} modèles de séance.',
        'Le calculateur de disques et celui d’échauffement sont gratuits. Chez Strong, les deux font partie de PRO.',
        'Tu commences sans créer de compte.',
      ],
      move: 'Dans Strong sur Android, ouvre les réglages et touche <strong>Export Data</strong>.',
    },
    hevy: {
      title: 'Páme ou Hevy\u00A0: limites, programmes et progression',
      description:
        'Hevy a une communauté et des applis pour montre et iPhone. Páme calcule ta prochaine charge gratuitement et sans compte. Avec sources.',
      takePame: 'Páme te convient si tu suis un programme et veux augmenter tes charges sans abonnement.',
      takeOther: 'Hevy te convient si tu veux partager tes séances avec des amis, ou si tu utilises un iPhone ou une montre.',
      other: [
        'Tu peux suivre tes amis, copier leurs routines et te comparer dans des classements. Páme n’a pas de communauté.',
        'Hevy existe sur iPhone, iPad, Apple Watch et Wear OS. Páme n’a d’appli pour aucun d’eux.',
        'Tes séances sont enregistrées dans ton compte, tu les retrouves donc sur chaque appareil.',
        'Les séances et les mensurations s’exportent en CSV.',
      ],
      pame: [
        'Páme calcule ta prochaine charge gratuitement, même dans tes propres programmes. Hevy ne le fait que dans les programmes de Hevy Trainer, qui fait partie de Pro.',
        'Tu enregistres autant de programmes et d’exercices personnels que tu veux. La version gratuite de Hevy s’arrête à {routines} routines et {exercises} exercices personnels.',
        'Les statistiques remontent à ta première séance. La version gratuite de Hevy affiche {months} mois.',
        'Tu commences sans créer de compte.',
      ],
      move: 'Dans Hevy, ouvre <strong>Profile</strong>, puis <strong>Settings</strong>, <strong>Export &amp; Import Data</strong>, <strong>Export Data</strong> et <strong>Export Workouts</strong>.',
    },
    fitnotes: {
      title: 'Páme ou FitNotes\u00A0: deux applis gratuites pour Android',
      description:
        'Les deux sont gratuites, sans pub et sans compte. FitNotes exporte en CSV, Páme a des programmes et calcule ta prochaine charge.',
      takePame: 'Páme te convient si tu veux un programme qui te donne la charge de la prochaine séance.',
      takeOther: 'FitNotes te convient si tu planifies toi-même et cherches un carnet simple.',
      other: [
        'Tes séances s’exportent en CSV pour un tableur. Páme ne crée que son propre fichier de sauvegarde.',
        'FitNotes peut enregistrer une sauvegarde dans Google Drive après chaque séance. Dans Páme, tu la crées toi-même ou tu utilises la sauvegarde Android.',
        'Il y a des calculateurs à part pour ton maximum (1RM) et pour les séries en pourcentage.',
      ],
      pame: [
        'Páme calcule la charge et les répétitions de la prochaine séance avec la règle de ton programme. Nous n’avons pas trouvé cette fonction dans l’aide de FitNotes.',
        'Il y a 15 programmes, et trois des nôtres se font sans barre. Dans FitNotes, tu crées tes routines toi-même.',
        'Une figurine 3D animée montre l’exécution de plus de 400 exercices.',
        'Páme marche aussi dans le navigateur. Les séances y sont séparées de celles du téléphone.',
      ],
      move: 'Dans FitNotes, ouvre les réglages et touche <strong>Spreadsheet Export</strong>. Choisis tes données d’entraînement et enregistre le fichier CSV.',
    },
    boostcamp: {
      title: 'Páme ou Boostcamp\u00A0: programmes et progression',
      description:
        'Boostcamp a plus de 14\u00A0000 programmes. Páme en a 15 et calcule ta prochaine charge gratuitement et sans compte. Prix et limites.',
      takePame: 'Páme te convient si quelques programmes te suffisent et si tu veux une progression automatique gratuite.',
      takeOther: 'Boostcamp te convient si tu veux choisir parmi beaucoup de programmes, y compris ceux de coachs.',
      other: [
        'La bibliothèque compte plus de {programs} programmes, et {coach} programmes de coachs sont gratuits. Páme en a 15.',
        'Boostcamp existe sur iPhone, iPad et Apple Watch. Páme n’a d’appli pour aucun d’eux.',
        'Tu peux créer un programme sur ordinateur et le suivre sur ton téléphone. Dans Páme, tu passes un programme d’un appareil à l’autre sous forme de fichier.',
      ],
      pame: [
        'Páme calcule ta prochaine charge gratuitement. Chez Boostcamp, Auto Progression fait partie de Pro.',
        'Le calculateur de disques n’a pas de limite. La version gratuite de Boostcamp comprend {plates} utilisations.',
        'Tu commences sans créer de compte.',
        'L’appli existe en six langues, dont le français. Pour Boostcamp, l’App Store n’indique que l’anglais.',
      ],
      move: 'Boostcamp n’a pas de fonction d’export. Tu peux demander tes données par e-mail, c’est ainsi que nous avons eu les nôtres. Tu reçois un fichier CSV qui ne contient que les séances. L’extension de navigateur non officielle «\u00A0Boostcamp Exporter\u00A0» te donne un fichier JSON avec aussi ton programme en cours et tes séries d’échauffement.',
    },
  },
  gzclp: {
    title: 'GZCLP\u00A0: séries, paliers et que faire en cas d’échec',
    description:
      'Comment marche GZCLP\u00A0: T1, T2 et T3, quatre séances en alternance, quand la charge monte et quel palier suit un échec.',
    h1: 'GZCLP expliqué',
    body: [
      'GZCLP est un programme pour débutants de Cody LeFever. Chaque séance a un exercice lourd (T1), un exercice à charge moyenne (T2) et un exercice léger (T3).',
      '# Séries et répétitions',
      [
        ['Palier', 'T1', 'T2', 'T3'],
        ['1', '5×3+', '3×10', '3×15+'],
        ['2', '6×2+', '3×8', 'aucun'],
        ['3', '10×1+', '3×6', 'aucun'],
      ],
      '5×3 signifie cinq séries de trois répétitions. Le signe plus veut dire qu’à la dernière série, tu fais autant de répétitions propres que possible.',
      '# Les quatre séances',
      [
        ['Séance', 'T1', 'T2', 'T3'],
        ['A1', 'Squat', 'Développé couché', 'Tirage vertical'],
        ['B1', 'Développé militaire', 'Soulevé de terre', 'Rowing aux haltères'],
        ['A2', 'Développé couché', 'Squat', 'Tirage vertical'],
        ['B2', 'Soulevé de terre', 'Développé militaire', 'Rowing aux haltères'],
      ],
      'Avec trois jours par semaine, tu fais A1, B1 et A2 la première semaine et tu continues avec B2 la deuxième. Avec quatre jours, tu fais chaque séance une fois par semaine.',
      '# Quand la charge monte',
      'Si tu fais toutes les répétitions en T1 ou T2, tu ajoutes la fois suivante 2,5 kg au développé couché et au développé militaire, et 5 kg au squat et au soulevé de terre. En T3, la charge monte dès que tu atteins 25 répétitions à la dernière série.',
      '# Quand il manque des répétitions',
      'Tu gardes la charge et passes au palier suivant. Dans Páme, avec le squat en T1, cela donne\u00A0:',
      [
        ['Charge', 'Palier', 'Résultat', 'La prochaine fois'],
        ['100 kg', '5×3+', 'réussi', '105 kg, 5×3+'],
        ['105 kg', '5×3+', 'échec', '105 kg, 6×2+'],
        ['105 kg', '6×2+', 'échec', '105 kg, 10×1+'],
        ['105 kg', '10×1+', 'échec', '95 kg, 5×3+'],
      ],
      'En T2, après un échec à 3×6, tu reviens à 3×10. Páme prend ta dernière charge de 3×10 et ajoute 5 kg, ou 7,5 kg au squat et au soulevé de terre.',
      'Tu peux simuler tes propres réussites et échecs dans la <a href="%home%#progression">démo de la page d’accueil</a>.',
      '# GZCLP dans Páme',
      'Páme propose GZCLP sur trois et sur quatre jours. Tu saisis tes charges de départ à la première séance. Ensuite, l’appli augmente la charge, change de palier après un échec et affiche les disques de chaque côté.',
      'Deux points diffèrent de l’original. Páme additionne les répétitions de toutes les séries, donc une dernière série forte rattrape une série faible. Et après un échec à 10×1+, Cody LeFever fait tester un nouveau maximum sur cinq répétitions et repartir à 85\u00A0% de celui-ci. Páme saute le test et retire 10\u00A0%. Le programme de l’appli est une version non officielle.',
      'En novembre 2026, Liftosaur, lui-même une appli de musculation, a essayé GZCLP dans 19 applis. Trois d’entre elles changeaient de palier toutes seules après une série ratée. Páme ne faisait pas partie du test, mais le fait aussi.',
      'Autres programmes&nbsp;: <a href="%home%nsuns/">nSuns LP</a> et <a href="%home%ppl/">PPL</a>',
      '<a href="%home%help/plans/">Tous les programmes de Páme</a>',
    ],
  },
};

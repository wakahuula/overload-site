const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default {
  home: 'Páme, to the home page',
  help: 'Help',
  compare: 'Compare',
  install: 'Get it on Google Play',
  sources: 'Sources',
  date: (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return `${MONTHS[month - 1]} ${day}, ${year}`;
  },
  versus: (name) => `Páme or ${name}`,
  better: (name) => `What ${name} does better`,
  move: (name) => `Moving from ${name}`,
  moveMore:
    'Then open the settings in Páme, tap <strong>Import</strong> under <strong>Data</strong> and choose the file. <a href="%home%help/import-export/">Import step by step</a>',
  checked: (name, date) =>
    `We make Páme. What we say about ${name} comes from its own pages and store listings, checked on ${date}. We did not test the app ourselves.`,
  prices: 'Prices are from the US App Store and vary by country.',
  rows: {
    price: 'Price',
    limits: 'Limits of the free version',
    devices: 'Devices',
    plans: 'Ready-made plans',
    next: 'Works out your next weight',
    plates: 'Plate calculator',
    account: 'Account',
    export: 'Export',
  },
  cells: {
    pame: {
      price: 'Free',
      limits: 'None today. Extras such as sync might cost money later.',
      devices: 'Android, browser',
      plans: '9 by Páme, 6 well-known ones',
      next: 'Yes, by the rule of your plan',
      plates: 'Yes',
      account: 'Not needed',
      export: 'Backup file (.pame), no CSV',
    },
    strong: {
      price: 'Free, PRO for {month} a month or {year} a year',
      limits: '{routines} templates, not all charts',
      devices: 'iPhone, Android, Apple Watch, Wear OS',
      plans: 'A few sample templates',
      next: 'Not mentioned in its help',
      plates: 'PRO only',
      account: 'Required',
      export: 'CSV',
    },
    hevy: {
      price: 'Free, Pro for {month} a month, {year} a year or {lifetime} once',
      limits: '{routines} routines, {exercises} custom exercises, {months} months of statistics',
      devices: 'iPhone, iPad, Android, Apple Watch, Wear OS, browser',
      plans: 'Library of routines and programs',
      next: 'Pro only, in Hevy Trainer programs',
      plates: 'Yes',
      account: 'Required',
      export: 'CSV',
    },
    fitnotes: {
      price: 'Free',
      limits: 'Extra exercise types and units per exercise need the paid Supporter app',
      devices: 'Android',
      plans: 'None mentioned, you build your own routines',
      next: 'Not mentioned in its help',
      plates: 'Yes',
      account: 'Not needed',
      export: 'CSV and backup file',
    },
    boostcamp: {
      price: 'Free, Pro for {month} a month or {year} a year',
      limits: '{plates} uses of the plate calculator, no Auto Progression',
      devices: 'iPhone, iPad, Android, Apple Watch, program builder in the browser',
      plans: 'Over {programs}, {coach} of them free programs by coaches',
      next: 'Pro only (Auto Progression)',
      plates: '{plates} uses free, unlimited with Pro',
      account: 'Required',
      export: 'No export function, CSV by email on request',
    },
  },
  hub: {
    title: 'Páme compared with Strong, Hevy, FitNotes and Boostcamp',
    description:
      'Páme, Strong, Hevy, FitNotes and Boostcamp side by side: price, free limits, devices, training plans, progression, account and export.',
    h1: 'Workout trackers compared',
    missing: 'What Páme does not have',
    missingText:
      'There is no iPhone app, no watch app, no sync between devices, no community and no CSV export. If you need one of these, another app in the table suits you better.',
    checked: (date) =>
      `We make Páme. What we say about the other apps comes from their own pages and store listings, checked on ${date}. We did not test them ourselves. The links are on each comparison page.`,
  },
  pages: {
    strong: {
      title: 'Páme or Strong: two workout trackers compared',
      description:
        'Strong runs on iPhone and watches and exports CSV. Páme is free, needs no account and works out your next weight. Prices and limits compared.',
      takePame: 'Páme suits you if you train with an Android phone and want the app to work out your next weight.',
      takeOther: 'Strong suits you if you use an iPhone or a watch, or want your workouts on several devices.',
      other: [
        'It runs on iPhone, Apple Watch and Wear OS. Páme has no app for any of them.',
        'Your account keeps workouts in sync between devices. Páme has no sync.',
        'It exports your workouts as CSV for a spreadsheet. Páme only writes its own backup file.',
      ],
      pame: [
        'It works out weight and reps for the next session from the rule of your plan. We found no such feature in the help for Strong.',
        'You can save as many plans as you like. The free version of Strong stops at {routines} templates.',
        'The plate calculator and the warm-up calculator are free. In Strong both are part of PRO.',
        'You can start without an account.',
      ],
      move: 'In Strong on Android, open the settings and tap <strong>Export Data</strong>.',
    },
    hevy: {
      title: 'Páme or Hevy: free limits, plans and progression',
      description:
        'Hevy has a community, watch apps and an iPhone app. Páme works out your next weight for free and needs no account. Compared with sources.',
      takePame: 'Páme suits you if you follow a plan and want it to raise your weights without a subscription.',
      takeOther: 'Hevy suits you if you want to train with friends, or use an iPhone or a watch.',
      other: [
        'You can follow friends, copy their routines and compare yourself on leaderboards. Páme has no community.',
        'It runs on iPhone, iPad, Apple Watch and Wear OS. Páme has no app for any of them.',
        'Your workouts are stored in your account, so you see them on every device.',
        'It exports workouts and measurements as CSV.',
      ],
      pame: [
        'It works out your next weight for free, in your own plans too. Hevy does this only in programs made by Hevy Trainer, which is part of Pro.',
        'You can save as many plans and custom exercises as you like. The free version of Hevy stops at {routines} routines and {exercises} custom exercises.',
        'Statistics reach back to your first workout. The free version of Hevy shows {months} months.',
        'You can start without an account.',
      ],
      move: 'In Hevy, open <strong>Profile</strong>, then <strong>Settings</strong>, <strong>Export &amp; Import Data</strong>, <strong>Export Data</strong> and <strong>Export Workouts</strong>.',
    },
    fitnotes: {
      title: 'Páme or FitNotes: two free gym logs for Android',
      description:
        'Both are free, without ads and without an account. FitNotes exports CSV, Páme brings training plans and works out your next weight.',
      takePame: 'Páme suits you if you want a training plan that tells you the weight for the next session.',
      takeOther: 'FitNotes suits you if you do your own planning and want a plain log.',
      other: [
        'It exports your workouts as CSV for a spreadsheet. Páme only writes its own backup file.',
        'It can save a backup to Google Drive after every workout. In Páme you create the backup file yourself or rely on Android backup.',
        'It has calculators for your one-rep max and for sets by percentage that you can use on their own.',
      ],
      pame: [
        'It works out weight and reps for the next session from the rule of your plan. We found no such feature in the help for FitNotes.',
        'It comes with 15 plans, and three of our own need no barbell. In FitNotes you build your routines yourself.',
        'An animated 3D figure shows you how to do over 400 exercises.',
        'It also runs in the browser, where it stores workouts separately from your phone.',
      ],
      move: 'In FitNotes, open the settings and tap <strong>Spreadsheet Export</strong>. Choose your workout data and save the CSV file.',
    },
    boostcamp: {
      title: 'Páme or Boostcamp: programs and progression compared',
      description:
        'Boostcamp has over 14,000 programs. Páme has 15 and works out your next weight for free, without an account. Prices and limits compared.',
      takePame: 'Páme suits you if a small choice of plans is enough and you want automatic progression for free.',
      takeOther: 'Boostcamp suits you if you want to pick from many programs, including ones written by coaches.',
      other: [
        'Its library has over {programs} programs, and {coach} programs by coaches are free. Páme has 15 plans.',
        'It runs on iPhone, iPad and Apple Watch. Páme has no app for any of them.',
        'You can build programs on a computer and train with them on your phone. In Páme you move a plan between devices as a file.',
      ],
      pame: [
        'It works out your next weight for free. Boostcamp offers Auto Progression as part of Pro.',
        'The plate calculator has no limit. The free version of Boostcamp includes {plates} uses.',
        'You can start without an account.',
        'The app comes in six languages. The App Store lists only English for Boostcamp.',
      ],
      move: 'Boostcamp has no export function. You can ask for your data by email, which is how we got ours. You receive a CSV file that contains only the workouts. The unofficial browser extension “Boostcamp Exporter” gives you a JSON file that also has your current plan and your warm-up sets.',
    },
  },
  gzclp: {
    title: 'GZCLP: sets, reps, stages and what to do when you miss',
    description:
      'How GZCLP works: T1, T2 and T3, four workouts in rotation, when the weight goes up and which stage comes after a missed set.',
    h1: 'GZCLP explained',
    body: [
      'GZCLP is a beginner program by Cody LeFever. Every workout has one heavy lift (T1), one lift with medium weight (T2) and one light exercise (T3).',
      '# Sets and reps',
      [
        ['Stage', 'T1', 'T2', 'T3'],
        ['1', '5×3+', '3×10', '3×15+'],
        ['2', '6×2+', '3×8', 'none'],
        ['3', '10×1+', '3×6', 'none'],
      ],
      '5×3 means five sets of three reps. The plus sign means that you do as many clean reps as you can in the last set.',
      '# The four workouts',
      [
        ['Workout', 'T1', 'T2', 'T3'],
        ['A1', 'Squat', 'Bench press', 'Lat pulldown'],
        ['B1', 'Overhead press', 'Deadlift', 'Dumbbell row'],
        ['A2', 'Bench press', 'Squat', 'Lat pulldown'],
        ['B2', 'Deadlift', 'Overhead press', 'Dumbbell row'],
      ],
      'With three days a week you do A1, B1 and A2 in the first week and continue with B2 in the second. With four days you do each workout once a week.',
      '# When the weight goes up',
      'If you get all reps in T1 or T2, you add 2.5 kg to the bench press and overhead press next time, and 5 kg to the squat and deadlift. In T3 the weight goes up once you manage 25 reps in the last set.',
      '# When you miss reps',
      'You keep the weight and move to the next stage. This is how it looks for the squat as T1 in Páme:',
      [
        ['Weight', 'Stage', 'Result', 'Next time'],
        ['100 kg', '5×3+', 'done', '105 kg, 5×3+'],
        ['105 kg', '5×3+', 'missed', '105 kg, 6×2+'],
        ['105 kg', '6×2+', 'missed', '105 kg, 10×1+'],
        ['105 kg', '10×1+', 'missed', '95 kg, 5×3+'],
      ],
      'In T2, a miss at 3×6 takes you back to 3×10. Páme uses your last 3×10 weight and adds 5 kg, or 7.5 kg for the squat and deadlift.',
      'You can play through your own run of hits and misses in the <a href="%home%#progression">demo on the home page</a>.',
      '# GZCLP in Páme',
      'Páme has GZCLP for three and for four days. You enter your starting weights in the first workout. After that the app raises the weight, changes the stage after a miss and shows the plates for each side.',
      'Two things differ from the original. Páme counts the reps of all sets together, so a strong last set makes up for a weak one. And after a miss at 10×1+, Cody LeFever has you test a new five-rep max and restart with 85% of it. Páme skips the test and takes 10% off. The plan in the app is an unofficial version.',
      'In November 2026 Liftosaur, itself a workout app, tried GZCLP in 19 apps. Three of them changed the stage by themselves after a missed set. Páme was not part of that test, but does this too.',
      'More programs: <a href="%home%nsuns/">nSuns LP</a> and <a href="%home%ppl/">PPL</a>',
      '<a href="%home%help/plans/">All plans in Páme</a>',
    ],
  },
};

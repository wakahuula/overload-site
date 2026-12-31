/**
 * Macht die App-Bilder und die Vorschaubilder für geteilte Links, je Sprache:
 * `images/<ansicht>-<sprache>-<farbschema>.webp` und `images/og-<sprache>.jpg`.
 * Die Webversion der App bekommt dafür Beispieldaten und wird im Browser fotografiert.
 *
 *   (im Repo der App)  npx expo export --platform web --output-dir /tmp/pame-web
 *   npm install --no-save playwright && npx playwright install chromium
 *   node tools/app-images.mjs /tmp/pame-web el        # ohne Sprache: alle
 *
 * Beschriftungen kommen hier nicht vor, sonst müsste jede neue Sprache auch hier hinein.
 */

import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { LANGS, content } from '../scripts/content.js';

const SITE_ROOT = fileURLToPath(new URL('../', import.meta.url));
const IMAGES = join(SITE_ROOT, 'images');
const ORIGIN = 'http://localhost:4174';
const PHONE = { width: 390, height: 844 };

/* ------------------------------------------------------------ Beispieldaten */

const PLAN_ID = 'pame-aufbau';
/** Der Freitag der 13. Trainingswoche: Tag 4 steht an, die drei davor sind geschafft. */
const TODAY = new Date('2026-12-18T08:40:00Z');
/** Der Montag derselben Woche: Tag 1 mit Bankdrücken läuft. Vor 15:30 Uhr UTC, sonst gälte er schon als trainiert. */
const BENCH_DAY = new Date('2026-12-14T15:20:00Z');
const FIRST_MONDAY = Date.UTC(2026, 8, 21, 15, 30);
const TRAINING_DAYS = [0, 1, 3, 4];
const WEEKS = 13;
/** Der laufende Durchgang des Plans begann in dieser Trainingswoche. */
const PLAN_START = 8;
const PLAN_WEEK = WEEKS - PLAN_START;
const DAY_MS = 86_400_000;

/** Gewicht in der letzten Woche. Davor war es je Woche etwas leichter. */
const WEIGHTS = {
  'bench-press': 80,
  'barbell-row': 72.5,
  'seated-dumbbell-press': 24,
  'lat-pulldown': 62.5,
  'incline-dumbbell-curl': 14,
  'overhead-tricep-extension': 27.5,
  squat: 115,
  'romanian-deadlift': 95,
  'leg-press': 180,
  'seated-leg-curl': 50,
  'standing-calf-raise': 80,
  'cable-crunch': 45,
  'overhead-press': 52.5,
  'incline-dumbbell-press': 28,
  'chest-supported-row': 50,
  'close-grip-lat-pulldown': 42.5,
  'lateral-raise': 10,
  'ez-bar-curl': 30,
  'tricep-pushdown': 32.5,
  deadlift: 140,
  'bulgarian-split-squat': 20,
  'hip-thrust': 110,
  'leg-extension': 50,
  'leg-curl': 42.5,
  'seated-calf-raise': 45,
};
const REPS = { 'bench-press': [6, 5, 4, 5], squat: [6, 6, 5, 5] };

function weightIn(slug, week) {
  const ago = WEEKS - 1 - week;
  if (slug === 'squat') return WEIGHTS.squat - 2.5 * ago;
  if (slug === 'bench-press') return Math.max(60, WEIGHTS[slug] - 2.5 * Math.ceil(Math.max(0, ago - 1) / 2));
  return Math.max(5, Math.round(((WEIGHTS[slug] ?? 30) * (1 - 0.012 * ago)) / 2.5) * 2.5);
}

/** Tabellen der Webversion mit drei Monaten Training bis `now`. `nextDay` zählt ab 0. */
function sampleTables({ exercises, programs, settings }, now, nextDay) {
  const slugs = new Map(exercises.map(({ id, slug }) => [id, slug]));
  const plan = programs.find(({ id }) => id === PLAN_ID);
  const planWeeks = typeof plan.weeks === 'string' ? JSON.parse(plan.weeks) : plan.weeks;
  const days = planWeeks[PLAN_WEEK - 1].workouts.filter((day) => !day.isRestDay);

  const tables = { workouts: [], workout_exercises: [], exercise_sets: [], personal_records: [] };
  const best = new Map();
  for (let week = 0; week < WEEKS; week++) {
    for (const [index, day] of days.entries()) {
      const start = FIRST_MONDAY + (week * 7 + TRAINING_DAYS[index]) * DAY_MS;
      if (start >= now) continue;
      const workoutId = `w${week}-${index}`;
      let clock = start;
      for (const [order, slot] of day.workoutTemplate.exerciseTemplates.entries()) {
        const id = `${workoutId}-${order}`;
        const slug = slugs.get(slot.exerciseId);
        const weight = weightIn(slug, week);
        const usual = Math.max(slot.repsMin, slot.repsMax - 2);
        tables.workout_exercises.push({
          id,
          workoutId,
          exerciseId: slot.exerciseId,
          exerciseOrder: order,
          notes: null,
          supersetId: null,
          restTimerSeconds: slot.restSeconds,
          tier: slot.tier ?? null,
        });
        for (let set = 0; set < slot.sets; set++) {
          clock += (slot.restSeconds + 40) * 1000;
          const reps = REPS[slug]?.[set] ?? usual;
          const date = new Date(clock).toISOString();
          tables.exercise_sets.push({
            id: `${id}-${set}`,
            workoutExerciseId: id,
            exerciseId: slot.exerciseId,
            setNumber: set + 1,
            weight,
            reps,
            isWarmup: false,
            isDropset: false,
            isFailure: false,
            targetRepsMin: slot.repsMin,
            targetRepsMax: slot.repsMax,
            completedAt: date,
          });
          // Auch der erste Wert gehört hinein, die App erkennt ihn selbst als Ausgangspunkt.
          const values = { weight, estimated_1rm: Math.round(weight * (1 + reps / 30) * 2) / 2 };
          for (const [type, value] of Object.entries(values)) {
            const key = `${slot.exerciseId}-${type}`;
            if (value <= (best.get(key) ?? 0)) continue;
            best.set(key, value);
            tables.personal_records.push({
              id: `${id}-${set}-${type}`,
              exerciseId: slot.exerciseId,
              type,
              weight: value,
              reps,
              date,
              workoutId,
            });
          }
        }
      }
      const inPlan = week >= PLAN_START;
      tables.workouts.push({
        id: workoutId,
        name: day.name,
        programId: PLAN_ID,
        programWeek: inPlan ? week - PLAN_START + 1 : week + 1,
        programDay: day.dayNumber,
        status: 'completed',
        startedAt: new Date(start).toISOString(),
        completedAt: new Date(clock).toISOString(),
        durationSeconds: (clock - start) / 1000,
        createdAt: new Date(start).toISOString(),
        updatedAt: new Date(clock).toISOString(),
      });
    }
  }
  Object.assign(plan, {
    isActive: true,
    startedAt: new Date(FIRST_MONDAY + PLAN_START * 7 * DAY_MS).toISOString(),
    currentWeek: PLAN_WEEK,
    currentDay: days[nextDay].dayNumber,
  });
  Object.assign(settings, {
    onboardingDone: true,
    gymSlang: false,
    showWarmupSets: false,
    rpeHintSeen: true,
    seenHints: ['tier', 'amrap', 'e1rm', 'pushShare', 'setCorridor', 'rpe'],
  });
  return { ...tables, programs, settings };
}

/** Läuft im Browser. Die Webversion legt je Tabelle einen JSON-Text in IndexedDB ab. */
function accessTables(changes) {
  return new Promise((done, fail) => {
    const request = indexedDB.open('pame');
    request.onerror = () => fail(request.error);
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction('tables', 'readwrite');
      const store = transaction.objectStore('tables');
      const result = {};
      if (changes) {
        for (const [key, value] of Object.entries(changes)) store.put(JSON.stringify(value), key);
      } else {
        for (const key of ['exercises', 'programs', 'settings']) {
          store.get(key).onsuccess = (event) => (result[key] = JSON.parse(event.target.result));
        }
      }
      transaction.oncomplete = () => {
        database.close();
        done(result);
      };
    };
  });
}

/* ------------------------------------------------------------------ Browser */

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
};

/** Liefert einen Ordner unter ORIGIN aus, unbekannte Pfade gehen wie bei der App an index.html. */
function serve(context, folder) {
  return context.route(`${ORIGIN}/**`, (route) => {
    const path = join(folder, decodeURIComponent(new URL(route.request().url()).pathname));
    const file = statSync(path, { throwIfNoEntry: false })?.isFile() ? path : join(folder, 'index.html');
    return route.fulfill({ body: readFileSync(file), contentType: MIME[extname(file)] });
  });
}

/** Playwright kann kein WebP, der Browser schon. */
function toWebp(page, png) {
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext('2d').drawImage(image, 0, 0);
    return canvas.toDataURL('image/webp', 0.86).split(',')[1];
  }, png.toString('base64'));
}

async function openApp(browser, webExport, lang, now, nextDay) {
  const context = await browser.newContext({
    viewport: PHONE,
    deviceScaleFactor: 2,
    locale: lang,
    timezoneId: 'Europe/Berlin',
  });
  await serve(context, webExport);
  await context.clock.install({ time: now });
  const page = await context.newPage();
  // Der erste Start legt Übungen, Pläne und Einstellungen an.
  await page.goto(ORIGIN);
  await page.waitForTimeout(4000);
  const tables = await page.evaluate(accessTables, null);
  // Beim Verlassen darf die App nichts mehr schreiben, deshalb erst weg von ihr.
  await page.goto(`${ORIGIN}/metadata.json`);
  await page.evaluate(accessTables, sampleTables(tables, now, nextDay));

  const open = async (path) => {
    await page.goto(ORIGIN + path);
    await page.waitForTimeout(4500);
  };
  const shoot = async (view) => {
    for (const theme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: theme });
      await page.waitForTimeout(900);
      const webp = await toWebp(page, await page.screenshot());
      writeFileSync(join(IMAGES, `${view}-${lang}-${theme}.webp`), Buffer.from(webp, 'base64'));
    }
  };
  return { context, page, open, shoot };
}

async function shootOverview(browser, webExport, lang) {
  const { context, page, open, shoot } = await openApp(browser, webExport, lang, TODAY, 3);
  await open('/');
  await shoot('today');
  await open('/programs');
  await shoot('plans');
  await open('/analytics');
  await shoot('stats');
  // Übersicht, Kalender, Muskeln, Übungen
  await page.getByRole('tab').nth(2).click();
  await page.mouse.move(2, PHONE.height / 2);
  await page.waitForTimeout(2500);
  await shoot('muscles');
  await context.close();
}

async function shootLogger(browser, webExport, lang) {
  const { context, page, open, shoot } = await openApp(browser, webExport, lang, BENCH_DAY, 0);
  await open('/');
  // „Training starten“ ist die erste Taste über die ganze Breite.
  await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('[role="button"], button')];
    buttons.find((button) => button.getBoundingClientRect().width > 300).click();
  });
  await page.waitForTimeout(3000);
  // So viele wie beim letzten Mal oder mehr, sonst sähe das Training nach einem Rückschritt aus.
  // Je Satz stehen zwei Felder in der Zeile: Gewicht und Wiederholungen.
  for (const [set, reps] of [6, 6, 5, 5].entries()) {
    await page.getByRole('textbox').nth(set * 2 + 1).fill(String(reps));
  }
  for (let set = 0; set < 2; set++) {
    await page.getByRole('checkbox').nth(set).click();
    await page.waitForTimeout(2500);
  }
  await page.mouse.move(385, 300);
  await page.waitForTimeout(4000);
  // Die App ist zum nächsten Satz gescrollt, das Bild beginnt oben.
  await page.mouse.wheel(0, -2000);
  await page.waitForTimeout(1000);
  await shoot('logger');
  await context.close();
}

/** 1200 × 630 Pixel: Logo, Claim, die Szene und die Heute-Ansicht der Sprache. */
async function shootPreview(browser, lang) {
  const text = content[lang];
  const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  await serve(context, SITE_ROOT);
  const page = await context.newPage();
  await page.goto(`${ORIGIN}/robots.txt`);
  await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8">
    <link rel="stylesheet" href="${ORIGIN}/styles/tokens.css">
    <style>
      body { position: relative; margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #fff; color: var(--text); }
      body > * { position: absolute; }
      .shape { left: 660px; top: -160px; width: 760px; height: 960px; border-radius: 50%; background: #d8e1fb; }
      .logo-part { left: 72px; top: 44px; width: 301px; height: 105px; }
      .letters { background: var(--text); mask: url(${ORIGIN}/images/wordmark.svg) center / 100% 100% no-repeat; }
      h1 { left: 73px; top: 197px; margin: 0; font: 800 76px/82px var(--font-display); letter-spacing: -0.02em; }
      h1 span { display: block; }
      h1 span + span { color: var(--primary); }
      p { left: 72px; top: 392px; margin: 0; font: 400 28px/44px var(--font-body); }
      .scene { left: 538px; top: 404px; width: 264px; }
      .device { left: 810px; top: 60px; width: 312px; height: 700px; border: 9px solid #0b0d14; border-radius: 44px; background: #fff; overflow: hidden; }
      .device img { position: absolute; top: 32px; left: 0; width: 100%; }
      .camera { position: absolute; z-index: 1; left: 149px; top: 11px; width: 14px; height: 14px; border-radius: 50%; background: #000; }
    </style>
    <div class="shape"></div>
    <div class="logo-part letters"></div>
    <img class="logo-part" src="${ORIGIN}/images/feathers.svg">
    <h1><span>${text['hero.title1']}</span><span>${text['hero.title2']}</span></h1>
    <p>${text['og.subtitle']}</p>
    <img class="scene" src="${ORIGIN}/images/climb.webp">
    <div class="device"><div class="camera"></div><img src="${ORIGIN}/images/today-${lang}-light.webp"></div>`);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  const path = join(IMAGES, lang === 'en' ? 'og.jpg' : `og-${lang}.jpg`);
  await page.screenshot({ path, type: 'jpeg', quality: 88 });
  await context.close();
}

function loadPlaywright() {
  try {
    return createRequire(import.meta.url)('playwright');
  } catch {
    throw new Error('Playwright fehlt: npm install --no-save playwright && npx playwright install chromium');
  }
}

const [exportPath, ...wanted] = process.argv.slice(2);
const unknown = wanted.filter((lang) => !LANGS.includes(lang));
if (!exportPath || unknown.length > 0) {
  console.error(`Aufruf: node tools/app-images.mjs <Web-Export der App> [${LANGS.join('|')} …]`);
  process.exit(1);
}
const webExport = resolve(exportPath);
const browser = await loadPlaywright().chromium.launch();
try {
  for (const lang of wanted.length > 0 ? wanted : LANGS) {
    await Promise.all([shootOverview(browser, webExport, lang), shootLogger(browser, webExport, lang)]);
    await shootPreview(browser, lang);
    console.log(`${lang}: Bilder geschrieben`);
  }
} finally {
  await browser.close();
}

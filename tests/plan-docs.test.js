import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANGS } from '../scripts/content.js';

const read = (path) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');

const schema = JSON.parse(read('plan/v1.schema.json'));
const pages = Object.fromEntries(
  LANGS.map((lang) => [lang, read(lang === 'en' ? 'plan/index.html' : `${lang}/plan/index.html`)]),
);

/** Das Beispiel steht HTML-escaped im einzigen <pre>-Block der Seite. */
function example(html) {
  const match = html.match(/<pre><code>([\s\S]*?)<\/code><\/pre>/);
  assert.ok(match, 'kein Beispiel auf der Seite');
  const text = match[1]
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
  return JSON.parse(text);
}

/** Pflichtfelder sind da, und jedes Feld kennt das Schema. */
function assertFields(value, definition, path) {
  for (const key of definition.required) assert.ok(key in value, `${path}: ${key} fehlt`);
  for (const key of Object.keys(value)) assert.ok(key in definition.properties, `${path}: ${key} kennt das Schema nicht`);
}

for (const [lang, html] of Object.entries(pages)) {
  test(`${lang}: das Beispiel passt zum Schema, und seine Wochen nennen vorhandene Trainings`, () => {
    const { workout, exercise, week, progression } = schema.$defs;
    const plan = example(html);
    assertFields(plan, schema, 'Plan');
    assert.equal(plan.format, schema.properties.format.const);
    assert.equal(plan.version, schema.properties.version.const);
    for (const [name, entry] of Object.entries(plan.workouts)) {
      assertFields(entry, workout, name);
      for (const item of entry.exercises) {
        assertFields(item, exercise, `${name}/${item.exercise}`);
        if (item.progression) assertFields(item.progression, progression, `${name}/${item.exercise}/progression`);
      }
    }
    for (const entry of plan.weeks) {
      assertFields(entry, week, 'Woche');
      for (const day of entry.days) assert.ok(day === null || day in plan.workouts, `Training fehlt: ${day}`);
    }
  });

  test(`${lang}: der Seitenkopf verweist auf das JSON-Schema`, () => {
    assert.match(html, /<link rel="alternate" type="application\/schema\+json" href="https:\/\/pamegym\.app\/plan\/v1\.schema\.json" \/>/);
  });

  test(`${lang}: nennt jede Progressionsregel des Schemas`, () => {
    for (const rule of schema.$defs.progression.properties.rule.enum) {
      assert.match(html, new RegExp(`<code>${rule}</code>`), `Regel fehlt: ${rule}`);
    }
  });
}

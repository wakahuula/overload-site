import { test } from 'node:test';
import assert from 'node:assert/strict';

import { PLANS, nextSession, sessionsOf } from '../scripts/progression.js';

const weights = (plan, results) => sessionsOf(PLANS[plan], results).map(({ weight }) => weight);
const at = (weight, more = {}) => ({ weight, stage: 0, fails: 0, ...more });

test('ein geschafftes Training hebt in jedem Plan das Gewicht um 2,5 kg', () => {
  for (const plan of Object.values(PLANS)) {
    assert.deepEqual(nextSession(plan, at(80), true), { ...at(82.5), event: 'increase' });
  }
});

test('GZCLP geht bei gleichem Gewicht ueber 6x2+ und 10x1+ und dann mit 90 Prozent zurueck', () => {
  const sessions = sessionsOf(PLANS.gzclp, [false, false, false]);
  assert.deepEqual(sessions.map(({ stage }) => stage), [0, 1, 2, 0]);
  assert.deepEqual(sessions.map(({ weight }) => weight), [80, 80, 80, 72.5]);
  // Wie im Test der App: 90 % von 120 kg sind 108 kg, gerundet 107,5 kg.
  assert.equal(nextSession(PLANS.gzclp, at(120, { stage: 2 }), false).weight, 107.5);
});

test('GZCLP steigert auf der erreichten Stufe weiter', () => {
  assert.deepEqual(nextSession(PLANS.gzclp, at(80, { stage: 1 }), true), {
    ...at(82.5, { stage: 1 }),
    event: 'increase',
  });
});

test('Foundation haelt einmal und nimmt beim zweiten Fehlversuch 7,5 Prozent, abgerundet', () => {
  assert.deepEqual(weights('foundation', [false, false]), [80, 80, 72.5]);
});

test('Ice Cream Fitness haelt einmal und nimmt beim zweiten Fehlversuch 10 Prozent, abgerundet', () => {
  assert.deepEqual(weights('icf', [false, false]), [80, 80, 70]);
  // Wie im Test der App: 90 % von 102,5 kg sind 92,25 kg, abgerundet 90 kg.
  assert.equal(nextSession(PLANS.icf, at(102.5, { fails: 1 }), false).weight, 90);
});

test('Metallicadpa PPL senkt erst beim dritten Fehlversuch', () => {
  assert.deepEqual(weights('ppl', [false, false, false]), [80, 80, 80, 70]);
});

test('nur Fehlversuche in Folge zaehlen', () => {
  assert.deepEqual(weights('icf', [false, true, false]), [80, 80, 82.5, 82.5]);
});

test('unter die leere Stange geht es nicht', () => {
  assert.equal(weights('gzclp', Array(200).fill(false)).at(-1), 20);
});

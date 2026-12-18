import { test } from 'node:test';
import assert from 'node:assert/strict';

import { nextSession } from '../scripts/progression.js';

test('ein geschafftes Training hebt das Gewicht und haelt die Stufe', () => {
  assert.deepEqual(nextSession({ weight: 80, stage: 1 }, true), {
    weight: 82.5,
    stage: 1,
    event: 'increase',
  });
});

test('ein Fehlversuch fuehrt bei gleichem Gewicht zur naechsten Stufe', () => {
  assert.deepEqual(nextSession({ weight: 80, stage: 0 }, false), {
    weight: 80,
    stage: 1,
    event: 'step',
  });
});

test('nach der letzten Stufe geht es mit 90 Prozent zurueck auf die erste', () => {
  assert.deepEqual(nextSession({ weight: 80, stage: 2 }, false), {
    weight: 72.5,
    stage: 0,
    event: 'reset',
  });
});

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { brzycki, epley, MAX_REPS, weightForReps } from '../scripts/one-rep-max.js';

test('eine Wiederholung ist das Maximum selbst', () => {
  assert.equal(epley(100, 1), 100);
  assert.equal(brzycki(100, 1), 100);
  assert.equal(weightForReps(100, 1), 100);
});

test('Epley und Brzycki treffen sich bei 10 Wiederholungen', () => {
  assert.equal(epley(100, 5).toFixed(1), '116.7');
  assert.equal(brzycki(100, 5), 112.5);
  assert.equal(epley(100, 10).toFixed(6), brzycki(100, 10).toFixed(6));
});

test('das Gewicht je Wiederholung führt zum selben Maximum zurück', () => {
  for (let reps = 1; reps <= MAX_REPS; reps += 1) {
    assert.equal(epley(weightForReps(150, reps), reps).toFixed(6), '150.000000');
  }
});

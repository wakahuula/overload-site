import { test } from 'node:test';
import assert from 'node:assert/strict';

import { formatWeight, kgToLb, lbToKg, plateColorToken, platesPerSide } from '../scripts/plate-math.js';

test('102,5 kg sind 25 + 15 + 1,25 pro Seite', () => {
  assert.deepEqual(platesPerSide(102.5, 'kg'), [25, 15, 1.25]);
});

test('schwere Scheiben kommen mehrfach auf die Stange', () => {
  assert.deepEqual(platesPerSide(220, 'kg'), [25, 25, 25, 25]);
});

test('in Pfund zaehlen die 45er-Stange und Pfundscheiben', () => {
  assert.deepEqual(platesPerSide(155, 'lb'), [45, 10]);
});

test('formatWeight nutzt Dezimalkomma, Tausenderpunkt und geschuetztes Leerzeichen', () => {
  assert.equal(formatWeight(102.5, 'kg'), '102,5\u00A0kg');
  assert.equal(formatWeight(100, 'kg'), '100\u00A0kg');
  assert.equal(formatWeight(1234.5, 'kg'), '1.234,5\u00A0kg');
  assert.equal(formatWeight(135, 'lb'), '135\u00A0lb');
});

test('formatWeight folgt der Sprache', () => {
  assert.equal(formatWeight(1234.5, 'kg', 'en'), '1,234.5\u00A0kg');
});

test('Pfundscheiben tragen die Farbe ihres Gewichts in Kilogramm', () => {
  // 45 lb sind 20,4 kg, 35 lb 15,9 kg und 25 lb 11,3 kg.
  assert.deepEqual(
    [45, 35, 25, 10].map((lb) => plateColorToken(lbToKg(lb))),
    ['--plate-20', '--plate-15', '--plate-10', '--plate-neutral'],
  );
});

test('Einheiten rechnen in beide Richtungen richtig um', () => {
  assert.ok(Math.abs(kgToLb(20) - 44.0924524) < 1e-5);
  assert.ok(Math.abs(lbToKg(45) - 20.4116566) < 1e-5);
});

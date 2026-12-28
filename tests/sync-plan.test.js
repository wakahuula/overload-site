import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { syncPlan } from '../tools/sync-plan.mjs';

const real = (name) => readFileSync(new URL(`../plan/${name}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const LIST = real('exercises.txt');
const SCHEMA = real('v1.schema.json');
const STARTPAGE = '<!doctype html><title>Páme</title>';

/** Spielt die Webversion: Unbekannte Pfade bekommen die Startseite mit Status 200. */
let served;
let appUrl;
const server = createServer((request, response) => response.end(served[request.url] ?? STARTPAGE));
let dir;
const read = (name) => readFileSync(join(dir, name), 'utf8');
const sync = () => syncPlan(appUrl, pathToFileURL(`${dir}/`));

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  appUrl = `http://127.0.0.1:${server.address().port}`;
  dir = mkdtempSync(join(tmpdir(), 'pame-plan-'));
});
after(() => {
  server.close();
  server.closeAllConnections();
  rmSync(dir, { recursive: true });
});
beforeEach(() => {
  served = { '/plan/exercises.txt': LIST, '/plan/v1.schema.json': SCHEMA };
  writeFileSync(join(dir, 'exercises.txt'), LIST);
  writeFileSync(join(dir, 'v1.schema.json'), SCHEMA);
});

test('meldet nichts, wenn nur die Zeilenenden abweichen', async () => {
  const crlf = LIST.replaceAll('\n', '\r\n');
  writeFileSync(join(dir, 'exercises.txt'), crlf);
  assert.deepEqual(await sync(), []);
  assert.equal(read('exercises.txt'), crlf);
});

test('übernimmt eine neue Übung und lässt das Schema in Ruhe', async () => {
  served['/plan/exercises.txt'] = `${LIST}- \`new-press\`: New Press\n`;
  assert.deepEqual(await sync(), ['exercises.txt']);
  assert.equal(read('exercises.txt'), served['/plan/exercises.txt']);
  assert.equal(read('v1.schema.json'), SCHEMA);
});

test('schreibt nichts, wenn eine der Dateien in der Webversion fehlt', async () => {
  served['/plan/exercises.txt'] = `${LIST}- \`new-press\`: New Press\n`;
  delete served['/plan/v1.schema.json'];
  await assert.rejects(sync(), /v1\.schema\.json liefert nicht/);
  assert.equal(read('exercises.txt'), LIST);
});

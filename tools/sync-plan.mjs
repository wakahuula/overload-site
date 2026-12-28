/**
 * Holt Übungsliste und Plan-Schema aus der Webversion der App und schreibt sie nach `plan/`.
 * Die Webversion zeigt nur, was veröffentlicht ist. Der Workflow „Plan-Dateien“ ruft das täglich auf.
 *
 *   node tools/sync-plan.mjs
 *   APP_URL=http://localhost:8081 node tools/sync-plan.mjs   # Vergleich mit einer lokalen App
 */

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/** Fehlt eine Datei, antwortet die Webversion mit Status 200 und ihrer Startseite. Deshalb zählt der Inhalt. */
const FILES = {
  'exercises.txt': (text) => /^- `[^`]+`/m.test(text) && text.includes('## Plan format'),
  'v1.schema.json': (text) => {
    try {
      return JSON.parse(text).$id === 'https://pamegym.app/plan/v1.schema.json';
    } catch {
      return false;
    }
  },
};

/** Schreibt, was abweicht, und gibt die Namen zurück. Erst wenn alle Dateien stimmen, wird geschrieben. */
export async function syncPlan(appUrl, folder) {
  const changed = [];
  for (const [name, isValid] of Object.entries(FILES)) {
    const url = `${appUrl}/plan/${name}`;
    const response = await fetch(url);
    // Zeilenenden sind keine Abweichung, unter Windows checkt Git sie anders aus.
    const text = (await response.text()).replaceAll('\r\n', '\n');
    if (!response.ok || !isValid(text)) throw new Error(`${url} liefert nicht die erwartete Datei`);
    const current = await readFile(new URL(name, folder), 'utf8');
    if (current.replaceAll('\r\n', '\n') !== text) changed.push([name, text]);
  }
  for (const [name, text] of changed) await writeFile(new URL(name, folder), text);
  return changed.map(([name]) => name);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const appUrl = process.env.APP_URL ?? 'https://web.pamegym.app';
  const changed = await syncPlan(appUrl, new URL('../plan/', import.meta.url));
  console.log(changed.length > 0 ? `Neu: ${changed.join(', ')}` : 'Alles aktuell');
}

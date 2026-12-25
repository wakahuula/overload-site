# Páme-Website

Die Website zur Android-App Páme: https://pamegym.app/

Cloudflare Workers liefert die Dateien direkt aus dem Branch `release` aus. Ein Merge auf `main` ändert die Website nicht. `wrangler.jsonc` legt Projektname und Domains fest. Eine Datei, die nicht auf die Website gehört, kommt in `.assetsignore`. Es gibt keine Abhängigkeiten. Erzeugt werden nur `de/index.html` und `el/index.html`, beide liegen fertig im Repo.

## Veröffentlichen

Den gewünschten Commit von `main` auf `release` pushen, danach ist er online:

```
git push origin <Commit>:release
```

Beschreibt eine Änderung etwas Neues in der App, erst veröffentlichen, wenn die App-Version draußen ist.

## Lokal ansehen und testen

```
node tools/serve.mjs      # http://localhost:4173/
node tools/build-langs.mjs   # schreibt de/index.html und el/index.html neu
npm test
```

GitHub führt `npm test` bei jedem Pull Request aus (`.github/workflows/test.yml`). Ein Test muss einen echten Fehler finden können. Werte aus dem Code zu wiederholen zählt nicht.

## Aufbau

- Englisch ist die Standardsprache und liegt an der Wurzel. Deutsch liegt unter `de/` und Griechisch unter `el/`, mit denselben englischen Seitennamen: `help/plans/`, `de/help/plans/` und `el/help/plans/`. In Adressen steht nur Englisch.
- `index.html` ist die englische Startseite. Der Text steht im HTML, damit sie auch ohne JavaScript lesbar ist.
- `de/index.html` und `el/index.html` sind die übersetzten Startseiten. `tools/build-langs.mjs` schreibt sie aus `index.html` und `scripts/content.js`. Nach jeder Änderung an der Startseite neu ausführen, ein Test vergleicht das Ergebnis.
- `scripts/content.js` enthält die Texte der Startseite auf Deutsch, Englisch und Griechisch. Wer dort einen englischen Text ändert, ändert ihn auch in `index.html`. Ein Test vergleicht beide.
- `help/`, `de/help/` und `el/help/` erklären die Funktionen der App, eine Seite je Thema. Die Seiten sind von Hand gepflegtes HTML. Ein neues Thema braucht alle drei Sprachen, einen Eintrag in den drei Übersichten, in `sitemap.xml` und in `llms.txt`.
- `sitemap.xml` nennt alle Seiten für Suchmaschinen. Sie wird in der Google Search Console eingereicht. `robots.txt` verweist auf sie.
- `llms.txt` fasst die App für KI-Assistenten zusammen und verlinkt die englischen Seiten und das Plan-Format.
- `scripts/progression.js` rechnet die Demo zur Steigerung auf der Startseite. Regeln und Zahlen der vier Pläne stammen aus `programs.ts` und `utils/progression.ts` der App. Ändert sich dort eine Regel, muss sie hier nachgezogen werden.
- Der Scheibenrechner steht in der Hilfe unter `help/plate-calculator/`, auch unter `de/` und `el/`. `styles/controls.css` enthält die Bedienelemente, die Startseite und Hilfe teilen.
- Das Sprachmenü schreibt `tools/build-langs.mjs` in jede Seite. Eine neue Sprache kommt in `LANG_NAMES` und `content` (`scripts/content.js`) sowie in `LOCALES` (`tools/build-langs.mjs`). Aussehen und Verhalten stehen in `styles/lang-menu.css` und `scripts/lang-menu.js`.
- `styles/nav-compact.css` ist die Kopfzeile mit Menüknopf. Griechisch klappt früher ein, die Breite steht in `tools/build-langs.mjs`.
- `styles/tokens.css` enthält Farben, Schriften, Radien und das Logo. Die Werte stammen aus `src/shared/theme.ts` der App.
- `images/` enthält die App-Bilder als `<ansicht>-<sprache>-<farbschema>.webp`, 780 × 1688 Pixel, mit Beispieldaten. `tools/app-images.mjs` macht sie aus dem Web-Export der App, auch für eine neue Sprache. Der Aufruf steht oben in der Datei. `climb.webp` ist die Szene `pame-aufbau` aus dem Repo `overload-avatar`, mit 1120 statt 420 Pixeln gerendert. `og.jpg`, `og-de.jpg` und `og-el.jpg` sind die Vorschaubilder für geteilte Links und kommen aus demselben Werkzeug. `wordmark.svg` (Stamm und Buchstaben) und `feathers.svg` (Federn) bilden zusammen das Logo, `app-icon.svg` und `apple-touch-icon.png` sind das App-Icon. Die Pfade stammen aus `src/shared/components/wordmark.ts` der App.
- `fonts/Greek-Regular.woff2` und `fonts/Greek-Bold.woff2` enthalten nur die griechischen Zeichen, die Figtree und Bricolage Grotesque fehlen. Sie stammen aus den Schriftdateien der App (Noto Sans).
- Begriffe in den griechischen Texten heißen wie in der App (`src/shared/i18n/el.ts`), Plannamen wie in `templateText.ts`.
- `_headers` enthält die Sicherheits-Header, die Cloudflare mitschickt. Die Content Security Policy erlaubt Skripte in den Seiten nur über ihre Prüfsumme. Wer eines ändert, trägt die neue Summe ein, sonst schlägt `npm test` fehl.

## Adressen, die die App benutzt

Diese Pfade dürfen sich nicht ändern:

- `privacy/` und `de/privacy/`
- `plan/` und `de/plan/`
- `plan/exercises.txt`
- `plan/v1.schema.json`

App-Versionen bis 1.2.0 benutzen noch die alte Adresse `wakahuula.github.io/overload-site/`. Deshalb bleibt GitHub Pages für dieses Repo eingeschaltet, und das Repo behält seinen Namen.

`datenschutz/`, `datenschutz/en/` und `plan/en/` leiten nur noch weiter. App-Versionen bis 1.2.0 verlinken die Datenschutzerklärung dort, deshalb bleiben die drei Seiten.

`?lang=de` und `?lang=el` auf der Startseite führen zu `de/` und `el/`.

# Páme-Website

Die Website zur Android-App Páme: https://pamegym.app/

Cloudflare Workers liefert die Dateien bei jedem Merge auf `main` direkt aus dem Repo aus. `wrangler.jsonc` legt Projektname und Domains fest. Eine Datei, die nicht auf die Website gehört, kommt in `.assetsignore`. Es gibt keine Abhängigkeiten. Erzeugt wird nur `de/index.html`, die Datei liegt fertig im Repo.

## Lokal ansehen und testen

```
node tools/serve.mjs      # http://localhost:4173/
node tools/build-de.mjs   # schreibt de/index.html neu
npm test
```

## Aufbau

- Englisch ist die Standardsprache und liegt an der Wurzel. Deutsch liegt unter `de/`, mit denselben englischen Seitennamen: `help/plans/` und `de/help/plans/`. In Adressen steht kein deutsches Wort.
- `index.html` ist die englische Startseite. Der Text steht im HTML, damit sie auch ohne JavaScript lesbar ist.
- `de/index.html` ist die deutsche Startseite. `tools/build-de.mjs` schreibt sie aus `index.html` und den deutschen Texten. Nach jeder Änderung an der Startseite neu ausführen, ein Test vergleicht das Ergebnis.
- `scripts/content.js` enthält die Texte der Startseite auf Deutsch und Englisch. Wer dort einen englischen Text ändert, ändert ihn auch in `index.html`. Ein Test vergleicht beide.
- `help/` und `de/help/` erklären die Funktionen der App, eine Seite je Thema. Die Seiten sind von Hand gepflegtes HTML. Ein neues Thema braucht beide Sprachen, einen Eintrag in den beiden Übersichten, in `sitemap.xml` und in `llms.txt`.
- `sitemap.xml` nennt alle Seiten für Suchmaschinen. Sie wird in der Google Search Console eingereicht. `robots.txt` verweist auf sie.
- `llms.txt` fasst die App für KI-Assistenten zusammen und verlinkt die englischen Seiten und das Plan-Format.
- `scripts/progression.js` rechnet die Demo zur Steigerung auf der Startseite. Regeln und Zahlen der vier Pläne stammen aus `programs.ts` und `utils/progression.ts` der App. Ändert sich dort eine Regel, muss sie hier nachgezogen werden.
- Der Scheibenrechner steht in der Hilfe unter `help/plate-calculator/` und `de/help/plate-calculator/`. `styles/controls.css` enthält die Bedienelemente, die Startseite und Hilfe teilen.
- `styles/tokens.css` enthält Farben, Schriften, Radien und das Logo. Die Werte stammen aus `src/shared/theme.ts` der App.
- `images/` enthält die App-Bilder als `<ansicht>-<sprache>-<farbschema>.webp`, 780 × 1688 Pixel, mit Beispieldaten. `climb.webp` ist die Szene `pame-aufbau` aus dem Repo `overload-avatar`, mit 1120 statt 420 Pixeln gerendert. `og.jpg` und `og-de.jpg` sind die Vorschaubilder für geteilte Links. `wordmark.svg` (Stamm und Buchstaben) und `feathers.svg` (Federn) bilden zusammen das Logo, `app-icon.svg` und `apple-touch-icon.png` sind das App-Icon. Die Pfade stammen aus `src/shared/components/wordmark.ts` der App.
- `_headers` enthält die Sicherheits-Header, die Cloudflare mitschickt. Die Content Security Policy erlaubt Skripte in den Seiten nur über ihre Prüfsumme. Wer eines ändert, trägt die neue Summe ein, sonst schlägt `npm test` fehl.

## Adressen, die die App benutzt

Diese Pfade dürfen sich nicht ändern:

- `privacy/` und `de/privacy/`
- `plan/` und `de/plan/`
- `plan/exercises.txt`
- `plan/v1.schema.json`

App-Versionen bis 1.2.0 benutzen noch die alte Adresse `wakahuula.github.io/overload-site/`. Deshalb bleibt GitHub Pages für dieses Repo eingeschaltet, und das Repo behält seinen Namen.

`datenschutz/`, `datenschutz/en/` und `plan/en/` leiten nur noch weiter. App-Versionen bis 1.2.0 verlinken die Datenschutzerklärung dort, deshalb bleiben die drei Seiten.

`?lang=de` auf der Startseite führt zu `de/`.

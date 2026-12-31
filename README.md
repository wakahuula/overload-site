# Páme-Website

Die Website zur Android-App Páme: https://pamegym.app/

Cloudflare Workers liefert die Dateien direkt aus dem Branch `release` aus. Ein Merge auf `main` ändert die Website nicht. `wrangler.jsonc` legt Projektname und Domains fest. Eine Datei, die nicht auf die Website gehört, kommt in `.assetsignore`. Es gibt keine Abhängigkeiten. Erzeugt werden nur die übersetzten Startseiten (`de/index.html` und so weiter), das Sprachmenü mit den hreflang-Links und `sitemap.xml`, alles liegt fertig im Repo.

## Veröffentlichen

Den gewünschten Commit von `main` auf `release` pushen, danach ist er online:

```
git push origin <Commit>:release
```

Beschreibt eine Änderung etwas Neues in der App, erst veröffentlichen, wenn die App-Version draußen ist.

## Lokal ansehen und testen

```
node tools/serve.mjs      # http://localhost:4173/
node tools/build-langs.mjs   # schreibt die übersetzten Startseiten, Sprachmenüs und die Sitemap neu
npm test
```

GitHub führt `npm test` bei jedem Pull Request aus (`.github/workflows/test.yml`). Ein Test muss einen echten Fehler finden können. Werte aus dem Code zu wiederholen zählt nicht.

## Aufbau

- Englisch ist die Standardsprache und liegt an der Wurzel. Jede andere Sprache hat ihren Ordner (`de/`, `el/`, `es/`, `pt/` für brasilianisches Portugiesisch, `fr/`) mit denselben englischen Seitennamen: `help/plans/`, `de/help/plans/`. In Adressen steht nur Englisch.
- `index.html` ist die englische Startseite. Der Text steht im HTML, damit sie auch ohne JavaScript lesbar ist.
- Die übersetzten Startseiten wie `de/index.html` schreibt `tools/build-langs.mjs` aus `index.html` und `scripts/content.js`. Nach jeder Änderung an der Startseite neu ausführen, ein Test vergleicht das Ergebnis.
- `scripts/content.js` enthält die Texte der Startseite in allen Sprachen. Wer dort einen englischen Text ändert, ändert ihn auch in `index.html`. Ein Test vergleicht beide.
- `help/` und `<sprache>/help/` erklären die Funktionen der App, eine Seite je Thema. Die Seiten sind von Hand gepflegtes HTML. Ein neues Thema braucht alle Sprachen, einen Eintrag in jeder Übersicht und in `llms.txt`.
- `compare/` vergleicht Páme mit anderen Apps, `gzclp/` erklärt das Programm. Beides schreibt `tools/build-langs.mjs` in allen Sprachen, die Seiten nie von Hand ändern. Preise, Grenzen, Quellen und das Prüfdatum stehen in `tools/compare/facts.mjs`, die Texte je Sprache daneben. Ändert ein Anbieter etwas, passt du Fakten und Datum an und führst das Skript aus. Angaben kommen nur vom Anbieter selbst.
- `help/import-export/<app>/`, `1rm-calculator/`, `nsuns/` und `ppl/` schreibt dasselbe Skript. Zahlen und Quellen stehen in `tools/guides/pages.mjs`, die Texte je Sprache daneben. Der Rechner nutzt `scripts/one-rep-max.js`, die Formel muss zu `calculateEstimated1RM` in der App passen.
- `sitemap.xml` nennt alle Seiten für Suchmaschinen, `tools/build-langs.mjs` schreibt sie. Sie wird in der Google Search Console eingereicht. `robots.txt` verweist auf sie.
- `llms.txt` fasst die App für KI-Assistenten zusammen und verlinkt die englischen Seiten und das Plan-Format.
- `scripts/progression.js` rechnet die Demo zur Steigerung auf der Startseite. Regeln und Zahlen der vier Pläne stammen aus `programs.ts` und `utils/progression.ts` der App. Ändert sich dort eine Regel, muss sie hier nachgezogen werden.
- Der Scheibenrechner steht in der Hilfe unter `help/plate-calculator/`, in jeder Sprache. `styles/controls.css` enthält die Bedienelemente, die Startseite und Hilfe teilen.
- Sprachmenü und hreflang-Links schreibt `tools/build-langs.mjs` in jede Seite. Eine neue Sprache kommt in `LANG_NAMES` und `content` (`scripts/content.js`), in `LOCALES` (`tools/compare/pages.mjs`) und in `index.html` in Weiterleitung, Sprachhinweis, `og:locale:alternate` und `inLanguage`. Die neue Prüfsumme der Weiterleitung gehört in `_headers`. Hilfe, Plan-Format und Datenschutz legst du als übersetzte Kopie der deutschen Seiten an. Aussehen und Verhalten stehen in `styles/lang-menu.css` und `scripts/lang-menu.js`.
- `styles/nav-compact.css` ist die Kopfzeile mit Menüknopf. Sprachen mit längeren Wörtern klappen früher ein, die Breite steht in `tools/build-langs.mjs`.
- `styles/tokens.css` enthält Farben, Schriften, Radien und das Logo. Die Werte stammen aus `src/shared/theme.ts` der App.
- `plan/exercises.txt` und `plan/v1.schema.json` kommen aus der App, nie von Hand ändern. Der Workflow „Plan-Dateien“ vergleicht sie täglich mit der Webversion der App und öffnet bei Abweichung einen PR (`tools/sync-plan.mjs`). Nach 60 Tagen ohne Aktivität im Repo schaltet GitHub den Zeitplan ab, dann unter Actions wieder einschalten. Ändert sich das Schema, müssen die Formatseiten in allen Sprachen mitziehen.
- `images/` enthält die App-Bilder als `<ansicht>-<sprache>-<farbschema>.webp`, 780 × 1688 Pixel, mit Beispieldaten. `tools/app-images.mjs` macht sie aus dem Web-Export der App, auch für eine neue Sprache. Der Aufruf steht oben in der Datei. `climb.webp` ist die Szene `pame-aufbau` aus dem Repo `overload-avatar`, mit 1120 statt 420 Pixeln gerendert. `og.jpg` und `og-<sprache>.jpg` sind die Vorschaubilder für geteilte Links und kommen aus demselben Werkzeug. `wordmark.svg` (Stamm und Buchstaben) und `feathers.svg` (Federn) bilden zusammen das Logo, `app-icon.svg` und `apple-touch-icon.png` sind das App-Icon. Die Pfade stammen aus `src/shared/components/wordmark.ts` der App.
- `fonts/Greek-Regular.woff2` und `fonts/Greek-Bold.woff2` enthalten nur die griechischen Zeichen, die Figtree und Bricolage Grotesque fehlen. Sie stammen aus den Schriftdateien der App (Noto Sans).
- Begriffe heißen in jeder Sprache wie in der App (`src/shared/i18n/`), Plannamen wie in `templateText*.ts`.
- `_headers` enthält die Sicherheits-Header, die Cloudflare mitschickt. Die Content Security Policy erlaubt Skripte in den Seiten nur über ihre Prüfsumme. Wer eines ändert, trägt die neue Summe ein, sonst schlägt `npm test` fehl.

## Adressen, die die App benutzt

Diese Pfade dürfen sich nicht ändern:

- `privacy/` und `<sprache>/privacy/`
- `plan/` und `<sprache>/plan/`
- `plan/exercises.txt`
- `plan/v1.schema.json`

App-Versionen bis 1.2.0 benutzen noch die alte Adresse `wakahuula.github.io/overload-site/`. Deshalb bleibt GitHub Pages für dieses Repo eingeschaltet, und das Repo behält seinen Namen.

`datenschutz/`, `datenschutz/en/` und `plan/en/` leiten nur noch weiter. App-Versionen bis 1.2.0 verlinken die Datenschutzerklärung dort, deshalb bleiben die drei Seiten.

`?lang=de` und `?lang=el` auf der Startseite führen zu `de/` und `el/`.

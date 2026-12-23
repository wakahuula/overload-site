# KALYDON-Website

Die Website zur Android-App KALYDON: https://kalydon.app/

GitHub Pages liefert die Dateien direkt aus dem Repo aus. `CNAME` legt die Domain fest. Es gibt keine Abhängigkeiten. Erzeugt wird nur `en/index.html`, die Datei liegt fertig im Repo.

## Lokal ansehen und testen

```
node tools/serve.mjs      # http://localhost:4173/
node tools/build-en.mjs   # schreibt en/index.html neu
npm test
```

## Aufbau

- `index.html` ist die Startseite. Der deutsche Text steht im HTML, damit sie auch ohne JavaScript lesbar ist.
- `en/index.html` ist die englische Startseite. `tools/build-en.mjs` schreibt sie aus `index.html` und den englischen Texten. Nach jeder Änderung an der Startseite neu ausführen, ein Test vergleicht das Ergebnis.
- `scripts/content.js` enthält die Texte der Startseite auf Deutsch und Englisch. Wer dort einen deutschen Text ändert, ändert ihn auch in `index.html`. Ein Test vergleicht beide.
- `hilfe/` und `en/help/` erklären die Funktionen der App, eine Seite je Thema. Die Seiten sind von Hand gepflegtes HTML. Ein neues Thema braucht beide Sprachen, einen Eintrag in den beiden Übersichten, in `sitemap.xml` und in `llms.txt`.
- `sitemap.xml` nennt alle Seiten für Suchmaschinen. Sie wird in der Google Search Console eingereicht. `robots.txt` verweist auf sie.
- `llms.txt` fasst die App für KI-Assistenten zusammen und verlinkt die englischen Seiten und das Plan-Format.
- `styles/tokens.css` enthält Farben, Schriften, Radien und das Logo. Die Werte stammen aus `src/shared/theme.ts` der App.
- `images/` enthält die App-Bilder als `<ansicht>-<sprache>-<farbschema>.webp`, 780 × 1688 Pixel, mit Beispieldaten. Die Scheiben und die Hantel kommen aus der 3D-Szene der App. `app-icon.svg` und `apple-touch-icon.png` sind das App-Icon aus `scripts/brand/icons/app-icon.svg` der App.

## Adressen, die die App benutzt

Diese Pfade dürfen sich nicht ändern:

- `datenschutz/` und `datenschutz/en/`
- `plan/` und `plan/en/`
- `plan/exercises.txt`
- `plan/v1.schema.json`

GitHub leitet die alte Adresse `wakahuula.github.io/overload-site/` hierher weiter. Bisherige App-Versionen benutzen sie noch, deshalb behält dieses Repo seinen Namen.

Auch alte Links auf die Startseite mit `?lang=en` funktionieren weiter, sie führen zu `en/`.

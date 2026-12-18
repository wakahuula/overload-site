# Overload-Website

Die Website zur Android-App Overload: https://wakahuula.github.io/overload-site/

GitHub Pages liefert die Dateien direkt aus dem Repo aus. Es gibt keinen Build und keine Abhängigkeiten.

## Lokal ansehen und testen

```
node tools/serve.mjs   # http://localhost:4173/
npm test
```

## Aufbau

- `index.html` ist die Startseite. Der deutsche Text steht im HTML, damit sie auch ohne JavaScript lesbar ist.
- `scripts/content.js` enthält alle Texte auf Deutsch und Englisch. Wer dort einen deutschen Text ändert, ändert ihn auch in `index.html`. Ein Test vergleicht beide.
- `styles/tokens.css` enthält Farben, Schriften, Radien und das Logo. Die Werte stammen aus `src/shared/theme.ts` der App.
- `images/` enthält die App-Bilder als `<ansicht>-<sprache>-<farbschema>.webp`, 780 × 1688 Pixel, mit Beispieldaten. Die Scheiben und die Hantel kommen aus der 3D-Szene der App.

## Adressen, die die App benutzt

Diese Pfade dürfen sich nicht ändern:

- `datenschutz/` und `datenschutz/en/`
- `plan/` und `plan/en/`
- `plan/exercises.txt`
- `plan/v1.schema.json`

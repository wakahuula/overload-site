/**
 * Reine Scheibenmathematik für den Website-Scheibenrechner.
 *
 * Die App speichert Gewichte in Kilogramm und rechnet nur für die Anzeige um.
 * Der Scheibenrechner hier speichert nichts, also rechnet er durchgehend in
 * der aktiven Einheit. Alle Beträge laufen intern in Hundertsteln, damit
 * 1,25-kg-Scheiben ohne Gleitkomma-Drift aufgehen.
 *
 * Der Farbcode folgt dem IPF-Scheibencode der App: eine Scheibe trägt die
 * Farbe ihres Gewichts, unabhängig davon, ob sie in kg oder lb geladen wird.
 */

const RACKS = { kg: [25, 20, 15, 10, 5, 2.5, 1.25], lb: [45, 35, 25, 10, 5, 2.5] };
const BAR = { kg: 20, lb: 45 };

const KG_PER_LB = 2.2046226218;

export function kgToLb(kg) {
  return kg * KG_PER_LB;
}

export function lbToKg(lb) {
  return lb / KG_PER_LB;
}

/**
 * Scheiben für eine Seite der Stange, die schwerste zuerst.
 *
 * @param {number} total Gewicht samt Stange, in der Einheit
 * @param {'kg' | 'lb'} unit
 */
export function platesPerSide(total, unit) {
  let remaining = Math.round(((total - BAR[unit]) / 2) * 100);
  const plates = [];
  for (const plate of RACKS[unit]) {
    while (remaining >= plate * 100) {
      plates.push(plate);
      remaining -= plate * 100;
    }
  }
  return plates;
}

/**
 * Formatiert ein Gewicht mit geschütztem Leerzeichen vor der Einheit.
 * Deutsch: Dezimalkomma und Tausenderpunkt, Englisch umgekehrt.
 */
export function formatWeight(value, unit, locale = 'de') {
  const [intPart, decPart] = (Math.round(value * 100) / 100).toFixed(2).split('.');
  const decimals = decPart.replace(/0+$/, '');
  const groupSep = locale === 'en' ? ',' : '.';
  const decimalSep = locale === 'en' ? '.' : ',';
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSep);
  const number = decimals ? `${grouped}${decimalSep}${decimals}` : grouped;
  return `${number}\u00A0${unit}`;
}

/** CSS-Variablenname der Scheibenfarbe nach Gewicht in Kilogramm. */
export function plateColorToken(kg) {
  if (kg >= 25) return '--plate-25';
  if (kg >= 20) return '--plate-20';
  if (kg >= 15) return '--plate-15';
  if (kg >= 10) return '--plate-10';
  if (kg >= 5) return '--plate-5';
  return '--plate-neutral';
}

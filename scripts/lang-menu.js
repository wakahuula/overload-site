/** Schließt das Sprachmenü bei Escape und sobald Klick oder Fokus es verlassen. Öffnen kann es ohne Skript. */

for (const menu of document.querySelectorAll('.lang-menu')) {
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    // Sonst klappt die Navigation darüber gleich mit zu.
    event.stopPropagation();
    menu.open = false;
    menu.querySelector('summary').focus();
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}

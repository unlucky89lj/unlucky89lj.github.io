# unlucky89lj.github.io

Hulpbestanden voor het inloggen met Google in de Bierproeverij en de Wijnproeverij.

- `__/auth/` = inloghulp van Firebase (gekopieerd van bierproeverij1.firebaseapp.com/__/auth/). Daardoor loopt het inloggen via dit domein en werkt het ook in browsers die de opslag van andere sites scheiden (Safari, Chrome).
- `__/firebase/init.json` = openbare gegevens van het Firebase-project.
- `.nojekyll` = nodig, anders laat GitHub Pages mappen die met `_` beginnen weg.

Let op: GitHub Pages geeft bestanden zonder extensie niet als webpagina door, daarom staan `handler` en `iframe` als map met `index.html` (plus kopieën van de scripts in die map).

Bijwerken: haal af en toe opnieuw op van https://bierproeverij1.firebaseapp.com/__/auth/ : `handler` → `handler/index.html`, `iframe` → `iframe/index.html`, en `handler.js`, `experiments.js`, `iframe.js` (ook de kopieën in de mappen).

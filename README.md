# unlucky89lj.github.io

Hulpbestanden voor het inloggen met Google in de Bierproeverij en de Wijnproeverij.

- `__/auth/` = inloghulp van Firebase (gekopieerd van bierproeverij1.firebaseapp.com/__/auth/). Daardoor loopt het inloggen via dit domein en werkt het ook in browsers die de opslag van andere sites scheiden (Safari, Chrome).
- `__/firebase/init.json` = openbare gegevens van het Firebase-project.
- `.nojekyll` = nodig, anders laat GitHub Pages mappen die met `_` beginnen weg.

Let op: GitHub Pages geeft bestanden zonder extensie niet als webpagina door. Daarom heten ze `handler.html` en `iframe.html`; GitHub Pages geeft die ook door op `/__/auth/handler` en `/__/auth/iframe` (zonder doorverwijzing). Daarnaast staan `handler/index.html` en `iframe/index.html` (met scripts via `/__/auth/…`) voor browsers die een oude doorverwijzing naar `/handler/` onthouden hebben. Beide adressen staan als inlogadres in Google Cloud.

Bijwerken: haal af en toe opnieuw op van https://bierproeverij1.firebaseapp.com/__/auth/ : `handler` → `handler.html`, `iframe` → `iframe.html`, en `handler.js`, `experiments.js`, `iframe.js`.

# unlucky89lj.github.io

Hulpbestanden voor het inloggen met Google in de Bierproeverij en de Wijnproeverij.

- `__/auth/` = inloghulp van Firebase (gekopieerd van bierproeverij1.firebaseapp.com/__/auth/). Daardoor loopt het inloggen via dit domein en werkt het ook in browsers die de opslag van andere sites scheiden (Safari, Chrome).
- `__/firebase/init.json` = openbare gegevens van het Firebase-project.
- `.nojekyll` = nodig, anders laat GitHub Pages mappen die met `_` beginnen weg.

Bijwerken: haal de vijf bestanden in `__/auth/` af en toe opnieuw op van https://bierproeverij1.firebaseapp.com/__/auth/ (handler, handler.js, experiments.js, iframe, iframe.js).

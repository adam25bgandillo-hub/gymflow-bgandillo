# Documentació de l'entorn - GymFlow

## Versions de les eines

- Node.js: 26.13.0
- npm: 11.20.0
- Angular CLI: 22.3.1

## Anàlisi dels fitxers generats per Angular

| Fitxer | Què fa |
|---|---|
| package.json | Conté la informació del projecte, les dependències instal·lades i les ordres (scripts) que podem executar amb npm. |
| angular.json | Conté la configuració del projecte Angular, com ara les opcions de compilació, execució i proves. |
| src/main.ts | És el punt d'entrada de l'aplicació i inicia el component principal d'Angular. |
| src/app/app.ts | Defineix el component principal de l'aplicació, amb la seva lògica i configuració. |
| src/app/app.html | Conté la plantilla HTML que determina el contingut visual del component principal. |
| src/styles.css | Conté els estils CSS globals que s'apliquen a tota l'aplicació. |

## Prova de teclat i accessibilitat

Data de comprovació: 10/12/2026

- [x] El focus arriba als botons actius en l'ordre en què es llegeixen.
- [x] Es veu clarament quin botó té el focus.
- [x] El botó «Classe plena» no rep el focus perquè està desactivat.

**Resultat:** Les tres comprovacions s'han superat correctament.

# Linkuri lângă revizuirea medicală

## Modificări
- Actualizez mențiunea comună de revizuire medicală, folosită de cele 7 pagini de tratamente și 6 pagini de afecțiuni.
- Textul va fi: „Revizuit medical de Dr. Tudor Ciobanu, medic specialist în radioterapie · Actualizat 15 august 2026 · Politica editorială”.
- „Dr. Tudor Ciobanu” va trimite către `/dr-tudor-ciobanu`.
- „Politica editorială” va trimite către `/politica-editoriala`.
- Păstrez data proprie a fiecărei pagini, fără a o înlocui cu o dată fixă, și aspectul actual al mențiunii.

## Detalii tehnice
Modific `src/site/_components/ui/ReviewedBy.tsx`, folosind linkurile interne existente ale site-ului. Această mențiune este afișată prin șablonul comun al paginilor medicale. Nu modific textele medicale, datele de revizuire, metadatele HTML, schemele JSON-LD sau sitemap-ul.

## Verificare
- Verific pe toate cele 13 pagini medicale textul mențiunii și destinațiile ambelor linkuri.
- Verific prin accesare că linkurile deschid profilul medicului și politica editorială.
- Verific afișarea pe telefon și rezultatul compilării.

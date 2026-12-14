# Schema pentru pagina Tratamente

## Modificarea cerută
Adaug exact schema din fișierul trimis în `<head>` pe pagina `/servicii`, corespunzătoare adresei https://radioterapiepiatraneamt.ro/servicii.

Fișierul trimis conține JSON valid, cu 12 entități: pagina colecției, lista celor 7 tratamente, navigarea ierarhică, site-ul, clinica și cele 7 proceduri.

## Implementare
- Salvez conținutul JSON exact, fără etichetele exterioare `<script>`, într-un fișier dedicat schemei pentru Tratamente.
- În `src/routes/servicii.index.tsx`, adaug un singur script `application/ld+json` în `head()`, urmând modelul existent al paginii Contact.
- Păstrez titlul, descrierea, conținutul vizibil și aspectul paginii neschimbate.
- Schemele existente din homepage, pagina medicului și Contact rămân neschimbate. Nu adaug schema în paginile individuale ale tratamentelor sau pe alte pagini.
- Actualizez testele și regula proiectului pentru a include pagina Tratamente între paginile cu schemă fixă furnizată de proprietar.

## Verificare
- Verific în previzualizare că `/servicii` are un singur bloc JSON-LD în `<head>`, identic ca date cu fișierul trimis.
- Verific toate cele 22 de pagini pentru a confirma că schema apare numai în cele patru pagini desemnate.
- Rulez testele și verific rezultatul compilării.

## Publicare
Modificarea ajunge pe domeniul real după republicarea site-ului pe Netlify.

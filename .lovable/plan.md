# Scheme pentru celelalte cinci tratamente

## Modificarea cerută
Creez câte o schemă JSON-LD pentru paginile:
- `/servicii/imrt-vmat`
- `/servicii/srs`
- `/servicii/srt-sbrt`
- `/servicii/dibh`
- `/servicii/igrt`

Fiecare schemă urmează modelul paginilor Radioterapie curativă și Radioterapie paliativă: `MedicalWebPage`, `RadiationTherapy`, medicul, clinica, site-ul, pagina Tratamente, breadcrumb-ul, FAQ-ul și afecțiunile asociate.

Folosesc exclusiv informațiile deja existente în conținutul fiecărei pagini: titlul, descrierea, etapele, efectele secundare, toate întrebările și răspunsurile FAQ, data revizuirii și afecțiunile asociate. Datele comune despre medic și clinică rămân identice cu cele din modele.

Nu modific texte, FAQ-uri, aspect, metadate, schemele existente sau alte pagini.

## Detalii tehnice
- Adaug cinci fișiere JSON separate în `src/site/_lib/`, câte unul pentru fiecare tratament.
- În `src/routes/servicii.$slug.tsx`, asociez fiecare slug cu schema lui și emit un singur bloc JSON-LD în `head()` pe fiecare dintre cele șapte pagini de tratament.
- Extind testele structurale pentru URL-uri, tipurile entităților, numărul afecțiunilor și numărul întrebărilor: câte patru FAQ pe IMRT/VMAT, SRS, SRT/SBRT și DIBH, respectiv cinci pe IGRT.
- Actualizez numai regula tehnică care inventariază schemele, ca să includă cele cinci fișiere noi.

## Verificare
- Compar întrebările și răspunsurile din fiecare schemă cu FAQ-ul afișat pe pagina respectivă.
- Verific toate cele 22 de pagini: fiecare pagină de tratament are numai schema proprie, celelalte scheme rămân identice, iar paginile fără schemă rămân neschimbate.
- Rulez testele și verific compilarea fără erori.

## Publicare
Modificarea ajunge pe domeniul real după republicarea site-ului pe Netlify.

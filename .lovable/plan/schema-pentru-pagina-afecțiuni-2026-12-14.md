# Schema pentru pagina Afecțiuni

Adaug în `<head>` pe `/afectiuni` exact schema JSON-LD atașată, fără să schimb textul, designul sau alte pagini.

## Modificări

- Salvez JSON-ul din fișierul atașat în `src/site/_lib/conditions-schema.json`, fără eticheta HTML `<script>` din jur.
- În `src/routes/afectiuni.index.tsx`, emit schema prin `head().scripts`, păstrând metadatele actuale.
- Schema conține cele 5 entități trimise: pagina medicală de tip colecție, lista cu cele 6 afecțiuni, breadcrumb-ul, site-ul și clinica. Nu o rescriu și nu adaug alte entități.

## Verificare

- Extind testul din `src/test/home-schema.test.ts` pentru schema Afecțiuni și includ ruta în lista paginelor cu JSON-LD.
- Verific în browser că `/afectiuni` emite exact schema atașată și că celelalte pagini rămân neschimbate.
- Rulez testele proiectului și verific build-ul.

# Schema pentru Radioterapie paliativă

## Modificarea cerută
Adaug în `<head>` pe pagina `/servicii/radioterapie-paliativa` exact schema JSON-LD din fișierul atașat, cu cele 11 entități și cele patru întrebări frecvente, fără completări sau reformulări.

Schema va apărea numai pe această pagină. Celelalte pagini de tratament, exceptând Radioterapie curativă, rămân fără schemă. Schemele existente din homepage, pagina medicului, Contact, Tratamente și Radioterapie curativă rămân neschimbate, la fel ca textul și aspectul paginii.

## Detalii tehnice
- Salvez obiectul JSON din atașament, fără eticheta `<script>` exterioară, în `src/site/_lib/radioterapie-paliativa-schema.json`.
- În ruta comună `src/routes/servicii.$slug.tsx`, emit schema prin `head().scripts` numai pentru slug-ul `radioterapie-paliativa`, păstrând regula existentă pentru Radioterapie curativă.
- Extind `src/test/home-schema.test.ts` pentru numărul entităților, adresa paginii, procedură, cele patru întrebări și ruta care primește schema.
- Actualizez regula proiectului și memoria care inventariază schemele fixe furnizate de proprietar.

## Verificare
- Compar schema redată în `<head>` cu JSON-ul atașat.
- Verific toate cele 22 de pagini: schema nouă există doar pe pagina cerută, iar celelalte scheme rămân identice.
- Rulez testele și verific compilarea fără erori.

## Publicare
Modificarea ajunge pe domeniul real după republicarea site-ului pe Netlify.

# Schema pentru Radioterapie curativă

## Modificarea cerută
Adaug în `<head>` pe pagina `/servicii/radioterapie-curativa` exact schema JSON-LD din fișierul atașat, cu cele 12 entități și cele patru întrebări frecvente, fără completări sau reformulări.

Schema va apărea numai pe această pagină. Celelalte pagini de tratament rămân fără schemă, iar schemele existente din homepage, pagina medicului, Contact și Tratamente rămân neschimbate. Textul și aspectul paginii nu se modifică.

## Detalii tehnice
- Salvez obiectul JSON din atașament, fără eticheta `<script>` exterioară, în `src/site/_lib/radioterapie-curativa-schema.json`.
- În ruta comună `src/routes/servicii.$slug.tsx`, emit blocul prin `head().scripts` numai când slug-ul este `radioterapie-curativa`; toate celelalte slug-uri păstrează metadatele actuale fără JSON-LD.
- Extind `src/test/home-schema.test.ts` pentru numărul entităților, adresa paginii, procedura, cele patru întrebări și lista rutelor care au voie să conțină schemă.
- Actualizez regula proiectului și memoria care inventariază schemele fixe furnizate de proprietar.

## Verificare
- Compar schema redată în `<head>` cu JSON-ul atașat.
- Verific toate cele 22 de pagini: schema nouă există doar pe pagina cerută, iar celelalte scheme rămân identice.
- Rulez testele și verific compilarea fără erori.

## Publicare
Modificarea ajunge pe domeniul real după republicarea site-ului pe Netlify.

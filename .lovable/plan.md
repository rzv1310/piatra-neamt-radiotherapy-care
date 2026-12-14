# Schema pentru pagina medicului

## Ce se schimbă

Pe pagina `/dr-tudor-ciobanu` adaug în `<head>` un singur bloc `application/ld+json`, exact cu schema din fișierul atașat. Păstrez toate valorile, URL-urile, entitățile și ordinea lor, fără completări sau reformulări.

Schema homepage-ului rămâne neschimbată. Celelalte pagini rămân fără schemă, iar conținutul vizibil și aspectul paginii medicului nu se schimbă.

## Detalii tehnice

- Salvez JSON-ul în `src/site/_lib/doctor-schema.json`, fără eticheta HTML exterioară `<script>`, la fel ca schema homepage-ului.
- În `src/routes/dr-tudor-ciobanu.tsx` adaug blocul prin opțiunea `head()`, folosind conținutul JSON exact.
- Actualizez testele de schemă astfel încât să permită schema doar pe homepage și pe pagina medicului și să verifice valorile principale ale noii scheme.
- Actualizez regula existentă care spunea că schema apare doar pe homepage.

## Verificare

Verific în previzualizare că pagina medicului are exact un bloc de schemă și că JSON-ul afișat este identic cu cel trimis. Verific și că homepage-ul își păstrează schema, celelalte pagini nu primesc schemă, apoi rulez testele și compilarea.

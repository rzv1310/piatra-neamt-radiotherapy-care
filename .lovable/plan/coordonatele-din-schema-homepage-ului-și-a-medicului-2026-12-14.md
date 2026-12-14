# Coordonatele din schema homepage-ului și a medicului

## Modificare
Înlocuiesc numai blocul `geo` din schema homepage-ului și din schema paginii medicului cu:

```json
"geo": {
  "@type": "GeoCoordinates",
  "latitude": 46.9328626,
  "longitude": 26.4003319
}
```

Cele două blocuri folosesc acum latitude `46.9328203` și longitude `26.3999628`. Restul fiecărei scheme rămâne identic. Schema Contact are deja coordonatele cerute și nu se modifică. Hărțile și conținutul vizibil rămân neschimbate.

## Detalii tehnice și verificare
- Modific doar cele două valori în `src/site/_lib/home-schema.json` și `src/site/_lib/doctor-schema.json`.
- Verific diferențele pentru a confirma că nu s-a schimbat alt conținut al schemelor.
- Rulez testele relevante și verific compilarea.
- Verific în previzualizare blocul `geo` din `<head>` pe homepage și pe pagina medicului.

Pentru site-ul live, va fi necesară republicarea pe Netlify.

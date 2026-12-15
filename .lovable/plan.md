# Keywords numai pe homepage

## Modificare

Păstrez exact o singură etichetă HTML pe homepage:
```html
<meta name="keywords" content="radioterapie piatra neamt">
```
Elimin complet eticheta `keywords` de pe celelalte 21 de pagini. Nu o înlocuiesc cu alte cuvinte și nu las o etichetă goală.

## Detalii tehnice

În prezent, valoarea comună este emisă atât în `src/routes/__root.tsx`, cât și în `src/site/head.ts`.

- Elimin eticheta comună din `__root.tsx`, astfel încât să nu mai fie moștenită de toate paginile.
- În `buildMetadata`, furnizez valoarea `radioterapie piatra neamt` numai când adresa paginii este `/`; omit câmpul pentru orice altă pagină.
- În `toHead`, emit eticheta numai când metadatele paginii conțin valoarea, fără valoare implicită comună.
- Păstrez neschimbate celelalte metadate, toate schemele JSON-LD, textele și aspectul site-ului.

## Verificare

- Verific în browser homepage-ul: o singură etichetă `keywords` cu valoarea exactă cerută.
- Verific celelalte 21 de pagini: eticheta `keywords` lipsește complet.
- Rulez testele proiectului și verific compilarea.
- Modificarea ajunge pe domeniul live după republicarea pe Netlify.

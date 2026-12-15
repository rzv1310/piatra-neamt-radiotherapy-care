# Înlocuirea schemei paginii Decontare CAS

## Rezultatul verificării
Schema actuală are șapte entități, iar fișierul furnizat are șase. Cele zece întrebări și răspunsuri FAQ din fișier sunt identice cu cele afișate în prezent pe pagină, deci nu necesită reformulare sau sincronizare suplimentară.

## Modificări
1. Înlocuiește integral schema paginii `/radioterapie-decontata-cas` cu obiectul JSON din fișierul furnizat, fără învelișul HTML `<script>`.
2. Păstrează exact cele șase entități, textele, datele, identificatorii și adresele furnizate. Nu păstra entitatea separată RadiationTherapy din schema veche și nu adăuga schema nouă alături de cea veche.
3. Lasă neschimbate textele vizibile, sursele din pagină, metadatele HTML, celelalte pagini și sitemapul.
4. Actualizează regula memorată pentru schema CAS: noul fișier furnizat înlocuiește schema anterioară.

## Verificări
- Confirmă egalitatea integrală dintre schema salvată și JSON-ul din fișierul furnizat.
- Actualizează testul existent pentru cele șase entități, păstrând verificarea egalității tuturor întrebărilor și răspunsurilor FAQ cu pagina.
- Rulează testele proiectului și verifică rezultatul controalelor după modificare.
- Deschide pagina și verifică existența unui singur bloc JSON-LD, identic cu fișierul furnizat.

## Detalii tehnice
Înlocuirea vizează `src/site/_lib/radioterapie-decontata-cas-schema.json`. Ruta emite deja acest fișier printr-un singur script JSON-LD, deci mecanismul existent rămâne neschimbat. Testul vizat este `src/test/cas-page.test.tsx`.

Adresele `radioterapiepiatraneamt.ro` din schema furnizată rămân exact cum au fost trimise; nu se modifică adresele canonical sau Open Graph. Schema nouă va ajunge pe siteul publicat la următoarea publicare.
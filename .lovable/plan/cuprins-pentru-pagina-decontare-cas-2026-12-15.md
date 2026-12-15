# Cuprins pentru pagina Decontare CAS

## Ce adaug

Introduc un cuprins imediat după antetul introductiv al paginii `/radioterapie-decontata-cas`, înainte de breadcrumb și de secțiunea despre costuri.

Cuprinsul va avea titlul „Cuprins”, o listă pe o coloană pe telefon și două coloane pe desktop, cu aceste opt linkuri exacte:

| Anchor text | Destinație |
|---|---|
| Cât costă radioterapia? | `#costuri` |
| Cine poate beneficia? | `#eligibilitate` |
| Documente necesare | `#documente` |
| Bilet de trimitere | `#bilet-trimitere` |
| Etapele tratamentului | `#etape` |
| Întrebări frecvente | `#intrebari` |
| Adresă și program | `#locatie` |
| Programare | `#programare` |

## Unde duc linkurile

- `#costuri`: secțiunea 01, „Cât costă radioterapia în Piatra Neamț?”
- `#eligibilitate`: secțiunea 02, „Cine poate beneficia de radioterapie gratuită prin CAS?”
- `#documente`: secțiunea 04, „Ce acte trebuie să aduci pentru radioterapia prin CAS?”
- `#bilet-trimitere`: secțiunea 05, despre biletul de trimitere
- `#etape`: secțiunea 06, „Cum începi radioterapia decontată prin CAS în Piatra Neamț?”
- `#intrebari`: blocul cu cele zece întrebări frecvente
- `#locatie`: secțiunea 12, cu adresa, programul și harta
- `#programare`: secțiunea 13, cu butoanele de programare

## Detalii tehnice

- Adaug identificatorii ceruti pe secțiunile existente și un element de navigare cu numele accesibil „Cuprins”.
- Ajustez calculul existent pentru linkuri cu ancora, astfel încât să țină cont și de poziția unei secțiuni în interiorul cartonașului paginii, nu doar de începutul cartonașului.
- Implementez derulare lină pentru toate cele opt salturi, cu o animație controlată care funcționează cu secțiunile suprapuse ale paginii și cu stabilizarea poziției finale. Pentru utilizatorii care preferă mișcare redusă, saltul rămâne instant.
- Păstrez breadcrumb-ul și revizuirea medicală împreună, deasupra secțiunii despre costuri.
- Nu modific textele medicale, metadatele, schema JSON-LD sau sitemapul.

## Verificare

- Extind testele paginii pentru cele opt etichete, destinații și identificatori unici, plus poziția cuprinsului imediat după introducere.
- Adaug o verificare pentru saltul la o secțiune interioară paginii.
- Rulez toate testele și verific în previzualizare fiecare link pe telefon și desktop, inclusiv derularea lină și accesarea directă a adreselor cu ancora.

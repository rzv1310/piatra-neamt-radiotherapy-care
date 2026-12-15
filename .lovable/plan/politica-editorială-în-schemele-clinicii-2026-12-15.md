# Politica editorială în schemele clinicii

## Modificare
Adaug în entitatea `MedicalClinic` din fiecare dintre cele 22 de scheme JSON-LD existente proprietatea exactă:

```json
"publishingPrinciples": "https://radioterapiepiatraneamt.ro/politica-editoriala"
```

Cele 22 de scheme au fiecare câte o entitate `MedicalClinic`, iar proprietatea nu este prezentă acum. Actualizarea acoperă homepage, medic, contact, indexurile Tratamente și Afecțiuni, cele 13 pagini medicale și cele 4 pagini juridice/de informare.

Pagina Politica editorială nu are în prezent schemă JSON-LD. O păstrez astfel: cererea actualizează entitățile clinicii existente, fără a crea un bloc nou pe această pagină.

## Detalii tehnice
- Modific numai proprietatea cerută în fișierele fixe `src/site/_lib/*-schema.json`, fără regenerarea sau reformatarea întregilor scheme.
- Păstrez toate celelalte entități, proprietăți și valori, precum și un singur bloc JSON-LD per pagină.
- Adaug o verificare în testele existente pentru valoarea exactă pe toate cele 22 de entități ale clinicii.
- Nu modific textele vizibile, metadatele HTML, linkurile sau sitemap-ul.

## Verificare
- Rulez testele existente, inclusiv verificarea nouă.
- Verific în browser toate cele 22 de pagini cu schemă: proprietatea exactă în `MedicalClinic`, fără blocuri duplicate.
- Confirm că pagina Politica editorială rămâne fără schemă nouă.
- Verific rezultatul compilării și că diferențele din scheme conțin numai proprietatea cerută.

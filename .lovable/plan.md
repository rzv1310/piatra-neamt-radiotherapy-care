# Autor, revizor și editor în schemele medicale

## Modificări

Actualizez entitatea `MedicalWebPage` principală din fiecare dintre cele 13 scheme:
- cele șapte pagini de tratamente: `radioterapie-curativa`, `radioterapie-paliativa`, `imrt-vmat`, `srs`, `srt-sbrt`, `dibh`, `igrt`;
- cele șase pagini de afecțiuni: `cancer-san`, `cancer-cap-gat`, `cancer-prostata`, `cancer-pulmonar`, `metastaze-oligometastatice-osoase`, `tumori-cerebrale`.

Adaug câmpul `author`, care lipsește în prezent, și păstrez valorile existente, deja corecte, pentru `reviewedBy` și `publisher`. Cele trei câmpuri vor fi exact:
```json
"author": {
  "@id": "https://radioterapiepiatraneamt.ro/#clinic"
},
"reviewedBy": {
  "@id": "https://radioterapiepiatraneamt.ro/#physician"
},
"publisher": {
  "@id": "https://radioterapiepiatraneamt.ro/#clinic"
}
```

Referințele `MedicalWebPage` către alte pagini din schemele auditate pentru paliativ, SRS și SRT/SBRT rămân neschimbate. Nu modific textele paginilor, celelalte entități, metadatele sau schemele altor pagini.

## Detalii tehnice

- Modific numai cele 13 fișiere `src/site/_lib/<pagina>-schema.json`.
- Adaug în `src/test/home-schema.test.ts` o verificare parametrizată pentru toate cele 13 pagini, care controlează exact cele trei referințe pe entitatea principală a fiecărei pagini.
- Rulez testele proiectului și verific în browser toate cele 13 adrese: un singur bloc JSON-LD în `<head>`, cu `author`, `reviewedBy` și `publisher` exact conform cerinței.

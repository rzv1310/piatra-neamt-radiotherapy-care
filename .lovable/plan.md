# Schema nouă pe homepage

## Ce se schimbă
- Homepage-ul nu mai are nicio schemă generată de site: nici schema generală a site-ului (care apare acum pe toate paginile), nici schema cu întrebările frecvente.
- În `<head>` pe homepage se adaugă un singur bloc de schemă, exact cel trimis de tine, fără nicio modificare de valori.
- Celelalte pagini (medic, contact, tratamente, afecțiuni, pagini legale) rămân cu schema lor actuală.

## De reținut
- Schema nouă este text fix. Dacă vei schimba ulterior un răspuns din FAQ, telefonul, adresa sau programul, schema din homepage nu se va actualiza singură; va trebui actualizată și ea.

## Detalii tehnice
- Salvez JSON-ul trimis, identic, în `src/site/_lib/home-schema.json`.
- `src/routes/index.tsx`: `head()` adaugă `scripts: [{ type: "application/ld+json", children: JSON.stringify(homeSchema) }]` lângă meta și canonical, deci blocul apare în `<head>`.
- `src/site/pages/home.tsx`: elimin `<JsonLd data={jsonLdHomeFaq()} />` și importurile nefolosite.
- `src/routes/__root.tsx`: `<JsonLd data={jsonLdSite()} />` nu se mai afișează când pagina curentă este `/` (verificare pe pathname din router).
- Test nou `src/test/home-schema.test.ts`: JSON-ul salvat este identic cu cel trimis (număr de entități, câteva valori cheie) și homepage-ul nu mai importă `jsonLdHomeFaq`.
- Verificare în browser pe `/`: exact un script `application/ld+json`, aflat în `<head>`, cu conținutul identic cu fișierul trimis; pe `/dr-tudor-ciobanu` și `/contact` schema existentă rămâne.
- Regulă în `AGENTS.md`: schema homepage-ului este fixă, furnizată de utilizator, în `home-schema.json`.

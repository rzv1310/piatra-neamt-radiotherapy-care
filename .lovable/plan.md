# Schema nouă pe homepage

## Ce se schimbă
- Homepage-ul nu mai are nicio schemă generată de site: nici schema generală a site-ului (care apare acum pe toate paginile), nici schema cu întrebările frecvente.
- În `<head>` pe homepage se adaugă un singur bloc de schemă, exact cel trimis de tine, fără nicio modificare de valori.
- Schema actuală se șterge de pe toate celelalte pagini (medic, contact, tratamente, afecțiuni, paginile fiecărui tratament și ale fiecărei afecțiuni, pagini legale). După modificare, singura schemă din site va fi cea nouă, din homepage.

## De reținut
- Schema nouă este text fix. Dacă vei schimba ulterior un răspuns din FAQ, telefonul, adresa sau programul, schema din homepage nu se va actualiza singură; va trebui actualizată și ea.

## Detalii tehnice
- Salvez JSON-ul trimis, identic, în `src/site/_lib/home-schema.json`.
- `src/routes/index.tsx`: `head()` adaugă `scripts: [{ type: "application/ld+json", children: JSON.stringify(homeSchema) }]` lângă meta și canonical, deci blocul apare în `<head>`.
- `src/site/pages/home.tsx`: elimin `<JsonLd data={jsonLdHomeFaq()} />` și importurile nefolosite.
- `src/routes/__root.tsx`: elimin `<JsonLd data={jsonLdSite()} />`, deci schema generală dispare de pe toate paginile.
- Elimin `<JsonLd>` și importurile din `servicii.tsx`, `afectiuni.tsx`, `dr-tudor-ciobanu.tsx`, `contact.tsx`, `servicii.$slug.tsx`, `afectiuni.$slug.tsx` și `LegalArticle.tsx`.
- Șterg funcțiile de schemă devenite nefolosite din `src/site/_lib/site.ts` (`jsonLdSite`, `jsonLdHomeFaq`, `jsonLdService`, `jsonLdCondition`, `jsonLdHub`, `jsonLdPhysicianPage`, `jsonLdContact`, `jsonLdLegal`) și componenta `JsonLd.tsx`, plus testele care verificau acele funcții (`contact-schema.test.ts`, `medical-institutions.test.ts`, verificarea de schemă din `sitemap.test.ts`). Datele din `clinic.ts` și `doctor.ts` rămân, fiind folosite de pagini.
- Actualizez regulile din `AGENTS.md` și memoria `project/medical-institutions.md` care descriau schema veche.
- Test nou `src/test/home-schema.test.ts`: JSON-ul salvat este identic cu cel trimis (număr de entități, câteva valori cheie) și homepage-ul nu mai importă `jsonLdHomeFaq`.
- Verificare în browser pe `/`: exact un script `application/ld+json`, aflat în `<head>`, cu conținutul identic cu fișierul trimis; pe celelalte 21 de pagini din sitemap, niciun script `application/ld+json`.
- Regulă în `AGENTS.md`: schema homepage-ului este fixă, furnizată de utilizator, în `home-schema.json`.

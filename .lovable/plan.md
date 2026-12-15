# Schema pentru Politica editorială

## Modificare
Adaug în `<head>` pe `/politica-editoriala` exact schema JSON-LD atașată, într-un singur bloc. Fișierul este JSON valid și conține 5 entități: WebPage, BreadcrumbList, MedicalClinic, medic și WebSite.

Păstrez toate proprietățile și valorile furnizate, inclusiv `dateModified: "2026-12-15"` și `publishingPrinciples` către politica editorială.

## Detalii tehnice
- Salvez conținutul JSON din fișier, fără etichetele script, în `src/site/_lib/politica-editoriala-schema.json`.
- Ruta `src/routes/politica-editoriala.tsx` îl emite prin mecanismul `head().scripts` folosit de celelalte pagini.
- Actualizez testele existente pentru a accepta schema acestei pagini și a verifica entitățile, adresa paginii și proprietatea `publishingPrinciples`.
- Nu modific textele vizibile, metadatele HTML, sitemap-ul sau schemele celorlalte 22 de pagini.

## Verificare
- Confirm că JSON-ul salvat este identic cu cel furnizat.
- Verific în browser un singur bloc JSON-LD în `<head>` pe Politica editorială, identic cu fișierul atașat.
- Rulez testele și verific rezultatul compilării.

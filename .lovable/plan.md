# Scheme pentru paginile juridice și de informare

Adaug exact cele patru scheme atașate în `<head>` pe paginile corespunzătoare:
- `/confidentialitate`
- `/drepturi-pacient`
- `/informare-pacient`
- `/termeni`

## Fișiere verificate
Fiecare fișier conține JSON valid, cu patru entități: WebPage, BreadcrumbList, MedicalClinic și WebSite. Nu există liniuțe lungi. Cele patru pagini au metadate proprii și nu emit în prezent JSON-LD.

## Modificări
- Salvez fiecare schemă într-un fișier dedicat, fără etichetele `<script>` și fără schimbarea valorilor din JSON.
- Adaug un singur bloc JSON-LD în `<head>` pentru fiecare pagină, păstrând metadatele existente.
- Nu schimb textele, aspectul, linkurile sau schemele celorlalte pagini.

## Detalii tehnice
- Fișiere noi: `src/site/_lib/confidentialitate-schema.json`, `drepturi-pacient-schema.json`, `informare-pacient-schema.json` și `termeni-schema.json`.
- Integrare în `head()` din cele patru fișiere de pagină din `src/routes/`.
- Extind testele pentru scheme și lista paginilor care emit JSON-LD; actualizez regula proiectului privind schemele furnizate.

## Verificări
- Rulez testele proiectului și verific rezultatul compilării.
- Verific în browser că fiecare dintre cele patru pagini emite în `<head>` un singur bloc JSON-LD, identic cu fișierul atașat.
- Verific că schemele existente nu au fost modificate.

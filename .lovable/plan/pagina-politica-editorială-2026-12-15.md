# Pagina Politica editorială

## Pagina nouă

Creez pagina `/politica-editoriala` folosind exclusiv conținutul fișierului atașat:
- H1: „Politica editorială”.
- Ultima actualizare: „15 decembrie 2026”.
- Păstrez introducerea, toate cele nouă secțiuni, listele și informațiile de responsabilitate editorială, fără reformulări sau conținut suplimentar.
- Prezint organizațiile și domeniile de referință într-un tabel lizibil și pe telefon, fără să inventez adrese externe.
- Înlocuiesc doar liniuțele lungi din denumirile organizațiilor cu cratime simple, conform regulii site-ului.
- E-mailul, telefonul și adresa devin linkuri clickable; adresa folosește linkul Google Maps existent. Păstrez numărul afișat în document, „0745 987 084”.

## Footer și aspect

Adaug linkul „Politica editorială” alături de celelalte pagini informative din partea de jos a footerului. Linkul deschide noua pagină în același site.

Pagina folosește aspectul existent al paginilor informative: fundal, titlu, data actualizării, indicatorul „Acasă” și stilurile textelor. Nu modific meniul principal sau celelalte pagini.

## Metadate

Folosesc exact valorile din document:
- Titlu: `Politica editorială | Radioterapie Piatra Neamț`.
- Descriere: `Află cum sunt redactate, verificate și actualizate informațiile medicale de pe Radioterapie Piatra Neamț și care este rolul Dr. Tudor Ciobanu.`

Pagina va avea adresa canonical proprie pe domeniul existent, titlu și descriere pentru distribuire, precum și regulile robots existente. `publisher` rămâne `Radioterapie Piatra Neamt`; etichetele `author`, `reviewedBy` și `keywords` lipsesc, ca la celelalte pagini informative.

Nu adaug JSON-LD nou și nu modific schemele existente.

## Detalii tehnice

- Adaug `src/site/pages/politica-editoriala.tsx` cu textul documentului și cadrul `LegalArticle` existent.
- Adaug ruta subțire `src/routes/politica-editoriala.tsx`, care folosește `toHead(metadata)`.
- Adaug linkul în `legalLinks` din `src/site/_lib/nav.ts`.
- Înregistrez pagina în lista de pagini statice și în `sitemapEntries()` din `src/site/_lib/site.ts`, precum și în `public/sitemap.xml`. Data proprie din document permite `lastmod` de `2026-12-15` numai pentru noua pagină; datele celorlalte pagini rămân neschimbate.
- Păstrez implementarea actuală a sitemap-ului și domeniul `https://radioterapiepiatraneamt.ro/`. Am verificat cele 13 date `lastmod` existente: provin din `lastReviewed` al fiecărei pagini medicale, nu din data generării. Nu folosesc data curentă sau data compilării ca valoare implicită.

## Verificare

- Deschid pagina din linkul footerului și verific toate cele nouă secțiuni, tabelul și linkurile de contact.
- Verific pagina la dimensiune desktop și telefon, fără depășiri orizontale.
- Verific titlul, descrierea, canonical, lipsa etichetelor nedorite și prezența în sitemap.
- Rulez testele proiectului și verific compilarea fără erori.
- Noua pagină va ajunge pe domeniul live după republicarea pe Netlify.

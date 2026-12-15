# Înlocuirea sitemapului

## Modificare
Înlocuiesc `public/sitemap.xml` cu fișierul atașat `sitemap-corectat.xml`, păstrând integral conținutul său și domeniul `https://radioterapiepiatraneamt.ro/`.

Diferența verificată față de sitemapul actual constă în cele trei referințe la imagini: `/img/` devine `/images/`. Ambele imagini există în `public/images/`.

## Datele de actualizare
Păstrez valorile `lastmod`: cele 13 pagini medicale au data `2026-08-15`, corespunzătoare câmpului propriu `lastReviewed`, iar Politica editorială are data furnizată `2026-12-15`. Scriptul existent de sincronizare folosește aceste date specifice paginilor, nu data curentă sau momentul generării. Nu adaug date celorlalte pagini.

## Verificare
- Verific validitatea XML și identitatea fișierului rezultat cu cel atașat.
- Verific cele 23 de URL-uri, datele de actualizare și existența imaginilor indicate.
- Rulez testele existente pentru sitemap și verific servirea fișierului la `/sitemap.xml`.

Nu modific paginile, schemele JSON-LD, `robots.txt` sau mecanismul existent de sincronizare.

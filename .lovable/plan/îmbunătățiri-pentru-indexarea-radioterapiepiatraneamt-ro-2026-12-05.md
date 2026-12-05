# Îmbunătățiri pentru indexarea radioterapiepiatraneamt.ro

Verificarea tehnică a site-ului live nu a găsit nimic care să blocheze indexarea. Cauza probabilă ține de încrederea Google în site, nu de cod. Pașii de mai jos sunt cei pe care îi putem face din site.

## Ce schimbăm în site
1. Data din sitemap: fiecare pagină primește data reală a ultimei revizuiri medicale, nu aceeași dată a build-ului pentru toate.
2. Legătura cu profilurile oficiale: adăugăm profilul Google Business și pagina Dr. Ciobanu de pe Amethyst în datele structurate (după ce ne dai linkurile).
3. Textul de pe pagina principală și de pe pagina doctorului: reformulăm frazele identice cu cele de pe site-ul Radioterapie Iași, ca site-urile să nu pară făcute după același șablon.

## Ce faci tu, în afara site-ului
- În Search Console → Indexarea paginilor, notează starea exactă: „Accesată – neindexată” sau „Descoperită – neindexată”.
- Creează sau revendică profilul Google Business pentru cabinet, cu linkul către site.
- Cere un link de pe pagina dr. Ciobanu de pe amethyst-radiotherapy.ro către site.

## Detalii tehnice
- `src/site/_lib/site.ts` / generarea sitemap: `lastmod` din `lastReviewed` al fiecărui serviciu/afecțiune; fără `lastmod` pentru paginile fără dată.
- `clinic.sameAs`: completat cu URL-urile primite; `Physician.sameAs` include profilul Amethyst.
- `public/sitemap.xml` regenerat din conținut.

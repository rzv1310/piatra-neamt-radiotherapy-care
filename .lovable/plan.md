# Reconstruirea site-ului Radioterapie Piatra Neamț din arhiva încărcată

Arhiva conține un site complet (Next.js) pentru cabinetul Dr. Tudor Ciobanu. Îl mut integral în proiectul acesta, păstrând exact textele, designul, culorile, fonturile, imaginile și animațiile. Nu inventez conținut nou.

## Pagini (aceleași adrese ca în original)
- Acasă: Hero, Îngrijorări, Servicii, Proces, Pregătire, Despre, FAQ, Locație, Contact
- /servicii și cele 7 pagini de serviciu (IMRT/VMAT, IGRT, SRT/SBRT, SRS, DIBH, curativă, paliativă)
- /afectiuni și cele 6 pagini de afecțiuni
- /dr-tudor-ciobanu, /contact, /informare-pacient, /drepturi-pacient
- /termeni, /confidentialitate, pagina 404
- Antet cu meniu mobil, subsol, bara de progres la derulare, banner cookie, buton „sus”

## Ce se schimbă față de original
- Formularul de contact folosea Netlify Forms, care nu există aici. Mesajele vor fi salvate în Lovable Cloud, ca să nu se piardă niciunul.
- Titlul simplu de acum de pe pagina principală este înlocuit de pagina completă.

## Detalii tehnice
- Port Next.js App Router → TanStack Start: fiecare `page.tsx` devine fișier în `src/routes/` (`servicii.$slug.tsx`, `afectiuni.$slug.tsx`, cu `notFound()` pentru slug invalid); `metadata` → `head()` per rută (titlu, descriere, canonical, og), JSON-LD păstrat.
- `app/_lib`, conținutul și componentele copiate în `src/lib` / `src/components`; `next/link` → `<Link>`, `next/font` → Inter + Newsreader încărcate în head; `globals.css` (tokeni, utilitare) mutat în `src/styles.css`.
- Dependență: `motion`. Componente cu `window` puse în `ClientOnly`/efecte.
- Imagini (`public/img`, open-graph, iconițe) încărcate ca Lovable Assets; favicon copiat în `public/`.
- sitemap.xml și robots.txt ca rute server; llms.txt păstrat.
- Formular: tabel `contact_messages` (insert permis anonim, fără citire publică), server function cu validare Zod.
- Nu se copiază: `out/`, `.DS_Store`, `node_modules`, configurația Netlify, `docs/`.
- Verificare: build OK, fiecare rută deschisă în browser, trimitere de test a formularului.

## Idei opționale
- Notificare pe email către contact@radioterapiepiatraneamt.ro la fiecare mesaj nou.

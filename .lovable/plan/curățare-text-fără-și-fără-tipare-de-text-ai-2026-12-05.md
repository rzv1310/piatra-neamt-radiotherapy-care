# Curățare text: fără „—" și fără tipare de text AI

Model: site-ul lui Bogdan Lamatic, unde s-a făcut aceeași curățare (toate „—" și „–" înlocuite cu „-", plus o verificare care oprește reapariția lor).

## Ce se schimbă

1. **Liniile lungi și medii devin cratimă „-"** peste tot unde apar în text: toate paginile de servicii și afecțiuni, întrebările frecvente, pagina medicului, subsolul, titlurile din tab-ul browserului, datele structurate pentru Google și fișierul llms.txt. Intervale ca „Luni–Vineri 08:00–18:00" devin „Luni-Vineri 08:00-18:00". Spațiile se păstrează normale („text - text").
2. **Săgețile „→" din linkurile vizibile** („toate tratamentele →" etc.) sunt scoase; rămâne doar textul linkului.
3. **Fraze cu tipar AI**, rescrise simplu, fără a schimba informația medicală:
   - enumerările de forma „X — explicație" devin propoziții normale sau „X: explicație";
   - construcțiile „nu doar..., ci..." și formulări prea lustruite sunt simplificate;
   - nu adaug conținut nou, doar reformulez ce există.
4. **Verificare automată**: un test care pică dacă apare „—" sau „–" în textele site-ului, ca să nu reapară la modificări viitoare.

## Ce nu se schimbă
Designul, structura paginilor, adresele și formularul (rămâne pe Netlify Forms).

## Detalii tehnice
- Înlocuire în `src/site/**` (conținut, componente, comentarii incluse, pentru consecvență), `public/llms.txt`, `public/__forms.html` dacă e cazul; `src/styles.css` doar în comentarii.
- Nu ating fișierele generate sau de platformă (`src/routes/README.md`, `src/lib/error-capture.ts`, `src/server.ts`).
- Test nou în `src/test/no-dashes.test.ts` care scanează `src/site` și `public/llms.txt`.
- Regula se notează în AGENTS.md.
- După publicare pe Netlify, modificările apar pe radioterapiepiatraneamt.ro.

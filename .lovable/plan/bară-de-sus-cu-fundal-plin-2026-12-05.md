# Bară de sus cu fundal plin

Acum bara de sus (logo, meniu, butoanele de telefon și programare) e transparentă și își schimbă culorile după secțiunea de dedesubt. Devine o bară cu fundal plin, la fel pe toate paginile.

- Fundal: crem deschis (culoarea paginii), cu o linie subțire maro de 1px jos, ca la subsol.
- Logo-ul, meniul și butoanele rămân mereu în varianta închisă (text maro închis), fără să se mai schimbe la derulare.
- Conținutul paginii începe sub bară, ca să nu fie acoperit; cardurile care se suprapun la derulare se opresc sub bară.
- Nu se schimbă textele, linkurile sau meniul de pe telefon.

## Detalii tehnice
- `src/site/_components/layout/Header.tsx`: `bg-cream border-b border-teal-deep` pe bară, tonul fix "dark", scoasă detecția la derulare.
- `src/styles.css`: `--top-inset` crește cu înălțimea barei (72px), iar `main` primește spațiu sus egal cu bara.
- Verificare în previzualizare pe homepage și o pagină de tratament, pe calculator și telefon.

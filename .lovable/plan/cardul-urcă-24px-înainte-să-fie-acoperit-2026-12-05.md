# Cardul urcă 24px înainte să fie acoperit

La derulare, fiecare card din stivă nu se mai oprește imediat. Mai urcă 24px odată cu pagina, apoi se oprește, și abia după aceea următorul card urcă peste el. Așa, partea de jos a cardului rămâne vizibilă mai mult timp.

## Ce se schimbă
- Pe toate paginile cu efectul de suprapunere, pe orice ecran.
- Cardurile care încap pe ecran: urcă 24px, deci partea lor de sus intră 24px sub bara de sus a site-ului înainte să fie acoperite.
- Cardurile mai înalte decât ecranul: se derulează până la capăt, apoi încă 24px, ca partea de jos să fie complet vizibilă înainte de acoperire.
- Ultimul card de pe pagină și footerul nu se schimbă.

## Verificare
- Derulez homepage-ul și o pagină de tratament la 390 și 1280 px și verific că fiecare card urcă 24px înainte să înceapă acoperirea.
- Verific că linkurile spre secțiuni (de ex. din meniu) încă duc la locul corect.

## Detalii tehnice
- `src/site/_components/layout/Plate.tsx`: poziția de oprire (`top` din `sticky`) scade cu o constantă `STACK_LIFT = 24` în ambele ramuri (card care încape și card înalt).
- `src/site/_components/sections/Servicii.tsx`: aceeași ajustare pentru secțiunea Tratamente, care are propria derulare fixată.
- `HashScroll.tsx`: verific dacă poziția de derulare spre o secțiune trebuie corectată cu aceeași valoare.

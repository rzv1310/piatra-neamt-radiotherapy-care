# Imaginea de sus din homepage, adaptată ecranelor mai mici

## Ce am constatat
- Pe telefon (390 px lățime) capul medicului se vede întreg.
- Pe ecrane late și joase, cum e fereastra ta (aprox. 960 x 640), poza e tăiată sus: se pierde creștetul capului, iar titlul trece peste fața medicului.
- Deasupra cardului cu poza rămâne un spațiu gol mare, care scurtează și mai mult imaginea.

## Ce schimb
1. Poza se aliniază după cap, nu după mijloc, așa că, oricât de joasă e fereastra, capul rămâne întreg în cadru.
2. Pe ecrane joase, cardul are o înălțime minimă, ca poza să nu se strângă prea tare.
3. Pe tabletă și laptop mic, textul stă în partea stângă, iar medicul în dreapta, fără să se suprapună peste față. Pe telefon, textul rămâne jos, ca acum.
4. Reduc spațiul gol dintre meniu și card.
5. Verific în browser la 390, 768, 960 x 640, 1280 și 1440 px că, la fiecare mărime, capul e întreg și textul nu acoperă fața.

## Detalii tehnice
- `src/site/_components/sections/Hero.tsx`: `object-position` cu poziția verticală spre partea de sus (ex. `object-[68%_15%]`, iar pe ecranele cu înălțime mică, prin variante `[@media(max-height:760px)]`, aproape de `0%`); textul primește lățime maximă limitată pe `md`, ca să rămână în jumătatea stângă.
- `src/styles.css`: `.plate-fill` primește `min-height` cu o limită inferioară; reduc offsetul de sus (`--top-inset`/`--gap`) pe ecranele joase.
- Nu schimb textul, linkurile sau poza.

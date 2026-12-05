# Capul medicului aliniat cu primul rând din titlu (de la 768 px în sus)

Pe ecranele de 768 px și mai late, în imaginea de sus din homepage, capul medicului va sta la aceeași înălțime cu primul rând al titlului „Radioterapie Piatra Neamț”. Pe telefon nu se schimbă nimic.

## Cum
- Măsor acum, la 768, 1024, 1280, 1440 și 1920 px, unde cade capul în fotografie și unde cade primul rând al titlului.
- Mut fotografia în sus sau în jos (doar încadrarea ei, nu și textul), ca centrul capului să ajungă la nivelul primului rând al titlului.
- Dacă la unele lățimi fotografia nu se poate muta destul fără să apară margini goale, ridic blocul de text spre mijlocul imaginii în loc să stea lipit de jos.
- Capul rămâne întreg și textul nu acoperă fața, cum e acum.

## Verificare
- Capturi de ecran la cele cinci lățimi, comparând poziția capului cu primul rând din titlu.

## Detalii tehnice
- `src/site/_components/sections/Hero.tsx`: `object-position` diferit pe breakpoint-uri `md:`/`lg:`/`xl:` pe `<Image>`; eventual `md:justify-center` sau padding-top pe containerul de text în loc de `justify-end`.

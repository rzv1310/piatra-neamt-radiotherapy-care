# Rândul „5 ★★★★★ în Google” alb

## Ce se schimbă
În prima secțiune a paginii principale, pe mobil și desktop, tot rândul devine alb:
- „5” și „în Google” albe, tot bold;
- cele cinci stele albe.

Poziția, mărimea și textul rămân aceleași. Nu schimb nimic altceva.

## Animația stelelor
Strălucirea de acum este crem deschis și nu s-ar mai vedea pe stele albe. O păstrez la fel (o singură trecere, pe rând, de la stânga la dreapta), dar în maro, ca să rămână vizibilă pe alb. Dacă preferi stele albe fără nicio animație, spune-mi la aprobare.

## Detalii tehnice
- `src/site/_components/sections/Hero.tsx`: pe paragraful recenziilor și pe blocul stelelor `text-teal-deep` devine `text-white`; culoarea stratului `hero-review-shine` trece din `var(--color-paper)` în `var(--color-teal-deep)`.
- Rândul rămâne fără `aria-label`; textul pentru cititoare de ecran rămâne „5 stele în Google”.
- Memoria „Homepage introduction” se actualizează: rând alb, strălucire maro.
- Verificare Playwright la 390 și 1280px: culoarea albă a textului și a stelelor, pozițiile neschimbate.

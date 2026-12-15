# Text recenzii: „5 ★★★★★ în Google”

## Ce se schimbă
În prima secțiune a paginii principale, rândul „recenzii Google de 5 ★★★★★” devine „5 ★★★★★ în Google”, pe mobil și desktop:
- „5” la început, bold, maro;
- cele cinci stele maro animate imediat după, cu aceeași strălucire o singură dată;
- „în Google” după stele, bold, maro.

Poziția rămâne aceeași: sub h1 pe mobil și la 20px deasupra h1 pe desktop. Nu schimb nimic altceva.

## Accesibilitate
Rândul rămâne fără `aria-label` (atributul nepermis pe paragraf). Cititoarele de ecran vor citi „5 stele în Google”: stelele rămân decorative, iar cuvântul „stele” e adăugat ca text ascuns vizual după „5”.

## Detalii tehnice
- `src/site/_components/sections/Hero.tsx`: în paragraful recenziilor, ordinea devine `<span class="font-bold">5<span class="sr-only"> stele</span></span>`, apoi blocul de stele `aria-hidden`, apoi `<span class="font-bold">în Google</span>`. Clasele paragrafului rămân neschimbate.
- Memoria „Homepage introduction” se actualizează cu noul text.
- Verificare Playwright la 390 și 1280px: ordinea vizibilă, numele accesibil „5 stele în Google”, lipsa `aria-label`, pozițiile neschimbate.

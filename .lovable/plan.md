# Secțiunea „Înainte de toate" și vocea la persoana I singular

## 1. Pagina principală, secțiunea „Înainte de toate"
Titlul și textul de sub el devin exact:

**Știu cu ce gânduri vii.**

Aceleași griji revin în aproape fiecare primă discuție. Îți răspund pe scurt, înainte să ne cunoaștem:

## 2. Din „noi" în „eu", peste tot unde sună natural
Textele în care vorbește medicul trec la persoana I singular. Exemple:
- „discutăm cu tine" → „discut cu tine"
- „îți spunem dacă radioterapia este indicată" → „îți spun dacă radioterapia este indicată"
- „le urmărim la fiecare vizită" → „le urmăresc la fiecare vizită"
- „comparăm recomandarea primită cu cea a echipei noastre" → „compar recomandarea primită cu a mea"

Se aplică în: pagina principală (întrebări frecvente, parcursul tratamentului, pregătire), paginile celor 7 tratamente și 6 afecțiuni, pagina medicului, pagina de contact și paginile cu lista de tratamente și afecțiuni.

**Rămâne la plural unde e vorba real de mai mulți oameni**, ca să nu sune fals:
- pașii făcuți de echipă: simularea CT, conturarea, calculul fizicianului medical („fizicianul calculează, iar eu aprob planul");
- colaborarea cu medicul oncolog și cu tehnicienii;
- „ne cunoaștem", „ne vedem" (sunt două persoane: medicul și pacientul).

**Nu se schimbă**: paginile legale (confidențialitate, termeni, informare, drepturi), unde vorbește cabinetul ca operator de date, și datele pentru Google, care descriu medicul la persoana a III-a.

Formulările medicale și informația rămân aceleași. Se schimbă doar persoana verbului și pronumele.

## Detalii tehnice
- `src/site/_components/sections/Ingrijorari.tsx`: titlu și text înlocuite.
- Revizuire frază cu frază în `src/site/_lib/content/**`, `src/site/_lib/faq.ts`, `concerns.ts`, `process.ts`, `src/site/_components/sections/*`, `src/site/_components/templates/*`, `src/site/pages/{home,contact,dr-tudor-ciobanu,servicii,afectiuni}.tsx`.
- Răspunsurile din întrebările frecvente apar și în datele pentru Google (FAQPage), deci se actualizează automat, identic cu textul vizibil.
- Regula se salvează în memorie: textele site-ului sunt la persoana I singular (medicul vorbește), cu plural doar pentru munca reală de echipă.

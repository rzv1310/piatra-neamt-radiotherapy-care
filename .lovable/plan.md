# Strat întunecat peste fotografia din homepage

## Modificare pe mobil
- Elimin complet cele două fundaluri estompate din spatele h1 și subtitlului.
- Elimin umbrele textelor din secțiunea de început pe mobil.
- Aplic peste întreaga fotografie un singur strat întunecat, puțin mai opac decât acum, fără pete sau umbre locale. Folosesc o opacitate de aproximativ 45%, astfel încât fotografia și chipul medicului să rămână vizibile.
- Păstrez textele, pozițiile, dimensiunile, linkurile, butonul și înălțimea secțiunii.

## Desktop
Păstrez aspectul existent de la 768px în sus. Modificarea continuă ajustarea cerută numai pentru mobil.

## Detalii tehnice
Modific numai `src/site/_components/sections/Hero.tsx`: elimin fundalurile decorative locale și dezactivez umbra moștenită pe mobil. Stratul care acoperă deja fotografia folosește acum un gradient; pe mobil îl înlocuiesc cu un strat uniform, iar pe desktop păstrez gradientul existent. Stratul decorativ nu va bloca apăsarea linkurilor.

Nu modific celelalte secțiuni, metadatele, schemele JSON-LD sau sitemapul.

## Verificare
- Verific pe mobil la 320px, 390px și 767px, inclusiv pe ecrane scurte: strat uniform pe întreaga imagine, fără umbre locale și fără suprapuneri.
- Verific că linkul către tratamente rămâne apăsabil.
- Verific la 768px și 1280px că desktopul rămâne neschimbat.
- Verific erorile raportate și testele existente ale proiectului.

# Lizibilitatea textului din homepage pe mobil

## Modificare, numai sub 768px
- Elimin umbrele aplicate literelor din h1 și subtitlu, inclusiv umbra moștenită de acestea din grupul de texte.
- Pun în spatele fiecăruia o zonă întunecată semitransparentă, cu margini estompate. Fundalul va acoperi zona textului, nu întreaga fotografie, fără chenare sau casete opace.
- Păstrez pozițiile actuale ale titlului și subtitlului, textele exacte, linkul „opțiuni de tratament”, butonul și informațiile de sub el.
- Păstrez imaginea și înălțimea secțiunii. Fundalurile nu vor intercepta apăsarea linkurilor.

## Desktop
De la 768px în sus nu schimb nimic: rămân aspectul, umbrele și poziționarea existente.

## Detalii tehnice
Modific numai `src/site/_components/sections/Hero.tsx`. În prezent, h1 și subtitlul au umbre individuale pe mobil, iar grupul părinte are o umbră comună moștenită. Dezactivez explicit umbra pe cele două texte numai pe mobil și folosesc fundaluri decorative în spatele lor, fără să modific spațiul ocupat sau mecanismul de aliniere a imaginii.

Metadatele, schemele JSON-LD, sitemapul și celelalte secțiuni rămân neschimbate.

## Verificare
- Verific vizual la 320px, 390px și 767px, inclusiv pe ecrane scurte: fundaluri discrete, text clar și fără suprapuneri.
- Confirm că h1 și subtitlul nu mai au umbre pe litere pe mobil și că linkul către tratamente poate fi apăsat.
- Verific la 768px și 1280px că aspectul desktop este neschimbat.
- Verific erorile raportate și testele existente ale proiectului.

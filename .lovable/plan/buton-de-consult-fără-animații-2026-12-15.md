# Buton de consult fără animații

## Modificarea cerută
Pe mobil și desktop, butonul „Programează un consult” din prima secțiune a homepage-ului rămâne complet nemișcat la trecerea cursorului și la apăsare. Păstrez dimensiunile, poziția, textul, culorile inițiale, colțurile și legătura telefonică. Nu modific alte butoane sau animații ale paginii.

## Implementare
- Înlocuiesc doar acest buton magnetic cu un buton obișnuit, fără deplasarea către cursor.
- Elimin pentru acest buton tranzițiile și schimbarea de fundal la trecerea cursorului sau apăsare.
- Dezactivez doar aici deplasarea și tranziția săgeții din buton.
- Păstrez marcajul de focalizare pentru utilizarea cu tastatura.

## Detalii tehnice
`Hero.tsx` folosește acum `MagneticButton`, care aplică deplasări cu arcuri la mișcarea cursorului. `ArrowIcon` are separat o deplasare la hover, iar stilul comun al butoanelor include o tranziție de culoare. Modificarea rămâne locală în homepage, fără schimbarea comportamentului componentelor comune în alte locuri.

## Verificare
Verific în pagina deschisă, pe mobil și desktop, că butonul și săgeata își păstrează poziția, dimensiunile și culoarea înainte, în timpul și după interacțiune. Verific păstrarea legăturii telefonice și rezultatul verificării proiectului.

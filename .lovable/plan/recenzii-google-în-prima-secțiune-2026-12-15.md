# Recenzii Google în prima secțiune

## Afișare
Adaug textul „recenzii Google de 5”, urmat de cinci stele grafice maro, folosind nuanța maro existentă a site-ului. Textul rămâne alb, în acord cu textele peste fotografie.

- Pe mobil, sub 768px: rândul apare imediat sub h1, aliniat cu acesta, cu un spațiu discret de 8px.
- Pe desktop, de la 768px: rândul apare deasupra h1, cu 20px între marginea sa inferioară și titlu.

## Animație aleasă
O strălucire discretă trece pe rând peste fiecare dintre cele cinci stele, o singură dată la apariția rândului. Stelele rămân maro și vizibile după animație. Nu adaug pulsații sau animație repetitivă.

Pentru vizitatorii care au activat reducerea mișcării, stelele apar fără animație. Cititoarele de ecran primesc o singură descriere: „recenzii Google de 5 stele”.

## Ce păstrez
Păstrez h1 pe două rânduri, poziția sa pe mobil și alinierea cu capul medicului pe desktop. Subtitlul, linkul fără subliniere, primul său rând pe mobil, butonul, textele de contact, fotografia și înălțimea secțiunii rămân neschimbate.

Afișez textul furnizat de tine, fără conectare la Google, fără număr de recenzii, fără link nou și fără modificarea schemelor JSON-LD. Acest rând nu verifică și nu actualizează automat nota din Google.

## Detalii tehnice
Modificarea se limitează la `Hero.tsx` și stilurile necesare animației. Titlul este acum poziționat independent pe mobil; voi grupa titlul și rândul de recenzii în aceeași ancorare mobilă, păstrând coordonatele h1. Pe desktop poziționez rândul deasupra titlului fără să deplasez restul conținutului.

Folosesc stele SVG inline și culoarea semantică `teal-deep` (#6e5a40), fără imagini externe sau biblioteci noi. Animația se aplică numai stelelor și respectă `prefers-reduced-motion`.

## Verificare
- Verific pozițiile la 320, 390, 767, 768 și 1280px, inclusiv pe telefoane cu ecran scurt.
- Confirm pe mobil că recenziile sunt sub h1, fără suprapuneri cu subtitlul.
- Măsor distanța de 20px deasupra h1 pe desktop și verific păstrarea aliniamentului fotografiei.
- Confirm cele cinci stele maro, strălucirea succesivă o singură dată și lipsa animației când mișcarea este redusă.
- Verific linkul din subtitlu și erorile de compilare după modificare.

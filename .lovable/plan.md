# Ajustări în prima secțiune

## Mobil
Ridic cu încă 10px, fără schimbarea spațiilor dintre ele:
- „Discută direct cu mine”;
- butonul „Programează un consult”;
- rândul cu medicul, specialitatea și programul.

H1, recenziile, subtitlul, fotografia și înălțimea secțiunii își păstrează pozițiile. Pe desktop nu deplasez aceste elemente.

## Culoarea recenziilor
Textul „recenzii Google de 5” devine maro pe mobil și desktop, în aceeași nuanță cu stelele existente: #6e5a40. Păstrez poziția rândului, dimensiunea textului și animația stelelor.

## Detalii tehnice
În `Hero.tsx`, schimb deplasarea mobilă a grupului de contact și a rândului medicului din -25px în -35px. În rândul recenziilor înlocuiesc culoarea albă cu `text-teal-deep`. Nu modific alte stiluri sau texte.

## Verificare
Compar pozițiile înainte și după la 320, 390 și 767px, inclusiv pe ecrane scurte: cele trei elemente trebuie să fie cu exact 10px mai sus, fără suprapuneri. Verific la 768 și 1280px că pozițiile desktopului sunt neschimbate. Confirm textul recenziilor maro pe ambele variante, păstrarea stelelor și lipsa erorilor de compilare.

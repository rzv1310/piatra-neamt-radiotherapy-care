# Ajustarea secțiunii de început din homepage

## Pe mobil, sub 768px
- Ridic h1 aproape de marginea de sus a imaginii, fără să intre sub antet. Păstrez cele două rânduri actuale și textul titlului.
- Înlocuiesc subtitlul cu textul exact:

  „Ai primit o recomandare pentru radioterapie sau ai nevoie de o a doua opinie? Îți explic ce opțiuni de tratament ai, cum se desfășoară și care sunt pașii următori.”

- Păstrez linkul către `/servicii` pe cuvintele „opțiuni de tratament”, conform noii formulări.
- Ridic subtitlul cu 30px față de poziția lui actuală, separat de mutarea h1.
- Adaug „Discută direct cu mine” imediat deasupra butonului „Programează un consult”, atât pe mobil, cât și pe desktop.
- Păstrez textul de sub buton, linkul către medic și informațiile despre program neschimbate, atât pe mobil, cât și pe desktop.
- Aplic titlului și subtitlului o umbră neagră scurtă, orientată în jos, pentru lizibilitatea fiecărei litere, inclusiv a textului linkului.
- Păstrez înălțimea secțiunii și imaginea existentă; ajustez separat pozițiile textelor, fără să ridic întregul grup împreună.

## Pe desktop, de la 768px
- Înlocuiesc subtitlul cu același text exact și păstrez linkul pe „opțiuni de tratament”; adaug și „Discută direct cu mine” imediat deasupra butonului.
- Păstrez poziționarea titlului, alinierea capului medicului, butonul, textul inferior și aspectul existent.

## Detalii tehnice
Modificările sunt limitate la `src/site/_components/sections/Hero.tsx`. În prezent, textele de pe mobil sunt ridicate împreună cu 25px, iar întregul grup este aliniat la baza imaginii. Separ poziționarea mobilă a h1, a subtitlului și a zonei butonului, păstrând mecanismul de aliniere a imaginii de la 768px în sus.

Nu modific metadatele, schemele JSON-LD, sitemapul, antetul sau celelalte secțiuni.

## Verificare
- Verific în browser la 320px, 390px și 767px: titlul aproape de partea superioară, fără suprapunere cu antetul, subtitlul ridicat cu 30px, umbrele și lipsa suprapunerilor dintre texte și buton.
- Verific la 768px și 1280px că noul subtitlu se încadrează și că poziționarea existentă a titlului și imaginii este păstrată.
- Verific destinațiile linkurilor și apăsarea butonului, apoi verific rezultatul controalelor proiectului.

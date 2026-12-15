# Eliminarea ANPC-SOL

În site există un link „ANPC-SOL” în subsol, către `https://consumer-redress.ec.europa.eu/index_ro`. Nu am găsit o pictogramă SOL separată sau alte referințe SOL în codul siteului și fișierele publice.

## Modificare
- Elimină intrarea ANPC-SOL din subsolul comun, astfel încât să dispară de pe toate paginile, pe mobil și desktop.
- Păstrează ANPC-SAL și toate celelalte linkuri și elemente ale subsolului.
- Înregistrează preferința de a nu afișa ANPC-SOL pe site.

## Verificare
- Caută din nou referințele ANPC-SOL și destinația europeană SOL pentru a confirma eliminarea completă.
- Verifică subsolul în pagina deschisă pe mobil și desktop: ANPC-SOL absent, ANPC-SAL păstrat și fără spațiu gol în listă.
- Verifică rezultatul controalelor proiectului înainte de încheiere.

## Detalii tehnice
Modificarea se limitează la eliminarea elementului de listă din `src/site/_components/layout/Footer.tsx`. Nu sunt necesare modificări la pagini, metadate sau sitemap.
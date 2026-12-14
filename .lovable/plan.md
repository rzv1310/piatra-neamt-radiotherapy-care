# Eliminarea mențiunilor Amethyst

## Schema

În schema clinicii, înlocuiesc valorile verificate din `clinic.hostClinic` cu:

- `name`: `Radioterapie Piatra Neamt`
- `url`: `https://radioterapiepiatraneamt.ro/`

Elimin profilul Amethyst din `sameAs` al medicului. Păstrez Facebook, Instagram și LinkedIn, adresa, telefonul, emailul, harta și instituțiile Iași și Bacău. Referințele medicului către clinica din schema vor indica aceeași entitate actualizată.

## Restul site-ului

Conform cererii de a nu mai exista numele sau linkurile Amethyst:

- Elimin linkul „Profil Amethyst” din footer.
- În caseta de activitate clinică din pagina medicului, înlocuiesc denumirea Amethyst cu „Radioterapie Piatra Neamt” și folosesc URL-ul indicat. Păstrez caseta pentru Bacău.
- Elimin mențiunea și linkul Amethyst din `public/llms.txt` și din comentariile sursei.
- Păstrez aspectul și celelalte texte ale site-ului, inclusiv marca afișată cu diacritice.

## Detalii tehnice

Actualizez datele comune din `clinic.ts` și `doctor.ts`, footerul și construirea linkului casetei de activitate clinică. Acea casetă folosește acum primul element din `doctor.sameAs`; o leg explicit de URL-ul clinicii, ca eliminarea profilului Amethyst să nu o redirecționeze accidental către Facebook.

Înlocuiesc testul care cere profilul Amethyst în schema cu verificări pentru numele și URL-ul solicitate și absența Amethyst în datele publice.

## Verificare

Verific schema din homepage și pagina medicului, footerul și casetele medicului pe telefon și desktop. Caut toate aparițiile rămase în sursele și fișierele publice ale site-ului, rulez testele relevante și verific rezultatul compilării. Planurile istorice nu sunt conținut public și nu vor fi rescrise.
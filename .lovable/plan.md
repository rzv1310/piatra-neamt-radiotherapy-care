# Butoanele din header: maro în loc de negru

## Ce schimb
- Butonul cu numărul de telefon și butonul meniului (cele trei linii) din header primesc fundal maro, același maro ca linia de sub header și chenarul din footer (#6e5a40). Textul și iconițele rămân albe.
- La trecerea cu mouse-ul, butoanele devin un maro puțin mai deschis (#9a8160), ca să se vadă că pot fi apăsate.
- Nu schimb nimic altceva în header și nici butonul din meniul deschis.
- Verific în browser pe desktop și pe telefon.

## Detalii tehnice
- `src/site/_components/layout/Header.tsx`: în `pillClass` (varianta dark), `bg-ink hover:bg-teal-deep` devine `bg-teal-deep hover:bg-teal`.

# Butoane rotunjite cu raza de 9px

Toate butoanele din site trec de la formă de pastilă (complet rotunde) la colțuri rotunjite de 9px.

## Ce se schimbă
- Butoanele principale din tot site-ul: „Programează un consult”, butonul de trimitere din formularul de contact și celelalte butoane cu text.
- Butonul de telefon din header și butonul de meniu hamburger.
- Butonul maro „Sună-mă” din meniul hamburger.
- Butonul „Cum ajungi” / de direcții din secțiunea Locație.

## Ce rămâne neschimbat
- Butonul WhatsApp plutitor rămâne rotund (cerc), ca iconița să arate ca WhatsApp. Pot să-l fac și pe el cu 9px dacă vrei.
- Etichetele mici (de ex. lista de afecțiuni), cerculețele cu numere și iconițele de la întrebări nu sunt butoane și rămân cum sunt.

## Detalii tehnice
- `src/site/_components/ui/Button.tsx`: `rounded-full` -> `rounded-[9px]` (acoperă toate butoanele care folosesc componenta).
- `src/site/_components/layout/Header.tsx`, `MobileMenu.tsx` (butonul hamburger și pastila de telefon), `sections/Locatie.tsx`: aceeași schimbare.
- Verificare în previzualizare pe desktop și telefon.

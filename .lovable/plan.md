# Butoane de apel și WhatsApp în pagina Contact

## Modificare
Înlocuiesc caseta Telefon de sub titlu cu un rând de două butoane:
- În stânga: buton maro „Sună-mă”, cu simbol de telefon, către `tel:+40745987084`.
- În dreapta: buton verde „WhatsApp”, cu simbolul WhatsApp, către `https://wa.me/40745987084`.

Cele două butoane au lățimi egale, aceeași înălțime și colțuri rotunjite de 9px. Rămân alăturate pe un singur rând atât pe mobil, cât și pe desktop, inclusiv la 320px.

Pe mobil rândul apare înaintea titlului „Vrei să te sunăm noi pentru o programare?” și a formularului. Pe desktop înlocuiește caseta Telefon din coloana stângă. Casetele E-mail, Program și Adresă, formularul, titlurile și butonul WhatsApp plutitor rămân neschimbate.

## Detalii tehnice
- Actualizez numai prezentarea paginii `src/site/pages/contact.tsx`, folosind numărul de telefon din datele comune ale site-ului.
- Folosesc legături stilizate ca butoane, cu texte accesibile și simboluri decorative, fără legături imbricate.
- Păstrez rândul cu două coloane la toate dimensiunile; textele scurte evită comprimarea și depășirea marginilor pe telefoanele mici.
- Nu modific formularul, trimiterea prin Netlify, metadatele sau schemele JSON-LD.

## Verificare
Verific la 320px, 390px, 767px și 1280px că butonul de apel este în stânga, WhatsApp în dreapta, fără trecere pe rânduri separate sau depășirea marginilor. Verific destinațiile, focalizarea din tastatură și păstrarea ordinii celorlalte elemente. Rulez testele existente și verific lipsa erorilor de compilare.

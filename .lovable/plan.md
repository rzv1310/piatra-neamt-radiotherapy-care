# Actualizarea paginii Contact

## Texte
- Înlocuiesc h1, pe mobil și desktop, cu „Sună pentru un consult de radioterapie în Piatra Neamț”, fără punct la final.
- Elimin integral paragraful care începe cu „Pentru programare, descrie pe scurt motivul solicitării.”
- Adaug deasupra formularului h2 „Vrei să te sunăm noi pentru o programare?”.

## Ordinea pe mobil
După introducerea paginii, conținutul va apărea astfel:
1. Caseta Telefon.
2. H2 „Vrei să te sunăm noi pentru o programare?”.
3. Formularul de contact.
4. Caseta E-mail.
5. Caseta Program.
6. Caseta Adresă.

Pe desktop păstrez organizarea în două coloane: casetele de contact în stânga și titlul h2 împreună cu formularul în dreapta. Păstrez linkurile telefonului, e-mailului și adresei.

## Formular
- Schimb fundalul formularului din maro în bej, pe mobil și desktop.
- Câmpurile rămase au fundal maro și text deschis, inclusiv la focalizare, cu un indicator de focalizare vizibil.
- Adaptez culorile etichetelor, acordului și confirmării pentru lizibilitate pe bej.
- Elimin câmpurile E-mail și Motivul solicitării. Rămân Nume, Telefon, acordul privind prelucrarea datelor și butonul de trimitere.
- Nu elimin caseta E-mail din informațiile de contact.
- Păstrez trimiterea prin Netlify Forms și comportamentul existent de confirmare și eroare.

## Detalii tehnice
- Actualizez structura paginii în `src/site/pages/contact.tsx`, fără duplicate ale formularului sau ale casetelor între versiuni.
- Actualizez câmpurile și stilurile din `src/site/_components/sections/ContactForm.tsx`.
- Elimin aceleași două câmpuri și din formularul ascuns `public/__forms.html`, folosit de Netlify pentru înregistrarea câmpurilor.
- Nu modific schemele JSON-LD, metadatele sau alte pagini.

## Verificări
- Verific pe mobil și desktop titlurile, eliminarea paragrafului, ordinea casetelor, culorile și absența câmpurilor eliminate.
- Verific lizibilitatea și focalizarea câmpurilor, acordul obligatoriu și datele trimise de formular.
- Rulez testele relevante și verific lipsa erorilor de compilare.
- Primirea efectivă a unei solicitări necesită o verificare pe site-ul republicat pe Netlify; confirmarea afișată în previzualizare nu dovedește primirea în Netlify.

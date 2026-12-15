# Contact și butoanele de programare

## Modificări
- Adaug `id="programare"` formularului vizibil din pagina Contact.
- Schimb destinația butoanelor „Programează un consult”, „Trimite o solicitare” și „Vreau să fiu sunat” în `/contact#programare`, inclusiv cele reutilizate pe paginile medicale și pe prima pagină.
- Linkul „formularul” din pagina Decontare CAS va duce tot la `/contact#programare`.
- Păstrez linkul general „Contact” din navigare și subsol către `/contact`. Butoanele telefonice și WhatsApp rămân neschimbate.
- Nu schimb aspectul, câmpurile, mesajele sau trimiterea formularului prin Netlify Forms.

## Detalii tehnice
- Formularul este în `ContactForm.tsx`; butoanele și linkul contextual sunt în `ContentPage.tsx`, `ContactCta.tsx`, pagina medicului și pagina Decontare CAS.
- Componenta de link separă deja calea de fragment. Verific navigarea către formular împreună cu mecanismul existent de derulare, fără modificări generale dacă acestea nu sunt necesare.
- Nu modific URL-ul canonic, sitemapul sau schemele JSON-LD pentru această ancoră.

## Verificare
- Actualizez testele existente care verifică destinațiile schimbate și verific identificatorul unic al formularului.
- În browser, verific pe mobil și desktop atât accesarea directă a `/contact#programare`, cât și apăsarea unui buton de programare de pe altă pagină: formularul trebuie să ajungă în zona vizibilă și să poată fi completat.
- Rulez testele proiectului și verific eventualele erori raportate după modificări.

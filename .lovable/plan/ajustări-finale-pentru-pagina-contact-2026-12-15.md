# Ajustări finale pentru pagina Contact

## Modificări vizibile
- Elimin textul „Programare și contact” de deasupra h1, pe mobil și desktop. H1 rămâne neschimbat.
- Mut breadcrumb-ul „Acasă / Contact și programare” din partea de sus a paginii la finalul conținutului Contact, imediat înaintea spațiului care desparte pagina de footer. Celelalte pagini și schema JSON-LD rămân neschimbate.
- Aplic hărții din Contact colțuri rotunjite de 10px, fără a modifica hărțile din homepage sau pagina medicului.
- Adaug sub hartă butonul „Obține indicații”, care deschide într-o filă nouă adresa Google Maps existentă a clinicii: `https://maps.app.goo.gl/AFpERQPdHds9yvhVA`.
- Păstrez cei 40px existenți sub zona hărții și adaug încă 30px înainte de footer, numai pe pagina Contact, pe mobil și desktop.

## Detalii tehnice
- Modific structura și stilurile din `src/site/pages/contact.tsx`; nu schimb footerul comun sau comportamentul general al paginilor.
- Păstrez lățimile actuale ale hărții, înălțimea sincronizată cu formularul și încărcarea condiționată de consimțământ.
- Extind testul paginii Contact pentru noul buton și poziția elementelor, apoi rulez testele existente.
- Verific în browser la 320px, 390px, 959px și 1280px: dispunerea breadcrumb-ului, colțurile hărții, destinația butonului și spațiul de deasupra footerului.

# Corecturi pe pagina „Radioterapie decontată prin CAS”

## Modificări vizibile

- În antet, butonul „Trimite o solicitare de programare” devine „Scrie-mi pe WhatsApp”, cu aspect de buton WhatsApp și legătură către `https://wa.me/40745987084`, deschisă într-o filă nouă.
- Textul „0745 987 084 · Luni-vineri, 08:00-18:00” devine „Luni-vineri, 08:00-18:00”.
- Din rezumatul „Pe scurt” se elimină integral rândul „Locul tratamentului - Piatra Neamț, Strada Ion Ionescu de la Brad 31H.”.
- Cele șapte casete cu tratamente devin o listă simplă cu marcatori. Rămân numai titlurile și linkurile către paginile tratamentelor, fără descrieri.
- Fraza despre biletul de internare devine exact: „Pentru tratamentul de radioterapie efectuat prin Programul Național de Oncologie, în regim de spitalizare de zi, nu solicităm bilet de internare.”.
- Primul pas al parcursului devine „Soliciți o programare”, urmat de „Mă suni la 0745 987 084 sau completezi formularul de programare.”. Telefonul și formularul rămân linkuri către destinațiile actuale.
- Răspunsul la „Consultația inițială de radioterapie este decontată?” devine exact: „Consultația în ambulatoriu este decontată prin CAS în condițiile aplicabile furnizorului și în baza documentelor necesare.”.
- Cele trei surse externe rămân `nofollow`, împreună cu `noopener noreferrer`. În cod sunt deja configurate astfel, deci se păstrează și se verifică toate trei, nu doar sursa Amethyst acoperită de testul actual.

## Schema și teste

- Se actualizează același răspuns FAQ în `radioterapie-decontata-cas-schema.json`, pentru ca schema să coincidă exact cu textul vizibil. Restul celor șapte entități și celelalte nouă întrebări rămân neschimbate.
- Se actualizează testul paginii pentru noile texte, eliminarea descrierilor și a rândului despre locul tratamentului, linkul WhatsApp și atributul `nofollow` pentru toate cele trei surse externe.

## Verificare

- Se rulează testele relevante și suita existentă, apoi se verifică pagina pe mobil și desktop: lista cu marcatori, butonul WhatsApp, linkurile telefon și formular, lipsa textelor eliminate și concordanța FAQ cu schema.
- Nu se modifică alte pagini, navigarea, sitemapul, data revizuirii sau celelalte scheme.

# Link Google Maps pe adresa din footer

- Transform adresa „Strada Ion Ionescu de la Brad 31H, cabinet nr. 1, 610209 Piatra Neamț” din footer într-un link către `https://maps.app.goo.gl/AFpERQPdHds9yvhVA`.
- Linkul se deschide într-o filă nouă, fără `nofollow`. Folosesc `noopener noreferrer` pentru siguranță; acestea nu împiedică urmărirea linkului de către motoarele de căutare.
- Păstrez textul, dimensiunile și culorile footerului. Nu modific hărțile sau celelalte linkuri Google Maps din site.

## Detalii tehnice

În `src/site/_components/layout/Footer.tsx`, înlocuiesc elementul `span` care afișează adresa cu un element `a`, păstrând valorile existente din `clinic` și stilul vizual al adresei.

## Verificare

Verific în pagina deschisă că întreaga adresă este un singur link, are URL-ul cerut și nu conține `nofollow`. Verific afișarea pe telefon și desktop și eventualele erori ale site-ului.

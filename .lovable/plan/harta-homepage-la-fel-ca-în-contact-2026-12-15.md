# Harta homepage la fel ca în Contact

## Modificări
- Pe mobil, harta din homepage păstrează lățimea disponibilă în secțiunea Locație și primește aceeași înălțime vizuală ca harta din Contact: 202px la 320px, 182px la 390px și 180px la 767px lățime de ecran.
- Pe desktop, harta homepage rămâne în dreapta informațiilor despre locație, la lățimea actuală. Primește înălțimea hărții din Contact: 340px la 959px și 360px la 1280px lățime de ecran.
- Harta homepage primește colțuri de 10px și același cadru fără bordură și fără spațiu interior ca în Contact, atât pentru harta încărcată, cât și pentru ecranul „Încarcă harta Google”.
- Textele, butonul „Deschide în Google Maps”, poziția desktop în dreapta și pagina Contact rămân neschimbate.

## Detalii tehnice
- Refolosesc varianta măsurată a componentei comune `MapEmbed`, cu o înălțime CSS adaptivă pentru homepage; nu modific varianta folosită de pagina medicului sau dimensiunile din Contact.
- Verific în browser homepage-ul și pagina Contact la 320px, 390px, 767px, 959px și 1280px: înălțimile egale, colțurile de 10px, poziția desktop și absența depășirilor orizontale.
- Rulez toate testele existente pentru a confirma că celelalte pagini și formularul nu sunt afectate.

# Actualizarea datelor de contact în schema

## Ce am verificat
- Schema comună include `MedicalClinic` și `Physician` și este definită în `src/site/_lib/site.ts`.
- Adresa este deja reprezentată corect prin `PostalAddress`.
- Telefonul și emailul sunt deja prezente la medic și în `ContactPoint`.
- `MedicalClinic.hasMap` folosește încă un link Google Maps diferit de cel cerut.

## Modificări
1. Înlocuiesc `MedicalClinic.hasMap` cu valoarea comună `clinic.maps.address`: https://maps.app.goo.gl/AFpERQPdHds9yvhVA.
2. Adaug același `hasMap` în schema medicului, pentru asocierea adresei cabinetului cu harta indicată.
3. Păstrez adresa ca `PostalAddress`, telefonul ca număr și emailul ca adresă simplă. În JSON-LD nu introduc etichete HTML sau linkuri `tel:` și `mailto:` în aceste câmpuri: acestea sunt pentru textul vizibil, nu pentru valorile de contact din schema.
4. Nu modific designul, textele vizibile, profilurile sociale sau celelalte date medicale.

## Verificare
- Adaug un test pentru URL-ul hărții în ambele entități și pentru păstrarea adresei, telefonului și emailului medicului.
- Rulez testele relevante și verific rezultatul compilării.
- Verific JSON-LD-ul efectiv din homepage, pagina medicului și Contact.

## Detalii tehnice
Modificarea se face în funcțiile comune `clinicSchema()` și `physicianSchema()`, astfel încât informațiile să fie consecvente pe toate paginile care includ schema comună.

# Actualizarea adresei în întregul site

Adresa afișată va fi peste tot:

„cabinet nr. 1, Strada Ion Ionescu de la Brad 31H, 610209 Piatra Neamț”

## Modificări
- Schimb ordinea în datele comune ale clinicii, punând „cabinet nr. 1” înaintea străzii.
- Folosesc adresa completă în footer, secțiunea Locație, pagina Contact și paginile legale, inclusiv în textele care acum afișează o formă prescurtată.
- Actualizez adresa din mesajul de încărcare a hărții și din `public/llms.txt`.
- Păstrez toate destinațiile linkurilor, inclusiv linkul Google Maps, precum și comportamentul și aspectul acestora.

## Detalii tehnice
Schema folosește deja datele comune ale clinicii. Câmpul `streetAddress` va fi „cabinet nr. 1, Strada Ion Ionescu de la Brad 31H”; `postalCode` rămâne „610209”, iar `addressLocality` rămâne „Piatra Neamț”. Aceste câmpuri rămân separate, conform structurii `PostalAddress`, fără linkuri HTML.

## Verificări
- Actualizez testul existent pentru adresa din schema și rulez testele.
- Verific toate paginile pentru forme vechi sau incomplete ale adresei.
- Verific în previzualizare adresa și linkurile, inclusiv afișarea pe telefon și desktop, plus schema din homepage, pagina medicului și Contact.
- Verific compilarea fără erori.

# Instituțiile din pagina medicului și schema

## Ce am verificat
- Pagina medicului construiește casetele din datele comune ale medicului.
- Caseta „Formare profesională” conține „Institutul Regional de Oncologie Iași”, momentan fără link.
- Există deja o casetă „Activitate clinică” pentru Amethyst. Linkurile din casete folosesc `nofollow` și se deschid într-o filă nouă.
- Schema medicului include formarea în `alumniOf` și clinica actuală în `hospitalAffiliation`.

## Modificări în pagină
1. Adaug peste „Institutul Regional de Oncologie Iași” linkul https://www.iroiasi.ro/, cu `nofollow noopener noreferrer`.
2. Adaug încă o casetă „Activitate clinică”, cu textul „Spitalul Județean de Urgență Bacău” și linkul https://www.spitaluljudeteanbacau.ro/compartiment-radioterapie/, cu aceleași atribute.
3. Păstrez caseta Amethyst și aspectul existent al casetelor, inclusiv aranjarea pe ecrane mici.

## Schema
- Adaug URL-ul IRO Iași la instituția de formare existentă din `alumniOf`.
- Adaug spitalul din Bacău ca `Hospital`, cu numele și URL-ul indicate, în lista `hospitalAffiliation` a medicului, păstrând referința existentă către Amethyst.
- Nu adaug statut de angajat, date de activitate, funcții sau alte informații nespecificate.
- `nofollow` se aplică linkurilor vizibile din pagină; JSON-LD păstrează URL-uri simple, fără atribute HTML.

## Detalii tehnice
Păstrez numele și URL-urile în datele comune din `src/site/_lib/doctor.ts`; pagina medicului și schema folosesc aceleași valori. Ajustez doar casetele relevante și constructorii comuni ai datelor structurate.

## Verificare
- Verific în pagina medicului, pe telefon și desktop, destinațiile linkurilor, `nofollow` și prezența ambelor casete de activitate clinică.
- Adaug teste pentru instituțiile și URL-urile din schema și păstrarea afilierii existente.
- Rulez testele și verific compilarea, plus JSON-LD-ul efectiv din homepage și pagina medicului.

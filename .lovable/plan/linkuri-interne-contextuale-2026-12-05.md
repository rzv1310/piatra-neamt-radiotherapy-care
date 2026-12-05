# Linkuri interne contextuale

## Ce am găsit

**Pagini orfane: nu există.** Toate cele 22 de pagini din sitemap primesc linkuri: meniul de sus și subsolul leagă tratamentele, afecțiunile, medicul, contactul și cele 4 pagini legale de pe fiecare pagină. Fiecare tratament și fiecare afecțiune mai primesc linkuri și din blocurile „Tehnici complementare", „Afecțiuni tratate" și „Tehnici folosite".

**Ce lipsește:**
1. Niciun link nu apare în interiorul textului. Toate sunt în blocuri de carduri sau liste la final de pagină. Google dă mai multă greutate linkurilor din frază, cu text descriptiv.
2. În corpul paginii principale nu există link către pagina „Afecțiuni" sau către afecțiunile individuale, doar către tratamente.
3. Pagina de contact nu trimite nicăieri, în afară de pagina principală și cea de confidențialitate.
4. Paginile de tratament nu trimit spre pagina medicului. Au doar semnătura medicului, fără link.

## Ce propun

1. **Linkuri în text** pe paginile de tratamente și afecțiuni, câte 2-4 pe pagină, pe cuvinte care apar deja în text (fără fraze noi). Exemple:
   - pe „Cancer de sân": „DIBH" → /servicii/dibh, „IMRT/VMAT" → /servicii/imrt-vmat;
   - pe „Radioterapie curativă": „cancerul de prostată" → /afectiuni/cancer-prostata, „simularea CT" / „verificarea imagistică" → /servicii/igrt;
   - pe „SRS": „metastaze cerebrale" → /afectiuni/tumori-cerebrale.
   Textul linkurilor va fi variat și descriptiv, nu „aici" sau „citește mai mult".
2. **„Dr. Tudor Ciobanu" devine link** către pagina medicului, la prima apariție în textul fiecărei pagini de tratament și afecțiune.
3. **Pagina principală**: în textul existent despre tratamente, numele afecțiunilor menționate devin linkuri către paginile lor.
4. **Pagina de contact**: linkuri pe cuvinte deja existente, spre „Tratamente" și spre pagina medicului.

Nu adaug texte noi și nu schimb designul. Linkurile din text arată ca restul linkurilor din site (subliniate subtil).

## Detalii tehnice
- Paragrafele din `src/site/_lib/content/**` sunt șiruri de text simple. Adaug o sintaxă minimă `[text](/cale)` interpretată de componenta care afișează paragrafele (ContentPage / Prose), randată cu `Link`.
- Datele pentru Google (FAQ, descrieri) primesc textul fără sintaxa de link, ca să rămână identic cu ce se vede.
- Test nou: fiecare link din text indică o pagină care există în sitemap și nicio pagină nu se leagă de ea însăși.

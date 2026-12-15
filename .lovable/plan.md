# Pagina „Radioterapie decontată prin CAS”

## 1. Pagina nouă
Creez pagina publică `/radioterapie-decontata-cas`, cu designul și componentele vizuale existente, folosind integral conținutul documentului furnizat:

- titlul și descrierea SEO exacte din document;
- breadcrumb „Acasă → Radioterapie decontată prin CAS”;
- H1 „Radioterapie decontată prin CAS în Piatra Neamț”;
- cele 13 secțiuni, în ordinea documentului: costuri, eligibilitate, servicii, documente, bilet de trimitere, etape, durată, afecțiuni, pacienți din alte localități, FAQ, medic, locație și programare;
- caseta „Pe scurt”, listele de documente, cele șase etape, cele 10 întrebări și răspunsuri, sursele și nota finală;
- butoanele de telefon, programare și Google Maps, cu destinațiile comune deja folosite în site.

Păstrez textul furnizat, inclusiv mențiunile Amethyst din secțiunile 05 și 12 și din lista de surse. Nu preiau reformulările opționale propuse la finalul documentului. Aplic numai convenția tipografică deja stabilită pentru site: `-` în locul liniuțelor lungi și intervale fără spații, precum `Luni-vineri, 08:00-18:00`.

## 2. Linkuri în pagina nouă
Adaug linkurile interne din tabelul documentului, fără `nofollow`, fără filă nouă și fără parametri:

- cele șapte tehnici către paginile lor de servicii și „Vezi toate tratamentele și tehnicile de radioterapie” către `/servicii`;
- „afecțiunile pentru care se poate recomanda radioterapia” către `/afectiuni`;
- cele șase afecțiuni către paginile corespunzătoare;
- „Acasă”, „Dr. Tudor Ciobanu”, „Politica editorială”, „Mai multe despre Dr. Tudor Ciobanu”, „radioterapie în Piatra Neamț” și linkurile de programare către paginile indicate;
- „formularul de programare” din secțiunea 06 către `/contact`.

Telefonul, e-mailul, adresa și butonul Google Maps folosesc datele și destinațiile comune existente. Pentru sursele externe nu inventez URL-uri; folosesc numai destinații oficiale verificabile.

## 3. Homepage, meniu și footer
- Adaug imediat după secțiunea „Tratamente” de pe homepage blocul „Poți beneficia de radioterapie decontată prin CAS în Piatra Neamț”, cu cele două paragrafe și CTA-ul din document către pagina nouă.
- Adaug „Decontare CAS” ca al cincilea element în navigarea desktop și în meniul de pe telefon.
- Adaug în footer linkul „Radioterapie prin CAS”, fără să dublez elementul „Decontare CAS” preluat din navigarea principală.
- Verific ca navigarea desktop să rămână lizibilă începând cu 768px, iar meniul mobil și butonul de telefon să rămână accesibile.

## 4. Linkuri din paginile existente
Adaug ancorele solicitate, contextual și fără să modific celelalte texte decât în punctul de inserare:

| Pagină | Anchor text |
| --- | --- |
| Contact | Ce documente sunt necesare pentru decontare? |
| Servicii | Află ce tratamente pot fi decontate prin CAS |
| Radioterapie curativă | Decontarea radioterapiei prin CAS |
| Radioterapie paliativă | Tratament decontat prin CAS |
| SRS | Condiții de decontare prin CNAS |
| SRT/SBRT | Decontarea radioterapiei stereotaxice |
| Pagina medicului | Radioterapie prin CAS în Piatra Neamț |

Toate trimit către `/radioterapie-decontata-cas`. Nu adaug linkuri suplimentare pe IMRT/VMAT, DIBH, IGRT sau paginile de afecțiuni.

## 5. Metadate și schema JSON-LD
Pagina primește canonical și `og:url` pe domeniul `radioterapiepiatraneamt.ro`, titlul și descrierea furnizate, Open Graph și Twitter Card, fără meta keywords. Atribuția HTML urmează paginile medicale: author și publisher „Radioterapie Piatra Neamt”, reviewedBy „Dr. Tudor Ciobanu”.

Construiesc o singură schemă fixă, în fișier propriu, după modelul schemelor existente și numai din textul paginii. Graful include:

- `MedicalWebPage`, `MedicalClinic`, `IndividualPhysician` + `Person`, `WebSite` și `BreadcrumbList`;
- `FAQPage` pentru cele 10 întrebări și răspunsuri;
- `RadiationTherapy` pentru tratamentul descris;
- `reviewedBy` către medic, author și publisher către clinică;
- `publishingPrinciples` către `/politica-editoriala`.

Nu includ `price: 0`, `isAccessibleForFree` și nu prezint toate serviciile drept gratuite. Păstrez formulările prudente privind eligibilitatea, consultația și condițiile de decontare.

## 6. Sitemap
Adaug URL-ul în ambele structuri existente:

- lista TypeScript folosită de verificările sitemapului;
- `public/sitemap.xml`, păstrând URL-urile, imaginile, prioritățile și datele existente.

Pentru pagina nouă folosesc data publicării conținutului, `2026-12-15`, consecvent în informația vizibilă de actualizare, schema paginii și `lastmod`. Nu introduc date generice pe celelalte pagini.

## 7. Verificări
- Teste pentru titlu, descriere, canonical, conținut, linkurile principale și schema paginii noi.
- Actualizez verificările schemelor pentru a include al 23-lea fișier JSON-LD și verific că pagina emite o singură schemă.
- Verific sitemapul rezultat: 24 de URL-uri unice, XML valid și `lastmod` corect.
- Rulez toate testele proiectului, inclusiv regulile pentru liniuțe și resurse locale.
- Verific în browser pagina nouă, secțiunea de pe homepage, meniul, footerul și linkurile adăugate la 320, 390, 768, 959 și 1280px, fără suprapuneri sau derulare orizontală.

Conținutul medical și condițiile efective ale consultației inițiale trebuie confirmate de Dr. Tudor Ciobanu înainte de publicarea pe domeniul live, conform notei din document.
# Hartă la finalul paginii Contact

## Aspect și poziție
- Adaug harta Google la finalul conținutului paginii Contact, după formular și casetele de contact, înainte de footer.
- Harta ocupă toată lățimea suprafeței albe a paginii, nu doar coloana formularului sau lățimea limitată a textului. Păstrez marginile exterioare existente ale paginii pe mobil și desktop.
- Înălțimea hărții este egală cu înălțimea casetei bej a formularului, inclusiv spațiul interior al acesteia, fără titlul h2 de deasupra.
- Egalitatea se recalculează la schimbarea dimensiunii ecranului și la modificarea înălțimii formularului, inclusiv afișarea unei erori sau a confirmării.
- Nu schimb titlurile, butoanele, formularul sau ordinea celorlalte elemente.

## Harta și consimțământul
Folosesc aceeași hartă Google ca în homepage și pagina medicului, din sursa comună existentă. Păstrez comportamentul actual de încărcare: după acceptarea cookie-urilor sau apăsarea butonului „Încarcă harta Google”. Zona de încărcare are aceeași lățime și înălțime ca harta finală, pentru a evita deplasarea conținutului.

## Detalii tehnice
- În `src/site/pages/contact.tsx` măsor caseta bej a formularului printr-o referință și `ResizeObserver`, instalat după afișarea paginii în browser.
- Adaug harta sub zona de conținut limitată ca lățime, în interiorul suprafeței albe existente, fără o nouă secțiune suprapusă la derulare.
- Extind `MapEmbed` cu o opțiune de dimensiune controlată pentru pagina Contact, care dezactivează raportul fix și înălțimea minimă de 440px doar în această utilizare. Utilizările din homepage și pagina medicului rămân neschimbate.
- Nu modific sursa hărții, politica de consimțământ, metadatele, schemele JSON-LD sau trimiterea prin Netlify.

## Verificare
- Verific pe mobil și desktop lățimea hărții, poziția înainte de footer și egalitatea cu înălțimea casetei formularului.
- Verific redimensionarea ecranului și schimbările formularului prin trimitere simulată, fără solicitări reale.
- Verific zona de încărcare și afișarea iframe-ului după apăsarea butonului, fără schimbarea dimensiunilor.
- Verific că hărțile existente din homepage și pagina medicului își păstrează dimensiunile.
- Rulez testele relevante și verific lipsa erorilor de compilare.

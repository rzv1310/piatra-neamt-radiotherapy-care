# Actualizarea textelor din pagina Decontare CAS

## Ce este deja în pagină (rămâne neschimbat)

- Secțiunea 01, primul paragraf: „Dacă ți s-a recomandat radioterapie, probabil te întrebi cât va costa tratamentul...”
- Punctul 15: rapoartele investigațiilor imagistice și imaginile, într-un singur element.
- Punctul 16: „Documentele privind ședințele anterioare de radioterapie, dacă ai mai urmat acest tratament.”
- Punctul 17: „Îți spun ce acte să aduci la prima consultație și pe care le poți aduce ulterior.”
- Punctul 22: „Eu și echipa de fizicieni medicali stabilim cum se distribuie doza de radiații...”

## Modificări de text

Secțiunea 01 - Costurile tratamentului
- „Pentru serviciile acoperite integral prin program, nu trebuie să achiți tratamentul în avans și să soliciți ulterior recuperarea banilor.” devine „Pentru ședințele decontate integral, nu plătești în avans. Centrul decontează serviciile direct cu casa de asigurări de sănătate.” Propoziția dinainte („Decontarea se realizează direct între furnizorul de servicii medicale și casa de asigurări de sănătate.”) spune același lucru, așa că o elimin pentru a nu repeta informația.
- „De aceea, este bine să verifici aceste aspecte înainte de programare.” devine „Întreabă la programare ce servicii sunt decontate și cât costă celelalte.”

Secțiunea 02 - Eligibilitate
- „Dacă încă nu știi dacă ai nevoie de radioterapie, putem discuta...” devine „Dacă ai nelămuriri, putem analiza împreună dosarul medical pentru a vedea dacă radioterapia este potrivită pentru tine.”

Secțiunea 03 - Tipuri de radioterapie
- „Disponibilitatea și condițiile de decontare ... se confirmă individual...” devine „Înainte să începi tratamentul, întreabă centrul dacă procedura recomandată este disponibilă și dacă poate fi decontată în cazul tău.”
- Cele șapte servicii, cu aceleași linkuri, grupate sub trei subtitluri:
  - În funcție de scopul tratamentului: Radioterapie curativă; Radioterapie paliativă
  - Tehnici de radioterapie: Radioterapie cu intensitate modulată (IMRT/VMAT); Radiochirurgie stereotaxică (SRS); Radioterapie stereotaxică (SRT/SBRT)
  - Metode de ghidare și control al respirației: Radioterapie ghidată imagistic (IGRT); Tehnica retenției inspiratorii profunde (DIBH)

Secțiunea 04 - Documente necesare
- „Rezultatul biopsiei sau al examenului histopatologic.” devine „Rezultatul examenului histopatologic al probei prelevate la biopsie sau în timpul operației, dacă este disponibil.”

Secțiunea 05 - Biletul de trimitere
- Conform alegerii tale: „Pentru radioterapia efectuată prin Programul Național de Oncologie, în regim de spitalizare de zi, clinica nu solicită bilet de internare.” (înlocuiește varianta cu „Centrul Amethyst precizează că...”).

Secțiunea 06 - Etapele tratamentului
- Pasul 1: „Mă poți suna la 0745 987 084 sau poți completa formularul pentru a fi contactat în vederea programării.” Numărul rămâne link de telefon, iar „formularul” rămâne link către pagina Contact.
- Pasul 2: „Discutăm despre motivele pentru care ți se recomandă radioterapia, beneficiile așteptate și posibilele efecte secundare.”
- Pasul 4: „Stabilim poziția în care vei sta în timpul ședințelor de radioterapie.”

Secțiunea 07 - Durata
- „Dacă medicul ți-a recomandat să începi urgent radioterapia, spune-mi acest lucru când mă contactezi.” Folosesc varianta la persoana întâi singular, în acord cu vocea medicului din restul siteului.

Secțiunea 08 - Afecțiuni tratate
- „Dacă diagnosticul tău nu apare în listă, poți solicita o evaluare pentru a afla dacă radioterapia te poate ajuta.”

Secțiunea 13 - Programare
- Butonul „Solicită o programare online” devine „Vreau să fiu sunat”, cu aceeași destinație (pagina Contact).

## Ce nu se schimbă

- Întrebările frecvente și schema paginii (niciun răspuns FAQ nu este atins).
- Cuprinsul, ancorele, linkurile contextuale din alte pagini, metadatele și sitemapul.

## Detalii tehnice

- Toate modificările sunt în `src/site/pages/radioterapie-decontata-cas.tsx`; lista `treatments` devine trei grupuri cu titlu și elemente, afișate cu subtitluri h3 și câte o listă.
- Actualizez aserțiunile din `src/test/cas-page.test.tsx` (pasul 1, fraza despre biletul de internare, lista de tratamente, textul butonului) și rulez toate testele, inclusiv verificarea fără liniuțe lungi.
- Actualizez nota din memorie despre formularea biletului de internare („clinica nu solicită”).
- Verific pagina în browser pe mobil și desktop.

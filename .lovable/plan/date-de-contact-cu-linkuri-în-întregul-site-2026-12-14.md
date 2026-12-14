# Date de contact cu linkuri în întregul site

## Schimbări

- Adresa cabinetului va trimite către `https://maps.app.goo.gl/AFpERQPdHds9yvhVA`, fără `nofollow`, oriunde apare în textul paginilor.
- Telefonul `+40 745 987 084` va avea link `tel:+40745987084`, iar emailul `contact@radioterapiepiatraneamt.ro` va avea link `mailto:contact@radioterapiepiatraneamt.ro`.
- Păstrez textele, aspectul, împărțirea adresei pe rânduri și linkurile deja corecte.

## Locuri confirmate pentru modificare

- În secțiunea Locație, folosită de homepage și pagina medicului, adresa, telefonul și emailul sunt acum text simplu. Adaug linkurile cerute; programul rămâne text.
- În pagina Contact, adresa este text simplu; telefonul și emailul au deja linkuri. Adaug linkul pe adresă.
- În Termeni și condiții, Politica de confidențialitate și Nota de informare pacient, adresa din paragrafe primește linkul Google Maps, inclusiv atunci când apare în forma prescurtată existentă.
- Footerul are deja cele trei linkuri corecte; le păstrez.
- Datele de contact din `public/llms.txt` primesc linkuri Markdown potrivite acestui fișier.

## Detalii tehnice

- Centralizez URL-ul folosit pentru adrese în configurația cabinetului, fără să modific URL-ul iframe-ului sau celelalte butoane Google Maps.
- Linkurile adresei se deschid într-o filă nouă cu `noopener noreferrer`, fără `nofollow`. Telefonul și emailul folosesc comportamentul normal al dispozitivului.
- În mesajul de încărcare a hărții, adresa este acum în interiorul unui buton. Separ adresa într-un link distinct de butonul de încărcare, fără linkuri imbricate în butoane, păstrând cererea de consimțământ și aspectul zonei.
- Valorile din datele structurate și metadate rămân date simple, fără HTML. Formularul Netlify rămâne neschimbat.

## Verificare

- Verific toate cele 22 de pagini din sitemap pentru apariții vizibile ale datelor de contact fără link.
- Verific destinațiile adreselor, telefonului și emailului, inclusiv în textele legale și în secțiunea Locație.
- Verific pe telefon și desktop că adresele și emailul nu depășesc ecranul și că harta se încarcă în continuare doar după acțiunea utilizatorului sau consimțământ.
- Verific erorile site-ului și testele existente relevante.

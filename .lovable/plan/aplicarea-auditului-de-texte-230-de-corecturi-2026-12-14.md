# Aplicarea auditului de texte (230 de corecturi)

## Ce fac

Aplic toate cele 230 de propuneri din CSV, în ordinea din audit:

1. Urgențe (5) - mesajele despre 112 și ajutor medical imediat, pe paginile Radioterapie paliativă, SRS, Cancer pulmonar, Tumori cerebrale, Metastaze osoase.
2. Formular (3) - fără „trimite documentele”, pentru că formularul nu are câmp de fișiere.
3. Corectură și claritate (47) - inclusiv paginile legale, doar lingvistic.
4. Revizie medicală (17).
5. Stil opțional (158) - inclusiv titlurile SEO, etichetele („Cookies” devine „Setări pentru cookie-uri”, „Email” devine „E-mail”, „&” devine „și”) și mesajele formularului la persoana a II-a singular.

Urmez regulile din audit: înlocuiesc doar fragmentul indicat, recitesc fraza întreagă, păstrez linkurile existente, schimb textele comune o singură dată, la sursă, și nu ating adresa cabinetului.

## Date structurate

Unde un text schimbat apare și în schema unei pagini (răspunsuri FAQ, descrieri, „Medic specialist radioterapie”), îl actualizez identic și acolo, ca textul afișat să coincidă cu schema. Structura schemelor rămâne neschimbată. Același lucru pentru `llms.txt`.

## Abateri de la audit

- Intervalele rămân cu „-”, nu cu „–”: „3 - 5 ședințe”, „6 - 7 săptămâni”, „Luni - vineri, 08:00 - 18:00”, „20 - 30 de fracții”. Motiv: regula ta ca în site să existe doar „-”. Afectează 8 rânduri (75, 76, 91, 97, 98, 146, 147, 192); restul textului din aceste rânduri se aplică.
- 25 de fragmente nu se regăsesc identic în cod (text întrerupt de linkuri, titluri generate automat sau formulări schimbate între timp). Le caut manual; pe cele care nu mai există le enumăr la final, fără să inventez un echivalent.

## De știut înainte să aprobi

- Câteva propuneri înlocuiesc texte dictate de tine recent: „Aceleași griji revin în aproape fiecare primă discuție.” (80), „să potrivim ora ședinței cu mijloacele de transport” (101), „Tehnicile pe care le practic” (108), „Tratamentul se face pe un accelerator liniar” (85). Le aplic conform auditului, dacă nu spui altfel.
- Cele 22 de propuneri de la Urgențe și Revizie medicală sunt marcate în audit „de validat cu medicul”. Le aplic, dar confirmarea medicală rămâne la Dr. Ciobanu.
- Datele de revizuire ale paginilor și sitemap-ul rămân neschimbate.

## Verificare

- Script care confirmă că niciun „Fragment original” nu mai apare și că fiecare „Înlocuire propusă” apare în site (cu excepțiile de mai sus).
- Testele existente (fără liniuțe lungi, scheme, imagini locale) și compilarea.
- Verificare în browser pe toate cele 22 de pagini: textele noi sunt afișate, linkurile din fraze au rămas, FAQ-urile coincid cu schema.

## Detalii tehnice

- Fișiere principale: `src/site/_lib/content/services/*.ts`, `src/site/_lib/content/conditions/*.ts`, `services.ts`, `faq.ts`, `process.ts`, `preparation.ts`, `concerns.ts`, `doctor.ts`, `clinic.ts`, `nav.ts`, `images.ts`, secțiunile `ContactForm`, `ContactCta`, `Faq`, `Ingrijorari`, `Locatie`, `CookieSettingsButton`, paginile `contact`, `dr-tudor-ciobanu`, `termeni`, `confidentialitate`, `informare-pacient`, `drepturi-pacient`, schemele `*-schema.json`, `public/llms.txt`.
- Înlocuirile exacte le aplic cu un script temporar din `/tmp` care citește CSV-ul; fragmentele nepotrivite le editez manual.
- Termenii din `autolink.ts` îi verific după schimbare, ca linkurile contextuale să nu dispară odată cu reformulările.
- Testele de schemă care compară texte fixe se actualizează la noile valori.

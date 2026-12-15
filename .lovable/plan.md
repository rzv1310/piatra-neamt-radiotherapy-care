# Adăugarea surselor externe

## Cele 13 pagini medicale
Adaug cele 39 de referințe din fișier, câte trei pe fiecare dintre cele șapte pagini de servicii și cele șase pagini de afecțiuni, în ordinea furnizată.

Fiecare pagină primește la final secțiunea „Surse și informații suplimentare”, după apelul la programare și imediat înainte de subsol. Refac designul listei din pagina Decontare CAS, fără a copia nota specifică decontării.

Fiecare link are:
- exact URL-ul furnizat, fără parametri UTM sau alți parametri adăugați;
- ancora din fișier, cu liniuța simplă `-` în locul liniuțelor tipografice, conform regulii existente a siteului;
- deschidere în tab nou prin `target="_blank"`;
- `rel="nofollow noopener noreferrer"`, ca în secțiunea CAS, fără `sponsored` sau `ugc`.

## Politica editorială
Păstrez tabelul existent și transform cele opt denumiri de organizații și resurse în linkurile indicate în fișier, cu aceleași reguli pentru destinație și tab nou. Completez denumirea OMS exact ca în fișier: „Organizația Mondială a Sănătății (OMS)”.

## Detalii tehnice
- Centralizez referințele într-un fișier de date și transmit lista fiecărei pagini prin componenta comună de conținut medical.
- Creez o secțiune reutilizabilă pentru surse, fără să modific secțiunea existentă din pagina Decontare CAS.
- Nu modific textele medicale, metadatele, schemele JSON-LD, datele de revizuire sau sitemapul.

## Verificare
- Adaug teste pentru distribuția celor 39 de URL-uri, deschiderea în tab nou, atributele `rel` și absența parametrilor UTM, `sponsored` și `ugc`.
- Verific în previzualizare toate cele 13 pagini și Politica editorială, inclusiv poziția secțiunii și aspectul pe mobil și desktop.
- Rulez toate testele existente și verific build-ul.

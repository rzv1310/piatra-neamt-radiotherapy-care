# Citations JSON-LD pentru paginile medicale

## Modificare
Pe fiecare dintre cele 13 pagini medicale, adaug proprietatea `citation` în entitatea principală `MedicalWebPage`, cu exact cele trei URL-uri corespunzătoare din tabel, în aceeași ordine ca sursele vizibile.

Identific entitatea principală prin `@id`-ul paginii curente (`...#webpage`), pentru a nu adăuga citații entităților secundare de tip `MedicalWebPage` din unele scheme de servicii.

## O singură structură de date
Folosesc lista centrală `medicalPageSources`, introdusă pentru sursele vizibile, ca unică sursă atât pentru linkurile afișate, cât și pentru valorile `citation`.

Adaug o funcție care completează schema la generarea headului rutei, fără să modifice manual cele 13 fișiere JSON și fără să mute sau să dubleze schemele existente. Pagina Decontare CAS își păstrează schema și citațiile actuale.

## Detalii tehnice
- Actualizez rutele comune `/servicii/$slug` și `/afectiuni/$slug` să emită schema completată cu citații.
- Păstrez câte un singur bloc JSON-LD pe pagină și nu modific celelalte entități, metadatele, sursele vizibile sau textele medicale.
- Actualizez regula editorială salvată, pentru a reflecta sincronizarea aprobată dintre surse și `citation`.

## Verificare
- Adaug teste care compară, pentru fiecare pagină, `citation` cu cele trei URL-uri din structura surselor vizibile și verific exemplul exact DIBH.
- Verific că schema originală nu este mutată și că entitățile secundare nu primesc proprietatea.
- Controlez în previzualizare JSON-LD-ul emis de toate cele 13 pagini și numărul blocurilor JSON-LD.
- Rulez toate testele și verific build-ul.

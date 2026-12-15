# Linkuri contextuale către Decontare CAS

## Ce adaug

Adaug câte un singur link intern către `/radioterapie-decontata-cas` pe fiecare dintre cele zece pagini indicate. Folosesc exact textul de ancoră cerut și îl introduc într-un paragraf relevant, nu în lista de pagini înrudite.

| Pagina sursă | Ancora exactă | Contextul paragrafului |
|---|---|---|
| `/servicii/imrt-vmat` | Cum verifici dacă tratamentul poate fi decontat prin CAS | desfășurarea și programarea ședințelor |
| `/servicii/igrt` | Condiții de decontare a radioterapiei | accesul la întregul parcurs de tratament în Piatra Neamț |
| `/servicii/dibh` | Ce acte îți trebuie pentru radioterapia prin CAS | organizarea și reprogramarea ședințelor |
| `/afectiuni` | Când poate fi decontată radioterapia prin CAS | paragraful final despre pașii următori |
| `/afectiuni/cancer-san` | Decontarea radioterapiei pentru cancerul de sân | programarea ședințelor și viața de zi cu zi |
| `/afectiuni/cancer-prostata` | Radioterapie pentru cancerul de prostată prin CAS | variantele de tratament și accesul la schemele scurte |
| `/afectiuni/cancer-pulmonar` | Cum poți beneficia de radioterapie prin CAS | recomandarea și accesul la tratament |
| `/afectiuni/cancer-cap-gat` | Condiții de decontare prin CAS | pregătirea, documentele și programarea dinaintea tratamentului |
| `/afectiuni/tumori-cerebrale` | Decontarea tratamentului de radioterapie | planificarea tratamentului și pașii dinaintea iradierii |
| `/afectiuni/metastaze-oligometastatice-osoase` | Radioterapie decontată prin CAS | numărul ședințelor și organizarea tratamentului |

## Cum lucrez

- Folosesc mecanismul existent de linkuri contextuale pentru paragrafele din articole și un link direct în paragraful final al paginii Afecțiuni.
- Păstrez neschimbate explicațiile medicale existente; adaug doar fraza de acces care conține ancora cerută.
- Nu adaug linkuri duplicate și nu schimb linkurile CAS deja existente pe alte pagini.
- Nu modific schemele JSON-LD, metadatele, datele de revizuire sau sitemapul.

## Verificare

- Adaug un test care verifică, pentru fiecare dintre cele zece pagini, ancora exactă, destinația și prezența linkului într-un paragraf.
- Rulez testele existente pentru linkuri, conținut și scheme.
- Verific în paginile publicate în previzualizare că toate cele zece linkuri se deschid corect și că aspectul paragraferlor rămâne lizibil pe telefon și desktop.

# Actualizarea etichetelor meta după tabel

## Domeniu

Aplic modificările exclusiv etichetelor meta HTML pentru cele 22 de pagini. Schemele JSON-LD rămân integral neschimbate, inclusiv referințele adăugate anterior pe cele 13 pagini medicale.

## Valorile finale

| Pagini | author | reviewedBy | publisher |
| --- | --- | --- | --- |
| Homepage | absent | Dr. Tudor Ciobanu | Radioterapie Piatra Neamt |
| Profil medic | absent | absent | Radioterapie Piatra Neamt |
| Contact | absent | absent | Radioterapie Piatra Neamt |
| Servicii - pagina principală | absent | Dr. Tudor Ciobanu | Radioterapie Piatra Neamt |
| Cele 7 servicii | Radioterapie Piatra Neamt | Dr. Tudor Ciobanu | Radioterapie Piatra Neamt |
| Afecțiuni - pagina principală | absent | Dr. Tudor Ciobanu | Radioterapie Piatra Neamt |
| Cele 6 afecțiuni | Radioterapie Piatra Neamt | Dr. Tudor Ciobanu | Radioterapie Piatra Neamt |
| Cele 4 pagini juridice și de informare | absent | absent | Radioterapie Piatra Neamt |

„Absent” înseamnă eliminarea etichetei, nu valoare goală și nu liniuță. Păstrez exact denumirea fără diacritice „Radioterapie Piatra Neamt” în aceste trei câmpuri.

## Detalii tehnice

- Elimin eticheta `author` comună din `src/routes/__root.tsx`, pentru a nu fi moștenită de paginile unde trebuie să lipsească.
- Înlocuiesc valoarea comună a `publisher` cu `Radioterapie Piatra Neamt`, fără un al doilea exemplar pe fiecare pagină.
- Extind mecanismul existent `buildMetadata` / `toHead` pentru a emite `meta name="author"` și `meta name="reviewedBy"` în funcție de adresa paginii, conform tabelului. `reviewedBy` este aici o etichetă meta personalizată, nu o modificare a proprietății din JSON-LD.
- Nu modific titlurile, descrierile, imaginile de distribuire, adresele canonical, textele sau aspectul site-ului. Imaginea atașată este doar referință pentru tabel și nu va fi introdusă în site.

## Verificare

- Verific în browser toate cele 22 de pagini: valorile exacte, un singur exemplar al fiecărei etichete prezente și absența etichetelor marcate ca absente.
- Compar schemele JSON-LD cu versiunea de dinaintea modificărilor, pentru a confirma că nu s-au schimbat.
- Rulez testele proiectului și verific compilarea fără erori.
- Modificarea va ajunge pe domeniul live după republicarea pe Netlify.

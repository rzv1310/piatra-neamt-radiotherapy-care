# Schema nouă pe pagina IGRT

## Ce fac

Înlocuiesc schema de pe `/servicii/igrt` cu cea trimisă. Textul paginii, FAQ-urile vizibile și celelalte scheme rămân neschimbate.

## O singură abatere de la fișier

Descrierea procedurii conține o liniuță lungă: „IGRT în Piatra Neamț – verificarea imagistică a poziției...”. O înlocuiesc cu cratimă simplă: „IGRT în Piatra Neamț - verificarea imagistică a poziției...”, după regula ta de a nu avea liniuțe lungi nicăieri în site, inclusiv în schemă. Restul rămâne exact cum l-ai trimis.

## Ce am verificat în fișierul trimis

- JSON valid, 11 entități: pagina, procedura (`RadiationTherapy`), medicul, clinica, site-ul, pagina de tratamente, breadcrumb, FAQ și trei afecțiuni (prostată, cap și gât, pulmonar).
- Cele 5 întrebări și răspunsuri coincid cuvânt cu cuvânt cu FAQ-ul afișat acum pe pagină.

## Verificare

- Test propriu pentru IGRT: 11 entități, 5 FAQ, 3 afecțiuni.
- Verificare în browser că pagina IGRT emite noua schemă și că celelalte șase pagini de tratament au schema neschimbată.

## Detalii tehnice

- `src/site/_lib/igrt-schema.json` primește conținutul fișierului, fără eticheta `<script>`, cu „–” înlocuit de „-”.
- În `src/test/home-schema.test.ts`, IGRT iese din grupul schemelor derivate.
- Regula din `AGENTS.md` și memoria: IGRT trece la schemele furnizate de proprietar (opt furnizate, trei derivate).

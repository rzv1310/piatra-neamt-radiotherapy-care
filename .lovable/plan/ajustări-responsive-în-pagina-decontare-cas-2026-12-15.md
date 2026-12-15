# Ajustări responsive în pagina „Decontare CAS”

## Modificări

- Sub 768px, h1-ul „Radioterapie decontată prin CAS în Piatra Neamț” va fi cu exact 2px mai mic decât dimensiunea actuală la fiecare lățime de ecran. De la 768px în sus rămâne neschimbat.
- Sub 768px, subtitlul va afișa exact: „Te îngrijorează costurile tratamentului? În Piatra Neamț, pacienții pot beneficia de radioterapie decontată integral prin Casa de Asigurări de Sănătate, în cadrul Programului Național de Oncologie.” Prima întrebare rămâne bold.
- Pe desktop, textul subtitlului rămâne cel actual, cu „pacienții eligibili”. Diferența dintre variante se face prin ascunderea cuvântului „eligibili” pe mobil, fără un al doilea paragraf.
- De la 768px în sus, butonul „Scrie-mi pe WhatsApp” va avea exact aceeași lățime ca butonul „Sună pentru programare” de deasupra. Grupul va păstra ordinea verticală și lățimea va fi determinată de butonul de apelare, fără o valoare fixă în pixeli.

## Verificare

- Se verifică în browser la 320, 390 și 767px: reducerea calculată de 2px a h1-ului, textul vizibil fără „eligibili”, boldul și lipsa overflowului.
- Se verifică la 768, 1036 și 1280px: h1-ul și subtitlul actuale rămân neschimbate, iar cele două butoane au lățimi egale.
- Se rulează testele existente. Nu se modifică metadata, schema, celelalte pagini sau celelalte elemente ale antetului.

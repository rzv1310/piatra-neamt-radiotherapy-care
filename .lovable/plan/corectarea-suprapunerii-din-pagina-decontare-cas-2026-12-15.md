# Corectarea suprapunerii din pagina Decontare CAS

- Activez comportamentul de derulare normală pe mobil pentru secțiunea „13 - Programare”, astfel încât containerul să folosească `static md:sticky` în loc de `sticky`.
- Pe ecranele de 320, 390 și 430 px, secțiunea „Surse și informații suplimentare” nu se va mai suprapune peste butonul „Vreau să fiu sunat”.
- Pe desktop păstrez poziționarea fixă existentă și nu modific textele, linkurile, aspectul sau celelalte secțiuni.

## Detalii tehnice

Folosesc proprietatea existentă `mobileFlow` a componentei `Plate` pe containerul întunecat al secțiunii `id="programare"` din `src/site/pages/radioterapie-decontata-cas.tsx`. Aceasta produce exact clasele `static md:sticky`, fără o modificare globală în `Plate`.

Verific în browser la 320, 390 și 430 px că ambele butoane sunt complet vizibile și că secțiunea de surse începe după ele, apoi verific și varianta desktop și rulez testele relevante.

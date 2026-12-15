# Derulare normală după prima secțiune, pe mobil

## Ce se schimbă
În pagina principală, pe telefon (sub 768px), prima secțiune cu fotografia medicului nu mai rămâne fixată în timp ce derulezi. Urcă odată cu pagina, iar a doua secțiune („Înainte de toate”) vine după ea, nu peste ea.

## Ce rămâne la fel
- Pe ecranele de la 768px în sus, suprapunerea secțiunilor rămâne ca acum.
- Pe telefon, celelalte secțiuni ale paginii principale se suprapun în continuare, începând cu a treia peste a doua.
- Spațiul dintre prima și a doua secțiune, înălțimea primei secțiuni, textele și pozițiile din ea nu se schimbă.
- Celelalte pagini nu sunt atinse.

## Detalii tehnice
- `src/site/pages/home.tsx`: pe prima `Plate` (cea cu `Hero`) adaug opțiunea existentă `mobileFlow`, care înlocuiește `sticky` cu `static md:sticky`. Aceeași opțiune este folosită deja pe secțiunea editorială din pagina medicului.
- `StackController` și `HashScroll` calculează pe baza copiilor din `main`; verific că prima secțiune nu este ascunsă greșit la derulare și că scurtăturile către `#proces`, `#despre`, `#pregatire`, `#intrebari` și `#locatie` ajung tot în locul corect pe telefon.
- `AGENTS.md`: regula pentru `mobileFlow` se extinde la prima secțiune din pagina principală.
- Memoria „Homepage introduction” primește regula: pe telefon, prima secțiune derulează normal.
- Verificare Playwright la 320, 390 și 767px (prima secțiune urcă odată cu pagina, a doua nu o acoperă) și la 768 și 1280px (suprapunerea neschimbată), cu derulare în ambele sensuri.

# Fraza despre întrebări, cu link spre afecțiuni

## Textul nou
„La consultație, la simulare și pe parcursul ședințelor, îmi poți pune orice întrebare despre **tratamentul afecțiunii tale**."

„tratamentul afecțiunii tale" devine link către pagina Afecțiuni.

## E ok așa?
Da, varianta e bună:
- e la persoana I („îmi poți pune"), la fel ca fraza de dinainte („colaborez cu fizicienii medicali"), deci textul sună consecvent, ca vorbit de medic;
- „orice întrebare" e mai cald și mai direct decât „discutăm întrebările care apar";
- textul linkului spune clar unde duce, iar pagina principală primește astfel și linkul spre Afecțiuni care îi lipsea.

O singură observație: fraza apare și pe pagina Dr. Tudor Ciobanu, în aceeași secțiune. Se schimbă în ambele locuri, cu link în ambele.

## Detalii tehnice
- `src/site/_lib/doctor.ts`: se înlocuiește al treilea element din `approach`.
- Linkul se aplică în `Despre.tsx` și `dr-tudor-ciobanu.tsx` pe fragmentul „tratamentul afecțiunii tale" → `/afectiuni`, cu același stil de link subliniat ca în restul textelor.

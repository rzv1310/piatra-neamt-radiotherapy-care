# Derulare pe mobil pentru secțiunea editorială

## Corectură
- Pe telefon, secțiunea „Responsabilitatea editorială și revizuirea medicală” va derula normal, fără să rămână fixată în timp ce secțiunea de programare vine peste ea.
- Păstrez efectul actual de suprapunere pe desktop și în celelalte secțiuni ale site-ului.
- Păstrez integral textul, linkul, culorile și spațiile secțiunii.

## Detalii tehnice
Verificarea anterioară în browser a arătat că secțiunea de programare interceptează apăsarea linkului de pe telefon. `Plate` aplică în prezent poziționare sticky tuturor secțiunilor, inclusiv celei editoriale.

Adaug în `src/site/_components/layout/Plate.tsx` o opțiune pentru derulare normală sub 768px, cu comportamentul actual păstrat implicit. Activez opțiunea numai pentru secțiunea editorială din `src/site/pages/dr-tudor-ciobanu.tsx`. Nu modific global derularea sau celelalte pagini.

## Verificare
- Verific pe telefon la 390px și 320px lățime, prin derulare și apăsare efectivă a linkului, nu doar prin tastatură.
- Confirm că secțiunea de programare nu acoperă linkul atunci când paragraful său este adus în zona vizibilă și că acesta deschide `/politica-editoriala`.
- Verific la 768px și pe desktop păstrarea comportamentului existent.
- Confirm că textul și destinația linkului sunt neschimbate și că verificarea compilării trece.

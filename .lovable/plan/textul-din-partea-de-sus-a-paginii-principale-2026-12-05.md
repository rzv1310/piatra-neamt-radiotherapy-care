# Textul din partea de sus a paginii principale

1. Textul de sub titlu devine:
   „Consultația, planificarea și ședințele de radioterapie sunt etapele îngrijirii tale. Discută direct cu mine despre diagnostic și **opțiunile de tratament**."
   „opțiunile de tratament" rămâne link către pagina Tratamente. Linkul de pe numele medicului din această frază dispare, pentru că numele nu mai apare aici.

2. Rândul mic de sub butonul „Programează un consult" („Dr. Tudor Ciobanu · Medic specialist radioterapie · program"): „Dr. Tudor Ciobanu" devine link către pagina medicului, cu același stil subliniat discret.

Astfel, legătura spre pagina medicului se păstrează în partea de sus a paginii, doar că se mută pe rândul de sub buton.

## Detalii tehnice
`src/site/_components/sections/Hero.tsx`.

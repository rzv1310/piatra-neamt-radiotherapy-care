# 20px spațiu alb între secțiunile care se suprapun la derulare

Secțiunile-card care urcă una peste alta la derulare vor avea între ele exact 20px de spațiu alb, pe orice ecran. Acum spațiul e 14px pe telefon și 48px pe ecrane mari (20px pe laptopuri cu ecran scund).

## Ce se schimbă
- Distanța verticală dintre două carduri consecutive devine 20px peste tot, pe toate paginile cu acest efect.
- Marginile albe din stânga și dreapta cardurilor rămân cum sunt.
- Cardul care urcă tot acoperă complet cardul de dedesubt când ajunge sus, ca acum.

## Verificare
- Măsor distanța dintre carduri la 390, 768, 1280 și 1920 px pe homepage și pe o pagină de tratament: 20px.
- Derulez și verific că efectul de suprapunere funcționează la fel.

## Detalii tehnice
- `src/styles.css`: o variabilă nouă `--stack-gap: 20px`, folosită pentru marginea de sus a fiecărui card din stivă în locul lui `--gap`; `--gap` rămâne pentru marginile laterale și pentru înălțimea cardurilor.
- Locul unde se aplică acum `margin-top: var(--gap)` pe cardurile din stivă (inclusiv secțiunea Tratamente cu derulare proprie) trece pe `--stack-gap`.

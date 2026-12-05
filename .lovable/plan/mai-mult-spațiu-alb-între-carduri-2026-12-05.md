# Mai mult spațiu alb între carduri

Distanța verticală dintre carduri crește la 24px pe telefon și 64px pe ecranele de la 768 px în sus (inclusiv laptopurile cu ecran scund, unde acum e 20px). Marginile albe din stânga și dreapta rămân la fel, la fel și efectul de suprapunere și cei 24px pe care îi urcă un card înainte să fie acoperit.

## Verificare
- Măsor distanța dintre carduri pe homepage și pe o pagină de tratament la 390, 1280 și 1920 px.

## Detalii tehnice
- `src/styles.css`: variabilă nouă `--stack-gap` (24px, 64px de la `md`), separată de `--gap` (marginile laterale și înălțimea cardurilor).
- `src/routes/__root.tsx`: `[&>*+*]:mt-[var(--gap)]` devine `[&>*+*]:mt-[var(--stack-gap)]`.
- `HashScroll.tsx`: calculul poziției secțiunilor folosește aceeași distanță dintre carduri, ca linkurile spre secțiuni să ajungă corect.

# Ajustarea hărții din pagina Contact

## Modificări
- Pe desktop, aliniez marginile hărții cu marginile exterioare ale casetelor de contact și ale formularului, folosind aceeași limită de lățime și aceleași margini laterale.
- Pe mobil, centrez harta și îi reduc lățimea cu aproximativ 30% față de lățimea actuală, la 70% din suprafața paginii.
- Adaug exact 40px de spațiu gol sub hartă, pe mobil și desktop, înainte de finalul suprafeței paginii.
- Păstrez înălțimea hărții egală cu înălțimea casetei formularului și nu schimb formularul, celelalte casete sau încărcarea hărții.

## Detalii tehnice
Harta este acum plasată după containerul casetelor, direct în suprafața paginii. Modific doar încadrarea ei în `src/site/pages/contact.tsx`, fără schimbarea componentei comune MapEmbed sau a măsurării formularului cu ResizeObserver. Reducerea la 70% se aplică sub 768px; de la 768px, harta urmează lățimea conținutului casetelor.

## Verificare
- Verific pagina la 320px, 390px, 767px, 959px și 1280px.
- Măsor alinierea laterală pe desktop, lățimea de 70% pe mobil și spațiul de 40px sub hartă.
- Confirm că înălțimea continuă să urmărească formularul și că nu apare derulare orizontală.
- Rulez testele relevante și verific eventualele erori după modificări.

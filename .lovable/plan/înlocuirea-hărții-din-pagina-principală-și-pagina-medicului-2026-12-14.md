# Înlocuirea hărții din pagina principală și pagina medicului

- Înlocuiesc harta din homepage și din pagina medicului cu adresa Google Maps din iframe-ul trimis, care indică „Radioterapie Piatra Neamt”.
- Păstrez dimensiunile adaptate ecranului și aspectul actual al zonei de hartă, fără a impune o lățime fixă de 600px pe telefon.
- Păstrez încărcarea la cerere sau după acceptarea cookie-urilor, încărcarea lazy și posibilitatea de afișare pe tot ecranul. Pentru noua hartă folosesc `strict-origin-when-cross-origin` și elimin bordura iframe-ului.
- Nu modific adresa cabinetului, coordonatele din schema sau butonul „Deschide în Google Maps”.

## Detalii tehnice

Secțiunea `Locatie` este folosită atât pe homepage, cât și pe pagina medicului. Înlocuiesc URL-ul comun din `clinic.maps.embed`, astfel încât ambele pagini să afișeze noua hartă. Actualizez politica de referer în `MapEmbed` la `strict-origin-when-cross-origin` și elimin bordura iframe-ului, păstrând comportamentul de consimțământ existent.

## Verificare

Verific pe telefon și desktop că, după încărcare, hărțile din homepage și pagina medicului folosesc exact URL-ul trimis și nu depășesc ecranul.

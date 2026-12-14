# Înlocuirea hărții din pagina principală

- Înlocuiesc harta din homepage cu adresa Google Maps din iframe-ul trimis, care indică „Radioterapie Piatra Neamt”.
- Păstrez dimensiunile adaptate ecranului și aspectul actual al zonei de hartă, fără a impune o lățime fixă de 600px pe telefon.
- Păstrez încărcarea la cerere sau după acceptarea cookie-urilor, încărcarea lazy și posibilitatea de afișare pe tot ecranul. Pentru noua hartă folosesc `strict-origin-when-cross-origin` și elimin bordura iframe-ului.
- Nu modific adresa cabinetului, coordonatele din schema, butonul „Deschide în Google Maps” sau harta de pe pagina medicului.

## Detalii tehnice

Secțiunea `Locatie` este folosită atât pe homepage, cât și pe pagina medicului. Adaug parametri opționali pentru sursa hărții și politica de referer, cu valorile actuale ca implicit, apoi trimit noile valori doar din homepage. Componenta `MapEmbed` păstrează comportamentul de consimțământ existent.

## Verificare

Verific pe telefon și desktop că, după încărcare, harta din homepage folosește exact URL-ul trimis, nu depășește ecranul și nu modifică harta de pe pagina medicului.

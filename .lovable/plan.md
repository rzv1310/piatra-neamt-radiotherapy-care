# Același link pentru butoanele Google Maps

## Ce am verificat
Butonul „Deschide în Google Maps” din secțiunea Locație folosește încă `clinic.maps.short`, cu un URL diferit. Secțiunea este folosită în homepage și pagina medicului.

## Modificare
- Schimb destinația butonului în `clinic.maps.address`: https://maps.app.goo.gl/AFpERQPdHds9yvhVA.
- Actualizarea se aplică în homepage și pagina medicului prin secțiunea comună.
- Păstrez aspectul, textul și deschiderea într-o filă nouă, fără `nofollow`.
- Nu modific harta încorporată sau comportamentul de consimțământ.

## Verificare
- Caut toate utilizările butoanelor Google Maps, pentru a nu rămâne destinații diferite.
- Verific în browser destinația butonului pe ambele pagini, pe telefon și desktop.
- Verific rezultatul compilării și rulez testele existente.

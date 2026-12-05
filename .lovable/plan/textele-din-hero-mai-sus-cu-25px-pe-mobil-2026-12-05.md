# Textele din hero mai sus cu 25px pe mobil

Pe telefon (sub 768 px), tot blocul de text din imaginea de sus din homepage (titlul, textul, butonul și rândul cu numele medicului) urcă cu 25px. Imaginea și înălțimea ei rămân exact la fel. De la 768 px în sus nu se schimbă nimic.

## Verificare
- La 320 și 390 px: textul e cu 25px mai sus decât acum, iar înălțimea imaginii e aceeași ca înainte.

## Detalii tehnice
- `Hero.tsx`: pe containerul de text adaug `max-md:-translate-y-[25px]`, care mută textul vizual fără să schimbe înălțimea secțiunii.

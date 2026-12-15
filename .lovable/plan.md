# Dimensiunile hărții Contact pe mobil

## Modificări
- Pe ecrane sub 768px, harta din pagina Contact și butonul „Obține indicații” de sub ea vor avea exact lățimea casetei „Adresă” de deasupra, inclusiv aceleași margini stânga și dreapta.
- Pe mobil, înălțimea hărții va fi 50% din înălțimea actuală, adică jumătate din înălțimea formularului care îi servește drept referință.
- Pe desktop, harta rămâne la lățimea și înălțimea actuale. Colțurile de 10px, cei 40px de sub hartă, butonul „Obține indicații”, breadcrumb-ul și restul paginii rămân neschimbate.

## Detalii tehnice
- Ajustez numai containerul hărții și calculul înălțimii în `src/site/pages/contact.tsx`, cu actualizare corectă și la redimensionarea ferestrei.
- Actualizez testul existent pentru regula de 50% pe mobil și păstrez verificarea înălțimii complete pe desktop.
- Verific în browser la 320px, 390px și 767px alinierea cu caseta „Adresă” și înălțimea redusă la jumătate, apoi la 959px și 1280px confirm că desktopul nu se schimbă.

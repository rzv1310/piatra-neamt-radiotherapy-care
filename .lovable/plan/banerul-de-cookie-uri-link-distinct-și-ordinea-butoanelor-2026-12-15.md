# Banerul de cookie-uri: link distinct și ordinea butoanelor

## Ce se schimbă

1. Linkul „Politica de confidențialitate” din baner
   - Textul linkului devine maro închis (culoarea titlurilor site-ului, #241C14), semibold, în loc de nuanța actuală apropiată de textul din jur.
   - Linkul rămâne subliniat permanent, nu doar la trecerea cursorului.
   - Motiv: nicio culoare lizibilă nu atinge singură diferența de 3:1 cerută față de textul gri-maro din jur (cea mai închisă ajunge la 2,8:1), așa că sublinierea permanentă este cea care rezolvă semnalarea; culoarea mai închisă îl face și mai vizibil.

2. Pe mobil (sub 640px)
   - Banerul apare centrat pe verticală și orizontală pe ecran, nu lipit de marginea de jos.
   - Butoanele își inversează ordinea: „Doar esențiale” sus, „Accept toate” jos.

3. Pe desktop (de la 640px)
   - Banerul rămâne în colțul din dreapta jos, ca acum.
   - Butoanele își inversează ordinea: „Doar esențiale” în stânga, „Accept toate” în dreapta.

Textele, culorile butoanelor, funcționarea alegerilor și harta Google rămân neschimbate.

## Detalii tehnice

- Fișier: `src/site/_components/layout/CookieConsent.tsx`.
- Link: `text-ink font-semibold underline underline-offset-2 hover:text-teal-deep`.
- Butoane: inversez ordinea în JSX („Doar esențiale” primul), păstrând `flex-col` pe mobil și `sm:flex-row` pe desktop.
- Poziționare mobil: `top-1/2 -translate-y-1/2` cu `inset-x-3`; de la `sm:` revin la `sm:top-auto sm:translate-y-0 sm:right-4 sm:bottom-4`. Animația de intrare trece pe opacitate și scalare ușoară, ca să nu intre în conflict cu centrarea (transformul de centrare pus pe un element exterior, animația pe cel interior).
- Verificare: Playwright la 390px și 1280px (poziția banerului, ordinea butoanelor, sublinierea linkului) și axe-core pe regula `link-in-text-block`; teste existente rulate.

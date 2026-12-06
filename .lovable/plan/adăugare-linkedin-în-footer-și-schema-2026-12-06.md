# Adăugare LinkedIn în footer și schema

Link: https://www.linkedin.com/in/tudor-ciobanu-39830010a/

## Ce se schimbă
- Footer: iconiță LinkedIn lângă Facebook și Instagram, același stil și aceeași culoare, se deschide în filă nouă.
- Schema medicului: LinkedIn adăugat în lista de profiluri (sameAs), lângă Facebook, Instagram și Amethyst.

## Detalii tehnice
- `src/site/_lib/doctor.ts`: adaug URL-ul în array-ul sameAs.
- `src/site/_components/layout/Footer.tsx`: link nou cu `aria-label="LinkedIn"`, `rel="noopener noreferrer"` (ca Facebook/Instagram), icon SVG LinkedIn inline.
- Verificare: footer în previzualizare și JSON-LD pe pagina medicului; build.

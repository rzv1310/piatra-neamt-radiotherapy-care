# Linkuri noi în coloana Navigare din subsol

După Tratamente, Afecțiuni, Medicul și Contact se adaugă:

- **ANPC-SAL** către https://reclamatiisal.anpc.ro/ (nofollow, se deschide în filă nouă)
- **ANPC-SOL** către https://consumer-redress.ec.europa.eu/index_ro (nofollow, se deschide în filă nouă)
- **Sitemap** către harta site-ului existentă (/sitemap.xml), link intern, fără nofollow

Aspectul este același ca la celelalte linkuri din coloană.

## Detalii tehnice
- `src/site/_components/layout/Footer.tsx`: după `primaryNav.map`, încă trei `<li>`; externele cu `<a target="_blank" rel="nofollow noopener noreferrer">`, Sitemap cu `<a href="/sitemap.xml">` (fișier static, nu rută).
- Verificare cu Playwright: href și rel pe cele trei linkuri.

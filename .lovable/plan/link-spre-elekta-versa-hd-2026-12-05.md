# Link spre Elekta Versa HD

Pe pagina principală, în secțiunea „Parcursul tău" > „Tehnologia, pe scurt", cuvintele „accelerator Elekta Versa HD" devin link către https://www.elekta.com/products/radiation-therapy/versa-hd/.

- Linkul e nofollow și se deschide într-o filă nouă.
- Textul și aspectul rămân la fel, doar cuvintele devin link (subliniat, în culoarea textului).

## Detalii tehnice
- `src/site/_components/sections/Proces.tsx`: `<a href=... target="_blank" rel="nofollow noopener noreferrer">accelerator {clinic.equipment.accelerator}</a>`.
- Verificare în previzualizare cu Playwright (href + rel).

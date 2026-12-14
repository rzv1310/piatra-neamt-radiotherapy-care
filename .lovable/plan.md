# Schema pentru pagina Cancer de sân

Adaug exact schema din fișierul atașat în `<head>` pe pagina `/afectiuni/cancer-san`, fără modificări ale textelor, aspectului sau metadatelor existente.

## Modificări
- Salvez JSON-ul atașat într-un fișier dedicat, fără etichetele `<script>`.
- Pagina folosește acum ruta comună a afecțiunilor, care nu emite JSON-LD. Adaug schema doar pentru `cancer-san`; celelalte afecțiuni rămân neschimbate.
- Schema conține 11 entități și patru întrebări FAQ. Întrebările și răspunsurile coincid cu textul existent al paginii; data revizuirii este aceeași: `2026-08-15`.

## Detalii tehnice
- Fișier nou: `src/site/_lib/cancer-san-schema.json`.
- Integrare în `head()` din `src/routes/afectiuni.$slug.tsx`, păstrând metadatele existente.
- Actualizez testul de limitare a schemelor și regula proiectului pentru această pagină.

## Verificări
- Rulez testele pentru scheme și regulile de text.
- Verific în browser că pagina are un singur bloc JSON-LD în `<head>`, identic cu fișierul trimis.
- Verific că celelalte pagini de afecțiuni nu primesc această schemă și că nu apar erori.

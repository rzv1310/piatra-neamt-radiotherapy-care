# Scheme pentru celelalte cinci pagini de afecțiuni

Adaug exact cele cinci scheme atașate în `<head>` pe paginile corespunzătoare, fără schimbări ale textelor, aspectului, linkurilor sau metadatelor existente.

## Pagini
- `/afectiuni/cancer-cap-gat`: 10 entități.
- `/afectiuni/cancer-prostata`: 11 entități.
- `/afectiuni/cancer-pulmonar`: 11 entități.
- `/afectiuni/metastaze-oligometastatice-osoase`: 12 entități.
- `/afectiuni/tumori-cerebrale`: 12 entități.

Toate fișierele sunt JSON valid și nu conțin liniuțe lungi. Fiecare schemă are patru întrebări FAQ identice cu cele din pagina sa și data revizuirii `2026-08-15`, aceeași ca în conținutul existent.

## Detalii tehnice
- Salvez fiecare JSON într-un fișier dedicat `src/site/_lib/<slug>-schema.json`, fără etichetele `<script>` și fără modificarea valorilor.
- În `src/routes/afectiuni.$slug.tsx`, aleg schema după slug, într-o listă care include și schema existentă pentru Cancer de sân.
- Păstrez schema Cancer de sân și toate celelalte scheme neschimbate. Fiecare pagină emite numai schema proprie.
- Extind testele pentru cele cinci scheme și actualizez regula proiectului privind paginile cu JSON-LD.

## Verificări
- Rulez testele proiectului și verific rezultatul verificării de compilare.
- Verific în browser toate cele șase pagini de afecțiuni: un singur bloc JSON-LD în `<head>`, identic cu fișierul destinat fiecărei pagini.
- Verific că schema Cancer de sân și schema paginii generale Afecțiuni rămân neschimbate.

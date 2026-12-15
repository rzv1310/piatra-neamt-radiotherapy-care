# Secțiune editorială în pagina medicului

## Modificări
- Adaug în pagina `/dr-tudor-ciobanu` o secțiune nouă imediat sub hartă, înaintea secțiunii finale de programare existente.
- Titlul secțiunii, ca h2, va fi „Responsabilitatea editorială și revizuirea medicală”.
- Păstrez exact cele cinci paragrafe furnizate:

Pe lângă activitatea clinică, mă ocup de verificarea și aprobarea informațiilor medicale publicate pe Radioterapie Piatra Neamț.

Îmi doresc ca explicațiile pe care le găsești aici să fie la fel de clare și de atent formulate ca cele pe care ți le-aș oferi în cabinet. De aceea, înainte de publicare, verific acuratețea informațiilor, concordanța acestora cu ghidurile clinice și modul în care sunt prezentate beneficiile, limitele și posibilele efecte adverse ale tratamentelor.

Acord o atenție deosebită întrebărilor pe care le primesc frecvent de la pacienți și de la familiile lor. Multe dintre subiectele abordate pe acest site pornesc de la aceste discuții.

Consider că fiecare pacient are dreptul să înțeleagă de ce i se recomandă un anumit tratament, ce alternative există și la ce se poate aștepta pe parcursul acestuia.

Poți afla mai multe despre procesul de redactare, sursele de documentare și verificarea informațiilor medicale în politica noastră editorială.

- În ultimul paragraf, „politica noastră editorială” va fi link către `/politica-editoriala`; punctul rămâne în afara linkului.
- Folosesc culorile, tipografia, spațierea și comportamentul secțiunilor existente, cu afișare potrivită și pe telefon.

## Detalii tehnice
Modific numai pagina din `src/site/pages/dr-tudor-ciobanu.tsx`, folosind structura `Plate` și navigarea internă deja existente. Păstrez harta, secțiunea de programare, metadatele, schema JSON-LD și sitemap-ul neschimbate.

## Verificare
- Confirm în browser poziționarea sub hartă și înaintea secțiunii finale de programare.
- Verific titlul, toate cele cinci paragrafe și accesarea linkului către politica editorială.
- Verific afișarea pe desktop și telefon și rezultatul compilării.

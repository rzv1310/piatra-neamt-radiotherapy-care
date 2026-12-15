# Actualizarea introducerii pentru cancerul de prostată

## Modificare
Pe pagina `/afectiuni/cancer-prostata`, înlocuiesc integral paragraful actual din introducere cu cele trei paragrafe furnizate, păstrând exact formulările și punctuația:

1. Radioterapia ca opțiune cu intenție curativă și comparația nuanțată cu intervenția chirurgicală.
2. Factorii de care depinde alegerea tratamentului și explicațiile oferite la consultație.
3. Desfășurarea ambulatorie a radioterapiei și întoarcerea acasă în aceeași zi.

## Detalii tehnice
- Actualizez conținutul din `src/site/_lib/content/conditions/cancer-prostata.ts`.
- Permit introducerii comune să afișeze mai multe paragrafe, fără să schimb aspectul sau introducerile celorlalte pagini.
- Păstrez poziția introducerii, data revizuirii, metadatele, schema JSON-LD, întrebările frecvente și restul textelor neschimbate.

## Verificare
- Deschid pagina în previzualizare și verific cele trei paragrafe pe mobil și desktop.
- Verific că vechiul text nu mai apare și că celelalte pagini de afecțiuni își păstrează introducerile.
- Rulez testele existente și verific build-ul.

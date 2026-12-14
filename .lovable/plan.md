# Schema pentru pagina Contact

## Ce se schimbă
Adaug în `<head>` pe pagina `/contact` un singur bloc `application/ld+json`, cu schema exactă din fișierul trimis, fără modificarea valorilor.

Pagina Contact nu are acum schema proprie. Schema din homepage și cea din pagina medicului rămân neschimbate. Nu adaug schema pe celelalte pagini și nu modific textele, aspectul sau formularul de contact.

## Detalii tehnice
- Salvez conținutul JSON din fișierul trimis în `src/site/_lib/contact-schema.json`, eliminând doar etichetele `<script>` din jur.
- În `src/routes/contact.tsx`, păstrez metadatele existente și adaug schema prin `head().scripts`, la fel ca pe pagina medicului.
- Actualizez testele și regula proiectului astfel încât schema fixă să fie permisă numai pe homepage, pagina medicului și Contact.

## Verificare
- Verific validitatea JSON și egalitatea cu schema trimisă.
- Rulez testele relevante și verific compilarea.
- Verific în previzualizare că `/contact` are un singur bloc de schemă în `<head>`, identic cu cel trimis, iar celelalte pagini păstrează comportamentul actual.

## De reținut
Schema este text fix. Modificările ulterioare ale datelor de contact sau programului vor necesita actualizarea separată a schemei. Pentru site-ul live va fi necesară republicarea pe Netlify.

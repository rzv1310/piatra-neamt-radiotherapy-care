# Actualizarea specialității în schema

## Modificări
În schema fixă din homepage am identificat două apariții ale `medicalSpecialty` și șapte ale `relevantSpecialty`, toate în `src/site/_lib/home-schema.json`.

Înlocuiesc toate cele nouă obiecte cu valoarea text cerută:

```json
"medicalSpecialty": "https://schema.org/Oncologic"
```

```json
"relevantSpecialty": "https://schema.org/Oncologic"
```

Restul schemei rămâne neschimbat. Schema rămâne doar în `<head>` pe homepage; nu adaug schema pe celelalte pagini.

## Verificări
- Verific toate cele nouă valori și validitatea JSON-ului.
- Rulez testele existente și verific compilarea.
- Verific în previzualizare că schema din `<head>` folosește valorile text, fără obiectele `@id` pentru aceste două câmpuri.

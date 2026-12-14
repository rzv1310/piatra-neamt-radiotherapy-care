# Înlocuirea integrală a celor trei scheme

Înlocuiesc schemele existente cu cele din fișierele atașate, exclusiv pe:
- `/servicii/radioterapie-paliativa`
- `/servicii/srs`
- `/servicii/srt-sbrt`

Cele trei fișiere conțin JSON valid, diferit de schemele actuale, fără liniuțe lungi. Fiecare conține patru întrebări FAQ.

## Modificări

Înlocuiesc integral conținutul celor trei fișiere `*-schema.json` corespunzătoare, păstrând exact datele din atașamente. Nu adaug scheme în paralel: fiecare pagină va avea un singur bloc JSON-LD în `<head>`, cu noua schemă.

Textele vizibile, metadatele, aspectul și schemele celorlalte pagini rămân neschimbate.

## Detalii tehnice

Ruta comună a serviciilor selectează deja câte o schemă din fișierul corespunzător și emite un singur bloc. Păstrez acest mecanism. Actualizez testele relevante și regula privind schemele furnizate de proprietar pentru SRS și SRT/SBRT.

## Verificări

- Compar datele salvate cu JSON-ul fiecărui atașament.
- Verific în browser că fiecare dintre cele trei pagini are exact un bloc JSON-LD, în `<head>`, identic cu noul fișier.
- Verific că celelalte patru scheme de servicii au rămas neschimbate.
- Rulez testele și verific eventualele erori de compilare.

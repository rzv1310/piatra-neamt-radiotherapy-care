# Corectarea sursei Amethyst din schema paginii Decontare CAS

## Modificare

- În `src/site/_lib/radioterapie-decontata-cas-schema.json`, înlocuiesc exclusiv al treilea URL din proprietatea `citation` cu `https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/radioterapie/`.
- Păstrez neschimbate primele două URL-uri din `citation`, URL-ul general din `mentions`, restul schemei JSON-LD și toate textele vizibile ale paginii.
- Actualizez valoarea așteptată corespunzătoare în testul existent din `src/test/cas-page.test.tsx`.

## Verificare

- Rulez testul paginii Decontare CAS și suita de teste, apoi verific build-ul.

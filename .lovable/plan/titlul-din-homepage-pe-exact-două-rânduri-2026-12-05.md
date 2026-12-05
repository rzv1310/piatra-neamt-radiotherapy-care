# Titlul din homepage pe exact două rânduri

Pe orice ecran, titlul mare din imaginea de sus din homepage va arăta așa:

```text
Radioterapie în Piatra Neamț
cu Dr. Tudor Ciobanu
```

Fără punct la final.

## Ce se schimbă
- Textul titlului devine „Radioterapie în Piatra Neamț cu Dr. Tudor Ciobanu” (fără punct), rupt mereu după „Neamț”.
- Fiecare rând stă întreg, fără să se rupă mai departe.
- Pe ecranele înguste (telefon, tabletă mică) literele titlului se micșorează cât e nevoie ca „Radioterapie în Piatra Neamț” să încapă pe un rând. Pe ecranele mari dimensiunea rămâne cea de acum.
- Pe ecrane medii, blocul de text se lățește puțin ca primul rând să încapă la mărimea actuală.
- Alinierea capului medicului cu primul rând (de la 768 px în sus) rămâne, se recalculează singură.

## Verificare
- Capturi la 390, 768, 1024, 1280, 1440 și 1920 px: exact două rânduri, cu textul de mai sus, nimic tăiat și fața medicului neacoperită.

## Detalii tehnice
- `Hero.tsx`: h1 primește două `<span className="block whitespace-nowrap">`; cititorii de ecran și Google citesc tot textul ca o singură frază.
- `TextReveal` acceptă `text` doar ca șir de caractere; adaug o variantă ce primește conținut (children) sau un separator de rând, fără să schimb celelalte titluri.
- Mărimea fontului: `clamp()` legat de lățimea ecranului (vw), calibrat ca primul rând să încapă de la 320 px în sus; `max-w` al blocului de text ajustat pe `md`.

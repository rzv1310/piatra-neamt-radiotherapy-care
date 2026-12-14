# Schema nouă pe pagina DIBH

## Ce fac

Înlocuiesc schema de pe `/servicii/dibh` cu cea trimisă, exact, fără modificări de conținut. Textul paginii, FAQ-urile vizibile și celelalte scheme rămân neschimbate.

## Ce am verificat în fișierul trimis

- JSON valid, 9 entități: pagina, procedura medicală, medicul, clinica, site-ul, pagina de tratamente, breadcrumb, FAQ, afecțiunea Cancer de sân.
- Cele 4 întrebări și răspunsuri coincid cuvânt cu cuvânt cu FAQ-ul afișat acum pe pagină.
- Nu conține liniuțe lungi sau intervale cu spații.
- Diferență față de schema actuală: tratamentul este descris ca `MedicalProcedure` în loc de `RadiationTherapy`. O păstrez așa cum ai trimis-o.

## Verificare

- Test actualizat pentru DIBH: 9 entități, `MedicalProcedure`, 4 FAQ, 1 afecțiune.
- Verificare în browser că pagina DIBH emite exact noua schemă și că celelalte șase pagini de tratament au schema neschimbată.

## Detalii tehnice

- `src/site/_lib/dibh-schema.json` primește conținutul fișierului, fără eticheta `<script>`.
- În `src/test/home-schema.test.ts`, DIBH iese din grupul celor cinci scheme derivate și primește un test propriu.
- Regula din `AGENTS.md` și memoria: DIBH trece la schemele furnizate de proprietar (șapte furnizate, patru derivate).

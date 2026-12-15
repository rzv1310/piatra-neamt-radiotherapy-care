# Disclaimer comun pentru secțiunile de surse

- Adaug textul integral trimis la finalul secțiunii „Surse și informații suplimentare” de pe cele 13 pagini medicale individuale, imediat după lista de linkuri.
- Înlocuiesc disclaimerul existent din pagina Decontare CAS cu același text, fără a păstra vechea formulare.
- Folosesc o singură constantă pentru text, reutilizată de componenta comună și de pagina Decontare CAS, ca formularea să rămână identică pe toate cele 14 pagini.
- Păstrez stilul actual al notei de subsol din secțiunea de surse și nu modific linkurile, datele de revizuire, metadatele sau schemele JSON-LD.

## Detalii tehnice

Adaug disclaimerul în `SourcesSection` și îl reutilizez în `radioterapie-decontata-cas.tsx`. Extind testele existente pentru a verifica textul exact pe componenta comună și pe pagina CAS, precum și eliminarea vechiului disclaimer.

Verific în browser câte o pagină de serviciu, una de afecțiune și pagina Decontare CAS, pe mobil și desktop, apoi rulez testele relevante.

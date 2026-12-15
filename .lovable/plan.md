# Re aranjarea antetului paginii Cancer de prostată

## Modificări

- Pe desktop, titlul rămâne în coloana din stânga, iar în dreapta apar numai primul paragraf introductiv, mențiunea de revizuire medicală și cele două butoane.
- Celelalte două paragrafe introductive trec sub zona cu titlul și primul paragraf, eliminând spațiul gol mare de sub titlu.
- Pe mobil, ordinea devine: primul paragraf, butonul „Programează un consult”, celelalte două paragrafe, mențiunea de revizuire medicală și butonul „Sună-mă”.
- Conținutul, linkurile, schema JSON-LD și celelalte pagini medicale rămân neschimbate.

## Detalii tehnice

- Ajustez structura antetului din `ContentPage` pentru a permite această aranjare numai pe pagina `cancer-prostata`, fără butoane duplicate în pagină.
- Păstrez stilurile și comportamentele existente ale butoanelor și ale mențiunii de revizuire.
- Verific în browser pe mobil și desktop ordinea elementelor, poziția butonului de programare și absența erorilor.
- Rulez testele existente și verific rezultatul construirii paginii.

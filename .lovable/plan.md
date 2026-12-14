# Intervale fără spații

## Ce fac

Scot spațiile din jurul cratimei în toate intervalele din site, păstrând cratima simplă „-”:

- „3 - 5 ședințe” devine „3-5 ședințe” (FAQ homepage, lista de tratamente, pagina SRT/SBRT, Cancer pulmonar)
- „6 - 7 săptămâni” devine „6-7 săptămâni” (FAQ homepage)
- „20 - 30 de fracții” devine „20-30 de fracții” (SRT/SBRT)
- „Luni - vineri, 08:00 - 18:00” devine „Luni-vineri, 08:00-18:00” (hero, footer, Contact, Locație, butonul de programare)

Aceleași valori se schimbă și în schema homepage-ului (răspunsul FAQ „Cât durează un tratament complet?”) și în `llms.txt`, ca textul afișat să coincidă cu schema.

## Ce nu se schimbă

- Cratimele folosite ca pauză în frază („Tratament fracționat - de obicei...”) rămân cu spații.
- Adresa, telefonul și restul textelor.

## Verificare

- Căutare în cod: niciun interval cu spații rămas.
- Testele existente și compararea FAQ-ului cu schema.
- Verificare în browser pe homepage, Contact, SRT/SBRT și Cancer pulmonar.

## Detalii tehnice

Fișiere: `src/site/_lib/clinic.ts` (`hours.days`, `hours.time`), `faq.ts`, `services.ts`, `content/services/srt-sbrt.ts`, `content/conditions/cancer-pulmonar.ts`, `home-schema.json`, `public/llms.txt`. Regula din `AGENTS.md` și memoria despre cratime primesc precizarea „intervale fără spații”.

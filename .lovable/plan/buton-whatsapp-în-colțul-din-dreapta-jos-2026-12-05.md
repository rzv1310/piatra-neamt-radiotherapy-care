# Buton WhatsApp în colțul din dreapta jos

Pe toate paginile apare un buton rotund verde cu iconița WhatsApp, fix în colțul din dreapta jos. Butonul rămâne pe loc când derulezi.

- La apăsare se deschide conversația WhatsApp cu numărul +40 745 987 084: aplicația pe telefon, WhatsApp Web pe calculator. Se deschide într-o filă nouă.
- Culoarea e verdele WhatsApp, cu o umbră ușoară.
- Cât timp e afișat mesajul despre cookie-uri, butonul stă sub acel mesaj, ca să nu îl acopere.
- Pentru cititoarele de ecran, butonul are numele „Scrie-mi pe WhatsApp”.

## Detalii tehnice
- Componentă nouă `src/site/_components/layout/WhatsAppButton.tsx`: `<a href="https://wa.me/40745987084" target="_blank" rel="noopener noreferrer">`, cu `fixed bottom-4 right-4 z-50`, 56px, iconiță SVG WhatsApp inline (lucide nu are logo-ul WhatsApp). Numărul vine din `clinic.contact.phoneHref`, fără „+”.
- Montată în `src/routes/__root.tsx`, lângă `CookieConsent`. Bannerul de cookie are z-[55], deci rămâne deasupra butonului.
- Verificare cu Playwright pe calculator și pe telefon: butonul se vede și are adresa corectă.

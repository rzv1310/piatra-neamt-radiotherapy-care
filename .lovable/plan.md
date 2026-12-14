# Formularea adresei în politica de confidențialitate

## Ce fac

În secțiunea „Operatorul de date” din pagina Confidențialitate, prima frază devine:

Radioterapie Piatra Neamț, cu punctul de lucru la adresa „cabinet nr. 1, Strada Ion Ionescu de la Brad 31H, 610209 Piatra Neamț, județul Neamț”.

- „în” devine „la adresa”, iar adresa este pusă între ghilimele românești, cu „județul Neamț” inclus în ele.
- Adresa rămâne link către Google Maps, ca în restul site-ului. Ghilimelele stau în afara linkului, iar „județul Neamț” intră în link, ca tot ce e între ghilimele să fie un singur element.
- Fraza următoare („Pentru orice solicitare privind protecția datelor...”) rămâne neschimbată.

## Verificare

Verific în browser că textul apare exact ca mai sus și că linkul adresei duce la aceeași hartă.

## Detalii tehnice

Fișier: `src/site/pages/confidentialitate.tsx`. Valorile vin în continuare din `clinic.street`, `clinic.postalCode`, `clinic.locality`, `clinic.county` și `clinic.maps.address`.

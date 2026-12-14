# Actualizarea textului din homepage

În secțiunea „Tehnologia, pe scurt”, textul verificat folosește acum „accelerator Elekta Versa HD”, cu link nofollow.

## Modificare

Textul va fi exact:

„Tratamentul se face pe un accelerator liniar Elekta Versa HD, cu verificare imagistică înaintea fiecărei ședințe. Tehnologia rămâne însă doar instrumentul: planul și deciziile sunt ale echipei medicale.”

Întreaga expresie „accelerator liniar Elekta Versa HD” va rămâne link către https://www.elekta.com/products/radiation-therapy/versa-hd/, cu nofollow și deschidere într-o filă nouă. Aspectul și restul conținutului rămân neschimbate.

## Detalii tehnice

În `src/site/_components/sections/Proces.tsx`, adaug „liniar” în textul linkului, păstrând valoarea comună `clinic.equipment.accelerator` și atributele existente ale linkului.

## Verificare

Verific în previzualizare textul complet, expresia legată, destinația și atributul nofollow. Verific și rezultatul compilării după modificare.
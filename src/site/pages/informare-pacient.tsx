import type { Metadata } from "../next";
import { LegalArticle } from "../_components/sections/LegalArticle";
import { clinic } from "../_lib/clinic";
import { LEGAL_INDEXABLE, buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Notă de informare pentru pacienți · Radioterapie Piatra Neamț" },
  description:
    "Informare privind prelucrarea datelor cu caracter personal ale pacienților în contextul actului medical de radioterapie, conform GDPR.",
  path: "/informare-pacient",
  type: "article",
  noIndex: !LEGAL_INDEXABLE,
});

export default function Page() {
  return (
    <LegalArticle title="Notă de informare pentru pacienți" path="/informare-pacient">
      <p>
        Această notă informează pacienții și aparținătorii cu privire la modul
        în care sunt prelucrate datele cu caracter personal și datele medicale
        în cadrul consultațiilor și tratamentelor de radioterapie efectuate în{" "}
        {clinic.locality} (<a href={clinic.maps.address} target="_blank" rel="noopener noreferrer">{clinic.street}, {clinic.postalCode} {clinic.locality}</a>), în conformitate cu Regulamentul
        (UE) 2016/679 (GDPR) și Legea nr. 95/2006.
      </p>

      <h2>Categorii de date prelucrate</h2>
      <ul>
        <li>Date de identificare și de contact ale pacientului și ale aparținătorilor.</li>
        <li>
          Date medicale: anamneză, rezultat histopatologic, investigații
          imagistice (CT, RMN, PET-CT), plan de tratament dozimetric, imagini de
          verificare și evoluție clinică.
        </li>
        <li>
          Documente administrative necesare actului medical (bilet de trimitere,
          dovada calității de asigurat, consimțământ informat).
        </li>
      </ul>

      <h2>Scopul și temeiul juridic</h2>
      <p>
        Datele sunt prelucrate exclusiv pentru evaluarea oncologică, stabilirea indicației și a planului de radioterapie, desfășurarea ședințelor,
        monitorizarea după tratament și îndeplinirea obligațiilor legale din
        domeniul sănătății, în temeiul art. 6 alin. (1) lit. b și c și al art. 9
        alin. (2) lit. h din GDPR.
      </p>

      <h2>Confidențialitate și destinatari</h2>
      <p>
        Datele medicale sunt protejate de secretul profesional. La ele are acces numai personalul implicat în îngrijirea dvs. (medic radioterapeut,
        fizicieni medicali, tehnicieni, personal autorizat). Comunicarea către
        medicul oncolog curant sau către autorități (CNAS, DSP, CNCAN, ANMCS) se
        face exclusiv în condițiile legii sau cu acordul dvs.
      </p>

      <h2>Consimțământ informat și decizii clinice</h2>
      <p>
        Toate deciziile terapeutice sunt luate de medic împreună cu echipa
        multidisciplinară, fără decizii medicale automate sau profilare. Înainte
        de începerea tratamentului, primiți explicații complete și semnați formularul de consimțământ informat prevăzut de lege.
      </p>

      <h2>Drepturi și contact</h2>
      <p>
        Pentru acces la datele dvs., rectificare sau orice întrebare legată de
        prelucrarea datelor personale, ne puteți scrie la{" "}
        <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>{" "}
        sau suna la{" "}
        <a href={`tel:${clinic.contact.phoneHref}`}>{clinic.contact.phone}</a>.
        De asemenea, aveți dreptul de a vă adresa ANSPDCP.
      </p>
    </LegalArticle>
  );
}

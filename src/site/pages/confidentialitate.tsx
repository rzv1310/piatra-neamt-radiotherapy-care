import type { Metadata } from "../next";
import { LegalArticle } from "../_components/sections/LegalArticle";
import { clinic } from "../_lib/clinic";
import { LEGAL_INDEXABLE, buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Politica de confidențialitate · Radioterapie Piatra Neamț" },
  description:
    "Modul în care colectăm, prelucrăm și protejăm datele personale ale pacienților și vizitatorilor, conform GDPR.",
  path: "/confidentialitate",
  type: "article",
  noIndex: !LEGAL_INDEXABLE,
});

export default function Page() {
  return (
    <LegalArticle title="Politica de confidențialitate" path="/confidentialitate">
      <p>
        Această politică descrie modul în care {clinic.name} prelucrează și
        protejează datele cu caracter personal atunci când accesați acest site,
        completați formularul de contact sau programați o consultație de
        radioterapie, în conformitate cu Regulamentul (UE) 2016/679 (GDPR) și
        legislația din România.
      </p>

      <h2>Operatorul de date</h2>
      <p>
        {clinic.name}, cu punctul de lucru în <a href={clinic.maps.address} target="_blank" rel="noopener noreferrer">{clinic.street}, {clinic.postalCode}{" "}
        {clinic.locality}</a>, județul {clinic.county}. Pentru orice solicitare
        privind protecția datelor ne puteți contacta la{" "}
        <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>{" "}
        sau telefonic la{" "}
        <a href={`tel:${clinic.contact.phoneHref}`}>{clinic.contact.phone}</a>.
      </p>

      <h2>Ce date colectăm</h2>
      <ul>
        <li>
          Date de identificare și de contact transmise prin formular sau telefonic:
          nume, prenume, număr de telefon, adresă de e-mail și mesajul dvs.
        </li>
        <li>
          Date privind starea de sănătate comunicate voluntar în vederea
          programării și evaluării medicale (diagnostic, documente medicale,
          investigații imagistice).
        </li>
        <li>
          Date tehnice strict necesare funcționării și securității site-ului
          (jurnale de acces ale serverului).
        </li>
      </ul>

      <h2>Scopurile și temeiurile juridice ale prelucrării</h2>
      <ul>
        <li>
          Răspunsul la solicitările de programare și comunicarea cu pacienții
          sau aparținătorii (art. 6 alin. (1) lit. a și b din GDPR).
        </li>
        <li>
          Acordarea serviciilor medicale de radioterapie, planificarea
          tratamentului și evidența medicală (art. 9 alin. (2) lit. h din GDPR
          și Legea nr. 95/2006).
        </li>
        <li>
          Îndeplinirea obligațiilor legale aplicabile unităților și cadrelor
          medicale (art. 6 alin. (1) lit. c din GDPR).
        </li>
      </ul>

      <h2>Cookie-uri și servicii terțe</h2>
      <p>
        Site-ul utilizează doar cookie-uri tehnice esențiale și nu folosește
        cookie-uri de profilare sau publicitate. Harta Google Maps se încarcă numai după ce apăsați butonul de încărcare, pentru a limita transferul de
        date către terți.
      </p>

      <h2>Durata stocării</h2>
      <p>
        Solicitările transmise prin formularul de contact sunt păstrate doar atât timp cât este necesar pentru a gestiona programarea și a respecta obligațiile legale aplicabile. Documentele medicale se păstrează conform termenelor
        prevăzute de legislația sanitară din România.
      </p>

      <h2>Drepturile dumneavoastră</h2>
      <p>
        Aveți dreptul de acces, rectificare, ștergere (în limitele legii),
        restricționare a prelucrării, opoziție, portabilitate și retragere a
        consimțământului, precum și dreptul de a depune o plângere la
        Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter
        Personal (ANSPDCP). Pentru exercitarea acestor drepturi, scrieți-ne la{" "}
        <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>.
      </p>
    </LegalArticle>
  );
}

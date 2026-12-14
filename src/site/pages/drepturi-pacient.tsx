import type { Metadata } from "../next";
import { LegalArticle } from "../_components/sections/LegalArticle";
import { clinic } from "../_lib/clinic";
import { LEGAL_INDEXABLE, buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Drepturile pacientului · Radioterapie Piatra Neamț" },
  description:
    "Drepturile pacientului în cadrul consultațiilor și tratamentelor de radioterapie, conform Legii nr. 46/2003 și legislației din România.",
  path: "/drepturi-pacient",
  type: "article",
  noIndex: !LEGAL_INDEXABLE,
});

export default function Page() {
  return (
    <LegalArticle title="Drepturile pacientului" path="/drepturi-pacient">
      <p>
        Pacienții beneficiază de toate drepturile garantate de Legea nr. 46/2003
        privind drepturile pacientului, Legea nr. 95/2006 privind reforma în
        domeniul sănătății și Regulamentul (UE) 2016/679 (GDPR), pe toată durata
        evaluării și a tratamentului de radioterapie.
      </p>

      <h2>Principalele drepturi</h2>
      <ul>
        <li>
          Dreptul de a primi, într-un limbaj clar și pe înțelesul dumneavoastră, informații despre diagnostic, opțiunile de tratament, riscuri, beneficiile așteptate și efectele secundare.
        </li>
        <li>
          Dreptul de a accepta, de a refuza sau de a întrerupe o procedură medicală după ce ați primit toate informațiile necesare.
        </li>
        <li>
          Dreptul la o a doua opinie medicală înainte de a lua o decizie de
          tratament.
        </li>
        <li>
          Dreptul la confidențialitatea informațiilor medicale și la secret
          profesional.
        </li>
        <li>
          Dreptul de a consulta propriul dosar medical și de a primi copii ale documentelor medicale, în condițiile legii.
        </li>
        <li>
          Dreptul la respect, demnitate, intimitate și îngrijire fără
          discriminare.
        </li>
      </ul>

      <h2>Exercitarea drepturilor și sesizări</h2>
      <p>
        Pentru orice solicitare sau nelămurire legată de aceste drepturi, puteți
        discuta direct cu medicul sau ne puteți contacta la{" "}
        <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>{" "}
        ori telefonic la{" "}
        <a href={`tel:${clinic.contact.phoneHref}`}>{clinic.contact.phone}</a>.
        De asemenea, pacienții se pot adresa Direcției de Sănătate Publică (DSP)
        Neamț, Colegiului Medicilor din România sau ANSPDCP (pentru chestiuni privind protecția datelor).
      </p>
    </LegalArticle>
  );
}

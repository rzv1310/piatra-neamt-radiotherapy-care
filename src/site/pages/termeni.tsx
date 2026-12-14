import type { Metadata } from "../next";
import { LegalArticle } from "../_components/sections/LegalArticle";
import { clinic } from "../_lib/clinic";
import { LEGAL_INDEXABLE, buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Termeni și condiții · Radioterapie Piatra Neamț" },
  description:
    "Termenii de utilizare a site-ului radioterapiepiatraneamt.ro și condițiile generale de informare și programare.",
  path: "/termeni",
  type: "article",
  noIndex: !LEGAL_INDEXABLE,
});

export default function Page() {
  return (
    <LegalArticle title="Termeni și condiții" path="/termeni">
      <p>
        Acești termeni reglementează utilizarea site-ului
        radioterapiepiatraneamt.ro și modul de interacțiune dintre vizitatori,
        pacienți sau aparținători și {clinic.name} (<a href={clinic.maps.address} target="_blank" rel="noopener noreferrer">{clinic.street},{" "}
        {clinic.postalCode} {clinic.locality}</a>).
      </p>

      <h2>Caracter informativ</h2>
      <p>
        Informațiile publicate pe site (descrieri de tehnici de radioterapie,
        afecțiuni, pregătire pentru consult și răspunsuri la întrebări
        frecvente) au scop exclusiv informativ și educativ. Ele nu înlocuiesc
        consultul medical, diagnosticul sau recomandarea individuală a unui
        medic specialist.
      </p>

      <h2>Programări și comunicare</h2>
      <ul>
        <li>
          Solicitările de programare pot fi transmise prin formularul de pe
          site, prin telefon la{" "}
          <a href={`tel:${clinic.contact.phoneHref}`}>{clinic.contact.phone}</a>{" "}
          sau prin e-mail la{" "}
          <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>.
        </li>
        <li>
          Transmiterea unei solicitări online nu echivalează cu confirmarea
          automată a programării; data și ora consultului sunt confirmate direct
          de echipa medicală.
        </li>
        <li>
          Pentru o evaluare completă, vă recomandăm să aveți la consult
          documentele medicale anterioare (rezultat biopsie, investigații
          imagistice, scrisori medicale).
        </li>
      </ul>

      <h2>Proprietate intelectuală</h2>
      <p>
        Textele, elementele grafice, structura și fotografiile publicate pe site
        sunt protejate de legislația privind drepturile de autor și nu pot fi
        reproduse sau utilizate în scop comercial fără acord prealabil.
      </p>

      <h2>Limitarea răspunderii</h2>
      <p>
        Actualizăm periodic informațiile de pe site, însă nu ne asumăm
        răspunderea pentru decizii medicale luate exclusiv pe baza conținutului
        online, în lipsa unei consultații de specialitate, și nici pentru
        conținutul site-urilor terțe către care există linkuri informative.
      </p>

      <h2>Legislație aplicabilă</h2>
      <p>
        Utilizarea acestui site și orice eventuală neînțelegere sunt guvernate
        de legislația din România, cu soluționare prioritară pe cale amiabilă.
      </p>
    </LegalArticle>
  );
}

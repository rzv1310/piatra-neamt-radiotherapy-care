import type { Metadata } from "../next";
import { JsonLd } from "../_components/seo/JsonLd";
import { HubPage } from "../_components/templates/HubPage";
import { conditions } from "../_lib/conditions";
import { services } from "../_lib/services";
import { buildMetadata, jsonLdHub, servicePath } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Tratamente de radioterapie în Piatra Neamț" },
  description:
    "Tehnicile de radioterapie disponibile în Piatra Neamț: curativă, paliativă, IMRT/VMAT, SRS, SBRT, DIBH, IGRT. Consult cu Dr. Tudor Ciobanu.",
  keywords: [
    "tratamente radioterapie Piatra Neamț",
    "tehnici de radioterapie",
    "IMRT VMAT Piatra Neamț",
    "SBRT Piatra Neamț",
    "radioterapie Neamț",
  ],
  path: "/servicii",
});

export default function ServiciiHub() {
  return (
    <>
      <JsonLd data={jsonLdHub("servicii")} />
      <HubPage
        breadcrumb={[{ href: "/", label: "Acasă" }, { label: "Tratamente" }]}
        eyebrow={`${services.length} direcții de tratament`}
        h1="Tratamente de radioterapie în Piatra Neamț"
        intro={
          <>
            <p>
              Radioterapia nu înseamnă un singur tratament, ci mai multe tehnici
              alese în funcție de diagnostic, de localizare și de scopul urmărit.
              Mai jos găsești tehnicile pe care le folosim în Piatra Neamț, de la
              tratamentul cu intenție de vindecare până la cel care ameliorează
              simptomele, fiecare explicată pe larg: pentru cine este potrivită,
              cum decurge o ședință și la ce efecte te poți aștepta.
            </p>
            <p className="mt-5">
              Alegerea tehnicii se face împreună cu medicul oncolog curant, ca
              tratamentul să continue fără întreruperi și cât mai aproape de casă.
            </p>
          </>
        }
        items={services.map((s) => ({
          href: servicePath(s.slug),
          code: s.code,
          title: s.title,
          sub: s.summary,
        }))}
        crossLink={{
          href: "/afectiuni",
          label: "Vezi afecțiunile tratate",
          title: `Preferi să pornești de la diagnostic? Avem pagini dedicate pentru ${conditions.length} grupe de afecțiuni.`,
        }}
        footnote={
          <p>
            Dacă nu ești sigur ce tehnică ți se potrivește, nu e nicio problemă:
            la consult analizăm documentele medicale și îți explicăm ce opțiuni
            există în cazul tău, inclusiv atunci când vii pentru o a doua opinie.
          </p>
        }
      />
    </>
  );
}

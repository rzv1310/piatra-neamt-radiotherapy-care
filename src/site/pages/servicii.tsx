import type { Metadata } from "../next";
import Link from "../next/link";
import { HubPage } from "../_components/templates/HubPage";
import { services } from "../_lib/services";
import { buildMetadata, servicePath } from "../_lib/site";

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
      <HubPage
        breadcrumb={[{ href: "/", label: "Acasă" }, { label: "Tratamente" }]}
        eyebrow={`${services.length} direcții de tratament`}
        h1="Tratamente de radioterapie în Piatra Neamț"
        intro={
          <>
            <p>
              În funcție de diagnostic, de localizarea tumorii și de scopul tratamentului, alegem tehnica de radioterapie potrivită. Mai jos afli când se recomandă fiecare opțiune, cum decurge o ședință și ce efecte pot apărea.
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
          title: "Vrei să afli ce tratamente se folosesc pentru diagnosticul tău? Am pregătit câte o pagină pentru șase grupe de afecțiuni.",
        }}
        footnote={
          <>
            <p>
              Dacă nu ești sigur ce tehnică ți se potrivește, nu e nicio problemă:
              la consult analizez documentele medicale și îți explic ce opțiuni
              există în cazul tău, inclusiv atunci când vii pentru o a doua opinie.
            </p>
            <p className="mt-4">
              <Link href="/radioterapie-decontata-cas" className="font-semibold text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
                Află ce tratamente pot fi decontate prin CAS
              </Link>
            </p>
          </>
        }
      />
    </>
  );
}

import type { Metadata } from "../next";
import { JsonLd } from "../_components/seo/JsonLd";
import { HubPage } from "../_components/templates/HubPage";
import { conditions } from "../_lib/conditions";
import { services } from "../_lib/services";
import { buildMetadata, conditionPath, jsonLdHub } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Afecțiuni tratate cu radioterapie · Piatra Neamț" },
  description:
    "Radioterapie în Piatra Neamț pe tipuri de cancer: sân, prostată, plămân, cap și gât, tumori cerebrale, metastaze. Consult cu Dr. Tudor Ciobanu.",
  keywords: [
    "radioterapie cancer Piatra Neamț",
    "radioterapie cancer de sân Piatra Neamț",
    "radioterapie cancer de prostată Neamț",
    "tratament cancer Piatra Neamț",
    "afecțiuni tratate cu radioterapie",
  ],
  path: "/afectiuni",
});

export default function AfectiuniHub() {
  return (
    <>
      <JsonLd data={jsonLdHub("afectiuni")} />
      <HubPage
        breadcrumb={[{ href: "/", label: "Acasă" }, { label: "Afecțiuni" }]}
        eyebrow={`${conditions.length} grupe de afecțiuni`}
        h1="Afecțiuni tratate cu radioterapie în Piatra Neamț"
        intro={
          <>
            <p>
              Cei mai mulți pacienți ajung la radioterapie cu un diagnostic în
              mână, nu cu numele unei tehnici. Paginile de mai jos pornesc de
              acolo: când se recomandă iradierea, ce zonă se tratează, câte
              ședințe presupune de obicei și ce efecte secundare pot apărea.
            </p>
            <p className="mt-5">
              Tratamentul se face în Piatra Neamț, aproape de casă, în legătură
              directă cu medicul tău oncolog.
            </p>
          </>
        }
        items={conditions.map((c) => ({
          href: conditionPath(c.slug),
          code: c.code,
          title: c.name,
          sub: c.short,
        }))}
        crossLink={{
          href: "/servicii",
          label: "Vezi tratamentele",
          title: `Te interesează o anumită tehnică? Cele ${services.length} tratamente sunt descrise separat.`,
        }}
        footnote={
          <p>
            Lista nu acoperă toate situațiile în care radioterapia poate ajuta.
            Dacă diagnosticul tău nu apare aici, sună-ne sau trimite documentele
            prin formular: îți spunem dacă iradierea are un rol în cazul tău și
            care ar fi pașii următori.
          </p>
        }
      />
    </>
  );
}

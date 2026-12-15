import type { Metadata } from "../next";
import Link from "../next/link";
import { HubPage } from "../_components/templates/HubPage";
import { conditions } from "../_lib/conditions";
import { services } from "../_lib/services";
import { buildMetadata, conditionPath } from "../_lib/site";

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
      <HubPage
        breadcrumb={[{ href: "/", label: "Acasă" }, { label: "Afecțiuni" }]}
        eyebrow={`${conditions.length} grupe de afecțiuni`}
        h1="Afecțiuni tratate cu radioterapie în Piatra Neamț"
        intro={
          <>
            <p>
              Dacă știi diagnosticul, poți începe cu pagina despre afecțiunea ta. Acolo afli când se recomandă radioterapia, ce zonă se tratează, câte ședințe pot fi necesare și ce efecte secundare pot apărea.
            </p>
            <p className="mt-5">
              Faci tratamentul în Piatra Neamț, iar eu țin legătura cu medicul tău oncolog.
            </p>
            <p className="mt-5">
              <Link href="/radioterapie-decontata-cas" className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">Când poate fi decontată radioterapia prin CAS</Link>? Află ce documente sunt necesare și cum soliciți o programare.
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
            Dacă diagnosticul tău nu apare aici, sună-mă sau scrie-mi prin formular: îți spun dacă iradierea are un rol în cazul tău și
            care ar fi pașii următori.
          </p>
        }
      />
    </>
  );
}

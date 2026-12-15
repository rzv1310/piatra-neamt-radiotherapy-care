import Link from "../../next/link";
import { notFound } from "../../next/navigation";
import { conditionsFor } from "../../_lib/conditions";
import { getService, relatedServices } from "../../_lib/services";
import { medicalPageSources } from "../../_lib/external-sources";
import { conditionPath, servicePath } from "../../_lib/site";
import { LinkSection } from "../sections/LinkSection";
import { ContentPage } from "./ContentPage";

const faqSubjects: Record<string, string> = {
  "radioterapie-curativa": "radioterapia curativă",
  "radioterapie-paliativa": "radioterapia paliativă",
};

const casAnchors: Record<string, string> = {
  "radioterapie-curativa": "Decontarea radioterapiei prin CAS",
  "radioterapie-paliativa": "Tratament decontat prin CAS",
  srs: "Condiții de decontare prin CNAS",
  "srt-sbrt": "Decontarea radioterapiei stereotaxice",
};

export function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();

  const related = relatedServices(service);
  const conditions = conditionsFor(service.slug);

  return (
    <ContentPage
      breadcrumb={[
        { href: "/", label: "Acasă" },
        { href: "/servicii", label: "Tratamente" },
        { label: service.title },
      ]}
      eyebrow={`${service.code} · ${service.short}`}
      h1={service.h1 ?? service.title}
      intro={service.intro}
      lastReviewed={service.lastReviewed}
      sections={service.sections}
      sources={medicalPageSources[servicePath(service.slug)]}
      summaryTitle="Cum decurge"
      summaryItems={service.detail}
      pillsLabel="Indicații frecvente"
      pills={service.indications}
      faq={service.faq}
      faqTitle={`Întrebări frecvente despre ${faqSubjects[service.slug] ?? service.title}`}
      faqName={`faq-${service.slug}`}
      related={
        <div className="flex flex-col gap-14">
          {casAnchors[service.slug] ? (
            <Link href="/radioterapie-decontata-cas" className="w-fit font-semibold text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
              {casAnchors[service.slug]}
            </Link>
          ) : null}
          <LinkSection
            eyebrow="Afecțiuni"
            title="Afecțiuni tratate cu această tehnică"
            moreHref="/afectiuni"
            moreLabel="Toate afecțiunile"
            items={conditions.map((c) => ({
              href: conditionPath(c.slug),
              code: c.code,
              title: c.name,
              sub: c.short,
            }))}
          />
          <LinkSection
            eyebrow="Tratamente"
            title="Tehnici înrudite"
            moreHref="/servicii"
            moreLabel="Toate tratamentele"
            items={related.map((s) => ({
              href: servicePath(s.slug),
              code: s.code,
              title: s.title,
              sub: s.short,
            }))}
          />
        </div>
      }
    />
  );
}

import { notFound } from "../../next/navigation";
import { conditions, getCondition } from "../../_lib/conditions";
import { getService } from "../../_lib/services";
import { medicalPageSources } from "../../_lib/external-sources";
import { conditionPath, servicePath } from "../../_lib/site";
import { LinkSection } from "../sections/LinkSection";
import { ContentPage } from "./ContentPage";

export function ConditionPage({ slug }: { slug: string }) {
  const condition = getCondition(slug);
  if (!condition) notFound();

  const techniques = condition.techniques
    .map((t) => getService(t))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const others = conditions.filter((c) => c.slug !== condition.slug);

  return (
    <ContentPage
      breadcrumb={[
        { href: "/", label: "Acasă" },
        { href: "/afectiuni", label: "Afecțiuni" },
        { label: condition.name },
      ]}
      eyebrow={`${condition.code} · afecțiune`}
      h1={condition.h1}
      intro={condition.intro}
      splitIntroAfterFirst={condition.slug === "cancer-prostata"}
      lastReviewed={condition.lastReviewed}
      sections={condition.sections}
      sources={medicalPageSources[conditionPath(condition.slug)]}
      pillsLabel="Tehnici folosite"
      pills={techniques.map((s) => s.title)}
      faq={condition.faq}
      faqTitle={`Întrebări frecvente: radioterapie pentru ${condition.name.toLowerCase()}`}
      faqName={`faq-${condition.slug}`}
      related={
        <div className="flex flex-col gap-14">
          <LinkSection
            eyebrow="Tratamente"
            title="Tehnicile folosite pentru această afecțiune"
            moreHref="/servicii"
            moreLabel="Toate tratamentele"
            items={techniques.map((s) => ({
              href: servicePath(s.slug),
              code: s.code,
              title: s.title,
              sub: s.short,
            }))}
          />
          <LinkSection
            eyebrow="Afecțiuni"
            title="Alte afecțiuni tratate"
            moreHref="/afectiuni"
            moreLabel="Toate afecțiunile"
            items={others.map((c) => ({
              href: conditionPath(c.slug),
              code: c.code,
              title: c.name,
              sub: c.short,
            }))}
          />
        </div>
      }
    />
  );
}

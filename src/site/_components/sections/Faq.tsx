import { clinic } from "../../_lib/clinic";
import type { FaqEntry } from "../../_lib/content/types";
import { faqs } from "../../_lib/faq";
import { FadeIn } from "../ui/motion/FadeIn";
import { FaqAccordion } from "../ui/FaqAccordion";
import { Eyebrow, SectionHeading } from "../ui/Section";

/**
 * FAQ block. Server component: the accordion is native <details>, so every
 * answer ships in the static HTML and matches the FAQPage JSON-LD.
 * Defaults reproduce the homepage FAQ; content pages pass their own `items`.
 */
export function Faq({
  items = faqs,
  index = "06",
  eyebrow = "Întrebări frecvente",
  title = "Răspunsuri scurte, înainte de consultație.",
  note = "Consultația stabilește detaliile. Mai jos sunt cele mai frecvente întrebări pe care le primesc la început.",
  name = "faq-home",
  showPhone = true,
}: {
  items?: readonly FaqEntry[];
  index?: string;
  eyebrow?: string;
  title?: string;
  note?: string;
  name?: string;
  showPhone?: boolean;
} = {}) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
      <FadeIn className="lg:col-span-4 lg:self-start">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <SectionHeading className="mt-5">{title}</SectionHeading>
        <p className="mt-6 max-w-sm text-[16px] leading-7 text-muted">{note}</p>
        {showPhone ? (
          <a
            href={`tel:${clinic.contact.phoneHref}`}
            className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-teal-deep underline-offset-4 hover:underline"
          >
            Ai altă întrebare? Sună-mă · {clinic.contact.phone}
          </a>
        ) : null}
      </FadeIn>

      <div className="lg:col-span-8">
        <FaqAccordion items={items} name={name} />
      </div>
    </div>
  );
}

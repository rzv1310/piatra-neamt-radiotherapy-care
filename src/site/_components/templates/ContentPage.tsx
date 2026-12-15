import type { ReactNode } from "react";
import { clinic } from "../../_lib/clinic";
import type { ContentSection, FaqEntry } from "../../_lib/content/types";
import { Plate } from "../layout/Plate";
import { ArticleBody } from "../sections/ArticleBody";
import { ContactCta } from "../sections/ContactCta";
import { Faq } from "../sections/Faq";
import { ArrowIcon } from "../ui/Button";
import { Breadcrumbs, type Crumb } from "../ui/Breadcrumbs";
import { FadeIn } from "../ui/motion/FadeIn";
import { MagneticButton } from "../ui/motion/MagneticButton";
import { TextReveal } from "../ui/motion/TextReveal";
import { ReviewedBy } from "../ui/ReviewedBy";
import type { ExternalSource } from "../../_lib/external-sources";
import { SourcesSection } from "../sections/SourcesSection";

export type ContentPageProps = {
  breadcrumb: Crumb[];
  /** e.g. "RX.03 · Intensitate modulată" */
  eyebrow: string;
  h1: string;
  intro: string | readonly string[];
  lastReviewed: string;
  sections: readonly ContentSection[];
  sources?: readonly ExternalSource[];
  /** "Pe scurt" card contents rendered next to the intro. */
  summaryTitle?: string;
  summaryItems?: readonly string[];
  /** Pills under the summary card (indications, techniques…). */
  pillsLabel?: string;
  pills?: readonly string[];
  faq: readonly FaqEntry[];
  faqTitle: string;
  faqName: string;
  /** Link grids rendered after the FAQ. */
  related?: ReactNode;
  /** Place the appointment action after the first intro paragraph on mobile. */
  splitIntroAfterFirst?: boolean;
};

/**
 * Long-form page shell shared by treatment (`/servicii/*`) and condition
 * (`/afectiuni/*`) pages: intro plate → article → FAQ plate → related links
 * contact CTA. Server component; motion comes from the client primitives.
 */
export function ContentPage(props: ContentPageProps) {
  const introParagraphs = typeof props.intro === "string" ? [props.intro] : props.intro;
  const splitIntro = props.splitIntroAfterFirst === true && introParagraphs.length > 1;
  const firstIntro = introParagraphs[0] ?? "";
  const remainingIntro = introParagraphs.slice(1);

  const titleBlock = (
    <div>
      <FadeIn>
        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-text">
          {props.eyebrow}
        </p>
      </FadeIn>
      <TextReveal
        as="h1"
        text={props.h1}
        delay={80}
        className="mt-4 font-serif text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[1.04] text-ink"
      />
    </div>
  );

  const appointmentButton = (
    <MagneticButton href="/contact" variant="primary">
      Programează un consult
      <ArrowIcon />
    </MagneticButton>
  );

  const phoneButton = (
    <MagneticButton
      href={`tel:${clinic.contact.phoneHref}`}
      variant="outline"
      strength={0.2}
    >
      Sună-mă · {clinic.contact.phone}
    </MagneticButton>
  );

  return (
    <>
      <Plate tone="page" fill={false}>
        <article className="relative mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <FadeIn>
            <Breadcrumbs items={props.breadcrumb} />
          </FadeIn>

          {splitIntro ? (
            <header className="mt-8 flex flex-col border-y border-line py-10 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-8">
              <div className="order-1 lg:col-start-1 lg:row-start-1 lg:self-end">
                {titleBlock}
              </div>

              <FadeIn
                delay={200}
                className="order-2 mt-8 max-w-2xl lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-end"
              >
                <p data-speakable className="text-[17px] leading-8 text-muted">
                  {firstIntro}
                </p>
              </FadeIn>

              <div className="contents lg:col-start-2 lg:row-start-3 lg:mt-6 lg:flex lg:flex-row lg:items-center lg:gap-3">
                <div className="order-3 mt-6 lg:mt-0">{appointmentButton}</div>
                <div className="order-6 mt-3 lg:mt-0">{phoneButton}</div>
              </div>

              <FadeIn
                delay={240}
                className="order-4 mt-6 max-w-2xl space-y-4 lg:col-span-2 lg:col-start-1 lg:row-start-4 lg:mt-10"
              >
                {remainingIntro.map((paragraph) => (
                  <p
                    key={paragraph}
                    data-speakable
                    className="text-[17px] leading-8 text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </FadeIn>

              <ReviewedBy
                lastReviewed={props.lastReviewed}
                className="order-5 mt-5 lg:col-start-2 lg:row-start-2"
              />
            </header>
          ) : (
            <header className="mt-8 grid gap-8 border-y border-line py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              {titleBlock}
              <FadeIn delay={200}>
                <div className="max-w-2xl space-y-4">
                  {introParagraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      data-speakable
                      className="text-[17px] leading-8 text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <ReviewedBy lastReviewed={props.lastReviewed} className="mt-5" />
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {appointmentButton}
                  {phoneButton}
                </div>
              </FadeIn>
            </header>
          )}

          {props.summaryItems?.length || props.pills?.length ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              {props.summaryItems?.length ? (
                <FadeIn className="glass rounded-2xl p-6 sm:p-8">
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-accent-text">
                    {props.summaryTitle ?? "Pe scurt"}
                  </p>
                  <ol className="mt-6 flex flex-col gap-3">
                    {props.summaryItems.map((d, i) => (
                      <li
                        key={d}
                        className="grid grid-cols-[48px_1fr] items-center gap-4 rounded-xl bg-sand px-4 py-4 text-[15px] leading-6 text-ink"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-deep font-serif text-[18px] tabular-nums text-paper">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ol>
                </FadeIn>
              ) : null}

              {props.pills?.length ? (
                <FadeIn delay={120} className="glass rounded-2xl p-6 sm:p-8">
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-accent-text">
                    {props.pillsLabel ?? "Indicații frecvente"}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {props.pills.map((i) => (
                      <li
                        key={i}
                        className="rounded-full border border-line bg-sand px-3.5 py-2 text-[13px] font-semibold text-teal-deep"
                      >
                        {i}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ) : null}
            </div>
          ) : null}

          <div className="mt-12">
            <ArticleBody sections={props.sections} />
          </div>
        </article>
      </Plate>

      <Plate tone="sand" fill={false}>
        <Faq
          items={props.faq}
          name={props.faqName}
          index=""
          eyebrow="Întrebări frecvente"
          title={props.faqTitle}
          note="Răspunsurile de mai jos au caracter general. Detaliile pentru cazul tău se stabilesc la consult."
        />
      </Plate>

      {props.related ? (
        <Plate tone="page" fill={false}>
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            {props.related}
          </div>
        </Plate>
      ) : null}

      <Plate tone="dark" fill={false}>
        <ContactCta />
      </Plate>

      {props.sources?.length ? (
        <Plate tone="page" fill={false}>
          <SourcesSection sources={props.sources} />
        </Plate>
      ) : null}
    </>
  );
}

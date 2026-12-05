import Link from "../../next/link";
import type { ReactNode } from "react";
import { Plate } from "../layout/Plate";
import { ContactCta } from "../sections/ContactCta";
import { LinkCardGrid, type LinkCardItem } from "../ui/LinkCards";
import { Breadcrumbs, type Crumb } from "../ui/Breadcrumbs";
import { FadeIn } from "../ui/motion/FadeIn";
import { TextReveal } from "../ui/motion/TextReveal";
import { Eyebrow } from "../ui/Section";

/**
 * Listing page shared by `/servicii` and `/afectiuni`: header, card grid,
 * cross-link band to the sibling hub, contact CTA.
 */
export function HubPage({
  breadcrumb,
  eyebrow,
  h1,
  intro,
  items,
  crossLink,
  footnote,
}: {
  breadcrumb: Crumb[];
  eyebrow: string;
  h1: string;
  intro: ReactNode;
  items: LinkCardItem[];
  crossLink: { href: string; label: string; title: string };
  footnote?: ReactNode;
}) {
  return (
    <>
      <Plate tone="page" fill={false}>
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <FadeIn>
            <Breadcrumbs items={breadcrumb} />
          </FadeIn>
          <div className="mt-8 border-b border-line pb-10">
            <FadeIn>
              <Eyebrow>{eyebrow}</Eyebrow>
            </FadeIn>
            <TextReveal
              as="h1"
              text={h1}
              delay={80}
              className="mt-4 max-w-4xl font-serif text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[1.04] text-ink"
            />
            <FadeIn delay={200}>
              <div
                data-speakable
                className="mt-6 max-w-3xl text-[17px] leading-8 text-muted"
              >
                {intro}
              </div>
            </FadeIn>
          </div>

          <div className="mt-10">
            <LinkCardGrid items={items} />
          </div>

          {footnote ? (
            <FadeIn>
              <div className="mt-12 max-w-3xl text-[16px] leading-8 text-muted">
                {footnote}
              </div>
            </FadeIn>
          ) : null}
        </div>
      </Plate>

      <Plate tone="sand" fill={false}>
        <FadeIn className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-xl font-serif text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-tight text-ink">
              {crossLink.title}
            </p>
            <Link
              href={crossLink.href}
              className="text-[15px] font-semibold text-teal-deep underline-offset-4 hover:underline"
            >
              {crossLink.label} →
            </Link>
          </div>
        </FadeIn>
      </Plate>

      <Plate tone="dark" fill={false}>
        <ContactCta />
      </Plate>
    </>
  );
}

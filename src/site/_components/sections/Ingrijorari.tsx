import Link from "../../next/link";
import { concerns } from "../../_lib/concerns";
import { ArrowIcon } from "../ui/Button";
import { FadeIn } from "../ui/motion/FadeIn";
import { Stagger, StaggerItem } from "../ui/motion/Stagger";
import { Eyebrow, SectionHeading } from "../ui/Section";

/**
 * The first thing after the hero: the worries patients actually arrive with,
 * answered in two words before any technique is mentioned. Pure typography on
 * the sand plate, no cards; the calm answers are the design.
 */
export function Ingrijorari() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <FadeIn>
        <Eyebrow index="01">Înainte de toate</Eyebrow>
        <SectionHeading className="mt-5 max-w-2xl">
          Știu cu ce gânduri vii.
        </SectionHeading>
        <p className="mt-5 max-w-xl text-[16px] leading-7 text-muted">
          La prima consultație, mulți pacienți îmi pun aceleași întrebări. Îți răspund
          pe scurt, înainte să ne cunoaștem:
        </p>
      </FadeIn>

      <Stagger
        as="dl"
        className="mt-12 grid gap-x-12 gap-y-10 sm:mt-16 sm:grid-cols-2"
        stagger={0.08}
      >
        {concerns.map((c) => (
          <StaggerItem key={c.q} className="border-t border-line pt-6">
            <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent-text">
              {c.q}
            </dt>
            <dd className="mt-3">
              <p className="font-serif text-[clamp(1.45rem,1.15rem+1.2vw,2rem)] leading-[1.12] text-ink">
                {c.a}
              </p>
              <p className="mt-3 max-w-md text-[15px] leading-7 text-muted">
                {c.detail}
              </p>
            </dd>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={150}>
        <Link
          href="/#intrebari"
          className="group mt-12 inline-flex items-center gap-2 text-[15px] font-semibold text-teal-deep underline-offset-4 hover:underline"
        >
          Toate întrebările, cu răspunsuri detaliate
          <ArrowIcon className="transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeIn>
    </div>
  );
}

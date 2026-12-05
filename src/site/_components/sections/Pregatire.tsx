import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { checklist } from "../../_lib/preparation";
import { FadeIn } from "../ui/motion/FadeIn";
import { Eyebrow, SectionHeading } from "../ui/Section";

const EASE = [0.2, 0.8, 0.2, 1] as const;

function Check() {
  return (
    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-teal/40 text-teal">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 12l4 4L19 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Pregatire() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLUListElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
  };
  const item: Variants = {
    hidden: { y: 14 },
    show: { y: 0, transition: { duration: 0.5, ease: EASE } },
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
      <FadeIn className="lg:col-span-5 lg:self-start">
        <Eyebrow index="05">Pregătire</Eyebrow>
        <SectionHeading className="mt-5">
          Ce să aduci la prima vizită.
        </SectionHeading>
        <p className="mt-6 max-w-md text-[16px] leading-7 text-muted">
          Documentele complete reduc formalitățile și lasă mai mult timp pentru
          întrebări, explicații și decizia medicală.
        </p>
      </FadeIn>

      <motion.ul
        ref={ref}
        className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:col-span-7"
        variants={reduce ? undefined : container}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : inView ? "show" : "hidden"}
      >
        {checklist.map((c) => (
          <motion.li
            key={c}
            variants={reduce ? undefined : item}
            className="flex items-start gap-3 border-b border-line py-4 text-[15px] leading-6 text-ink"
          >
            <Check />
            <span>{c}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

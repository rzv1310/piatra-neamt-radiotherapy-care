import { createElement, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const strip = (w: string) => w.replace(/[^\p{L}\p{N}-]/gu, "").toLowerCase();

type Tag = "h1" | "h2" | "h3" | "p" | "span";

/**
 * Display heading with a subtle unclipped rise on entrance. Words in
 * `accentWords` (matched ignoring punctuation/case) render italic in
 * `accentClass`. Renders real, opaque, non-clipped text in static HTML (no
 * `aria-hidden` word masks or `translateY(115%)`) so search crawlers and
 * assistive tech always read the heading directly.
 */
export function TextReveal({
  text,
  as = "span",
  className = "",
  accentWords = [],
  accentClass = "text-gradient italic",
  delay = 0,
}: {
  text: string;
  as?: Tag;
  className?: string;
  accentWords?: string[];
  accentClass?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  // Loose ref type: motion[as] spans several element types (h1/h2/p/span).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const hasAccents = accentWords.length > 0;
  const accentSet = hasAccents ? new Set(accentWords.map(strip)) : null;
  const content = accentSet
    ? text.split(" ").map((w, i, words) => (
        <span key={i} className={accentSet.has(strip(w)) ? accentClass : undefined}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))
    : text.includes("\n")
      ? text.split("\n").map((line, i) => (
          // A "\n" in text forces a line break; each line stays unbroken.
          <span key={i} className="block whitespace-nowrap">
            {i > 0 ? " " : ""}
            {line}
          </span>
        ))
      : text;

  if (reduce) {
    return createElement(as, { className }, content);
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ y: 12 }}
      animate={inView ? { y: 0 } : { y: 12 }}
      transition={{ duration: 0.65, delay: delay / 1000, ease: EASE }}
    >
      {content}
    </MotionTag>
  );
}

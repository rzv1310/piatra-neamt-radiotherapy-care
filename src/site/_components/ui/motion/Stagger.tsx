import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type Tag = "div" | "ul" | "ol" | "dl";

/**
 * Orchestrates a staggered entrance for its <StaggerItem> children once in view.
 * Uses the useInView hook so above-the-fold groups animate on load too.
 * Use `as` to keep semantic list markup (ul / ol / dl).
 */
export function Stagger({
  children,
  className = "",
  as = "div",
  stagger = 0.08,
  amount = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  // Loose ref type: motion[as] spans several element types (div/ul/ol/dl).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  const inView = useInView(ref, { once: true, amount });
  const Plain = as;
  if (reduce) return <Plain className={className}>{children}</Plain>;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
  };
  const MotionTag = motion[as];
  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
  y?: number;
}) {
  const reduce = useReducedMotion();
  const Plain = as;
  if (reduce) return <Plain className={className}>{children}</Plain>;

  // Animate vertical offset only so SSR HTML and non-scrolling crawlers always
  // render items at full opacity.
  const item: Variants = {
    hidden: { y },
    show: { y: 0, transition: { duration: 0.6, ease: EASE } },
  };
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={item}>
      {children}
    </MotionTag>
  );
}

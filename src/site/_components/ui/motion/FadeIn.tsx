import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * Rises children gently when scrolled into view while keeping opacity at 1 in
 * static HTML and non-scrolling crawlers (so Googlebot never sees hidden copy).
 * `delay` is in ms to match the previous Reveal API. Static under reduced-motion.
 */
export function FadeIn({
  children,
  delay = 0,
  y = 18,
  className = "",
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once, amount: 0.15 });

  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ y }}
      animate={inView ? { y: 0 } : { y }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

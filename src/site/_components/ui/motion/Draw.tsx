import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * A line/bar that "draws" in when scrolled into view by scaling along one axis.
 * Add the matching origin class (e.g. `origin-left`) via `className`.
 */
export function Draw({
  axis = "x",
  duration = 1.2,
  delay = 0,
  className = "",
}: {
  axis?: "x" | "y";
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  if (reduce) return <span aria-hidden className={className} />;
  const hidden = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const shown = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={className}
      initial={hidden}
      animate={inView ? shown : hidden}
      transition={{ duration, delay, ease: EASE }}
    />
  );
}

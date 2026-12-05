import { motion, useScroll, useSpring } from "motion/react";

/** Thin reading-progress bar fixed at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-1 origin-left bg-gradient-to-r from-teal-deep via-teal to-clay"
    />
  );
}

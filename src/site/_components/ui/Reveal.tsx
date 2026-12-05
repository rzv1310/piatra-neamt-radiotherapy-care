import { FadeIn } from "./motion/FadeIn";

/**
 * Back-compat wrapper around <FadeIn>. Reveals children with a fade-up once
 * scrolled into view; `delay` (ms) staggers. Kept so existing call sites work.
 */
export function Reveal({
  delay = 0,
  className = "",
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn delay={delay} className={className}>
      {children}
    </FadeIn>
  );
}

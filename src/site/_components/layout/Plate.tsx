
import { useEffect, useRef, useState, type ReactNode } from "react";

type Tone = "page" | "sand" | "dark" | "photo";

const toneClass: Record<Tone, string> = {
  page: "bg-paper text-ink border border-line", // white card
  sand: "bg-sand text-ink border border-line", // beige card
  dark: "dark-grid text-paper", // espresso card (reuses .dark-grid)
  photo: "bg-ink text-paper", // full-bleed image covers; dark fallback, no border
};

type Props = {
  children: ReactNode;
  /** Background colour of the card. */
  tone?: Tone;
  /** Minimum viewport height (e.g. `min-h-[88vh]` for the hero). */
  minHeight?: string;
  /** Extra classes applied to the card itself. */
  className?: string;
  id?: string;
  /**
   * Fill the viewport (minus the gutter) and centre the content, so the card
   * acts as one screen in the stack and the next card fully covers it. Default
   * true. Set false for short cards (strip, footer) that shouldn't be a full
   * screen.
   */
  fill?: boolean;
  /** Let a long section scroll normally on phones without the next card covering its links. */
  mobileFlow?: boolean;
};

/**
 * The signature surface of the site. A rounded full-width card inside a
 * horizontal gutter. The outer wrapper is `position: sticky` so each plate
 * pins to the viewport and the next plate slides up over it - the card-stack
 * effect ported from hauskit.
 *
 * Smart sticky offset (hauskit behavior): plates that fit pin at
 * `--top-inset`; plates taller than the viewport scroll fully through -
 * exposing all content top-to-bottom - then pin with their bottom flush
 * against the viewport bottom while the next plate covers them. The header
 * is a transparent floating overlay, so a frozen tall plate's top is cut by
 * the viewport edge (normal scrolled-content look), never by a header bar.
 */
/** Extra distance a card keeps scrolling before it pins and the next card covers it. */
const STACK_LIFT = 24;

export function Plate({
  children,
  tone = "page",
  minHeight = "",
  className = "",
  id,
  fill = true,
  mobileFlow = false,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [topOffset, setTopOffset] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const update = () => {
      const h = section.offsetHeight;
      const vh = window.innerHeight;
      const root = getComputedStyle(document.documentElement);
      const gap = parseFloat(root.getPropertyValue("--gap")) || 14;
      const topInset = parseFloat(root.getPropertyValue("--top-inset")) || gap;
      const visible = vh - topInset - gap; // a card's available height in the gutter
      // +1: a fill plate measures exactly `visible`; rounding must not flip it
      // into the tall branch.
      setTopOffset((h > visible + 1 ? vh - gap - h : topInset) - STACK_LIFT);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(section);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={mobileFlow ? "static md:sticky" : "sticky"} style={{ top: `${topOffset}px` }}>
      <section
        ref={sectionRef}
        id={id}
        data-plate-tone={tone}
        data-stack-surface
        className={`plate-card relative isolate flex flex-col overflow-hidden rounded-[28px] md:rounded-[32px] ${toneClass[tone]} ${fill ? "plate-fill" : ""} ${minHeight} ${className}`}
      >
        {children}
      </section>
    </div>
  );
}


import Link from "../../next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "../ui/Button";
import { Eyebrow } from "../ui/Section";

/**
 * Minimal card shape. The full `Service` objects carry ~1000 words of page copy
 * each, so the server passes only what the carousel renders - importing
 * `services` here would ship every treatment page into the client bundle.
 */
export type ServiceCard = {
  slug: string;
  code: string;
  title: string;
  short: string;
  summary: string;
  indications: string[];
};

/**
 * Servicii - a tall section whose sticky inner pins to the viewport while
 * vertical scroll progress is translated into horizontal movement through the
 * treatment cards (the hauskit "Lucrări selectate" mechanism, ported here).
 * After the last card the section ends and normal vertical scrolling resumes,
 * and the next plate slides up over it as usual.
 *
 * This component is its own stack child (NOT wrapped in <Plate>): the sticky
 * inner carries `data-stack-surface` so the StackController can hide it once
 * covered, and pins at `--top-inset` like every other plate. Reduced-motion
 * users get a native horizontal swipe rail (see `.servicii-rail` in CSS).
 */
export function Servicii({ services }: { services: ServiceCard[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const total = section.offsetHeight - vh;
      const top = section.getBoundingClientRect().top;
      const progress = total > 0 ? Math.min(Math.max(-top / total, 0), 1) : 0;
      // Scroll a touch past the last card so it ends with a right margin that
      // matches the left inset (scrollWidth drops trailing padding, so add it).
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const maxX = Math.max(track.scrollWidth - track.clientWidth + pad, 0);
      setX(-progress * maxX);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicii"
      className="servicii-rail relative"
      // Height = the vertical scroll distance spent moving sideways (capped via
      // --plate-vh so tall crawler viewports don't inflate the document height).
      style={{ height: `calc(var(--plate-vh) * ${services.length * 0.5})` }}
    >
      <div
        data-stack-surface
        data-plate-tone="page"
        className="servicii-sticky plate-card sticky isolate flex flex-col overflow-hidden rounded-[28px] border border-line bg-paper text-ink md:rounded-[32px]"
        style={{
          top: "calc(var(--top-inset) - 24px)", // same 24px lift as Plate
          height: "calc(var(--plate-vh) - var(--top-inset) - var(--gap))",
        }}
      >
        <header className="shrink-0 px-6 pt-6 sm:px-10 sm:pt-9 md:px-14 md:pt-12">
          <Eyebrow index="04">Tratamente</Eyebrow>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 sm:mt-4">
            <h2 className="max-w-2xl font-serif text-ink text-[clamp(1.5rem,1.1rem+2.2vw,3.25rem)] leading-[1.05]">
              O privire clară asupra opțiunilor de tratament.
            </h2>
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text sm:text-[12px]">
              <span className="font-serif text-[22px] tabular-nums leading-none text-ink sm:text-[26px]">
                {services.length}
              </span>
              direcții de tratament
              <Link
                href="/servicii"
                className="ml-1 text-accent-text underline-offset-4 hover:underline"
              >
                toate tratamentele
              </Link>
            </p>
          </div>
        </header>

        <div
          ref={trackRef}
          className="servicii-track flex min-h-0 flex-1 items-center gap-4 px-6 py-5 will-change-transform sm:px-10 sm:py-9 md:gap-5 md:px-14 md:py-10"
          style={{ transform: `translateX(${x}px)` }}
        >
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/servicii/${s.slug}`}
              className="servicii-card group flex max-h-full w-[80vw] shrink-0 flex-col overflow-hidden rounded-[20px] border border-line bg-cream p-5 transition-colors hover:border-teal/50 hover:bg-paper sm:w-[54vw] sm:p-7 md:w-[40vw] lg:w-[31vw] xl:w-[27vw]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-semibold tracking-wide text-accent-text">
                  {s.code}
                </span>
                <ArrowIcon className="text-teal transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="mt-5 font-serif text-[22px] leading-tight text-ink transition-colors group-hover:text-teal-deep sm:mt-7 sm:text-[26px]">
                {s.title}
              </h3>
              <p className="mt-1.5 font-serif text-[15px] italic leading-snug text-muted sm:text-[16px]">
                {s.short}
              </p>
              <p className="servicii-sum mt-3 line-clamp-3 text-[14px] leading-7 text-muted sm:mt-4 sm:text-[15px]">
                {s.summary}
              </p>
              {s.indications.length ? (
                <div className="servicii-ind mt-4 flex flex-wrap gap-2 sm:mt-5">
                  {s.indications.slice(0, 4).map((i) => (
                    <span
                      key={i}
                      className="rounded-full border border-line bg-paper px-3 py-1 text-[12px] text-muted"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

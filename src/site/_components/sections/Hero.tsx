import Link from "../../next/link";
import Image from "../../next/image";
import { clinic } from "../../_lib/clinic";
import { doctor } from "../../_lib/doctor";
import { photos } from "../../_lib/images";
import { ArrowIcon, Button } from "../ui/Button";
import { TextReveal } from "../ui/motion/TextReveal";
import { useEffect, useRef } from "react";

/** Vertical center of the doctor's head in the source photo, as a fraction of its height. */
const HEAD_Y = 0.235;

/**
 * From 768px up, slides the photo vertically so the doctor's head sits level
 * with the first line of the h1. Text layout varies with width, so this is
 * measured rather than set per breakpoint.
 */
function useAlignHeadWithHeadline() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const text = ref.current;
    const box = text?.parentElement;
    const img = box?.querySelector("img");
    const h1 = text?.querySelector("h1");
    if (!text || !box || !img || !h1) return;
    const align = () => {
      img.style.objectPosition = "";
      text.style.paddingBottom = "";
      if (window.innerWidth < 768 || !img.naturalWidth) return;
      const c = img.getBoundingClientRect();
      const scale = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
      const overflow = img.naturalHeight * scale - c.height;
      const lh = parseFloat(getComputedStyle(h1).lineHeight) || 0;
      const target = h1.getBoundingClientRect().top - c.top + lh / 2;
      const head = HEAD_Y * img.naturalHeight * scale;
      const offset = overflow > 0 ? Math.min(Math.max(head - target, 0), overflow) : 0;
      if (overflow > 0) img.style.objectPosition = `68% ${(offset / overflow) * 100}%`;
      // Photo cannot slide far enough: lift the text block instead.
      const lift = target - (head - offset);
      if (lift > 0) {
        const base = parseFloat(getComputedStyle(text).paddingBottom) || 0;
        text.style.paddingBottom = `${base + lift}px`;
      }
    };
    align();
    img.addEventListener("load", align);
    const ro = new ResizeObserver(align);
    ro.observe(box);
    ro.observe(h1);
    return () => {
      img.removeEventListener("load", align);
      ro.disconnect();
    };
  }, []);
  return ref;
}

/**
 * Full-bleed photo plate (hauskit archetype A): doctor portrait covers the
 * card, a warm bottom gradient keeps the overlaid text legible. Headline +
 * CTA anchored bottom; the floating header lockup brands the top. The
 * headline speaks to the patient's situation, the subline puts the doctor
 * in front.
 */
export function Hero() {
  const textRef = useAlignHeadWithHeadline();
  return (
    <>
      <Image
        src={photos.doctorHero}
        alt={photos.doctorHeroAlt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 object-cover object-[68%_15%] [@media(max-height:760px)]:object-[68%_0%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1f1810]/35 via-[#1f1810]/30 to-[#1f1810]/80"
      />

      {/* No top eyebrow: the floating header lockup occupies that corner. */}
      <div ref={textRef} className="plate-fill relative z-10 flex flex-col justify-end p-6 sm:p-10 md:p-14 md:[text-shadow:0_1px_18px_rgb(0_0_0/0.5)]">
        <div className="-mb-3 max-w-3xl sm:-mb-2 md:max-w-[60%] xl:max-w-3xl">
          <div className="relative max-md:absolute max-md:inset-x-6 max-md:top-6 max-md:sm:inset-x-10">
            <TextReveal
              as="h1"
              text={"Radioterapie în Piatra Neamț\ncu Dr. Tudor Ciobanu"}
              className="font-serif text-[calc(clamp(1.1rem,6vw,4rem)+2px)] md:text-[clamp(1.75rem,3.8vw,4rem)] leading-[1.06] tracking-[-0.015em] text-paper max-md:text-white"
            />
            <p className="mt-2 flex items-center gap-2 text-[13px] leading-5 text-teal-deep [text-shadow:none] md:absolute md:bottom-[calc(100%+20px)] md:left-0 md:mt-0">
              <span className="font-bold">5<span className="sr-only"> stele</span></span>
              <span aria-hidden="true" className="flex gap-0.5 text-teal-deep">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg key={star} viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor">
                    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z" />
                    <path className="hero-review-shine" style={{ animationDelay: `${star * 180}ms` }} fill="var(--color-paper)" d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z" />
                  </svg>
                ))}
              </span>
              <span className="font-bold">în Google</span>
            </p>
          </div>
          <p className="mt-5 max-w-xl max-md:-translate-y-[55px] max-md:[@media(max-height:650px)]:leading-6 text-[17px] leading-7 text-paper/85 max-md:text-white sm:text-[18px]">
            <span className="max-md:block">Ai o recomandare pentru</span>{" "}radioterapie sau vrei de o a doua opinie? Îți explic ce{" "}
            <Link href="/servicii" className="no-underline">opțiuni de tratament</Link>{" "}
            ai, cât durează și care sunt pașii următori.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 max-md:-translate-y-[35px] max-md:[@media(max-height:650px)]:mt-2 max-md:[@media(max-height:650px)]:gap-1">
            <p className="text-[17px] leading-7 text-paper">Discută direct cu mine</p>
            <Button
              href={`tel:${clinic.contact.phoneHref}`}
              variant="light"
              className="transition-none! duration-0! hover:bg-paper! active:bg-paper!"
            >
              Programează un consult
              <ArrowIcon className="transition-none! duration-0! group-hover:translate-x-0!" />
            </Button>
          </div>

          <p className="mt-6 max-md:-translate-y-[35px] max-md:[@media(max-height:650px)]:mt-2 text-[13px] leading-5 text-paper/70">
            <Link href="/dr-tudor-ciobanu" className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper">{doctor.name}</Link> · {doctor.title} · {clinic.hours.days},{" "}
            {clinic.hours.time}
          </p>
        </div>
      </div>
    </>
  );
}

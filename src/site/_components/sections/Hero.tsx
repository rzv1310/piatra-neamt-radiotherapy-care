import Link from "../../next/link";
import Image from "../../next/image";
import { clinic } from "../../_lib/clinic";
import { doctor } from "../../_lib/doctor";
import { photos } from "../../_lib/images";
import { ArrowIcon } from "../ui/Button";
import { MagneticButton } from "../ui/motion/MagneticButton";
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
        className="absolute inset-0 bg-gradient-to-b from-[#1f1810]/30 via-[#1f1810]/20 to-[#1f1810]/85"
      />

      {/* No top eyebrow: the floating header lockup occupies that corner. */}
      <div ref={textRef} className="plate-fill relative z-10 flex flex-col justify-end p-6 sm:p-10 md:p-14 [text-shadow:0_1px_18px_rgb(0_0_0/0.5)]">
        <div className="-mb-3 max-w-3xl sm:-mb-2 md:max-w-[60%] xl:max-w-3xl">
          <TextReveal
            as="h1"
            text={"Radioterapie în Piatra Neamț\ncu Dr. Tudor Ciobanu"}
            className="max-md:absolute max-md:inset-x-6 max-md:top-6 max-md:sm:inset-x-10 max-md:isolate max-md:[text-shadow:none] max-md:before:pointer-events-none max-md:before:absolute max-md:before:-inset-2 max-md:before:-z-10 max-md:before:rounded-xl max-md:before:bg-ink/60 max-md:before:blur-md font-serif text-[clamp(1.1rem,6vw,4rem)] md:text-[clamp(1.75rem,3.8vw,4rem)] leading-[1.06] tracking-[-0.015em] text-paper"
          />
          <p className="mt-5 max-w-xl max-md:relative max-md:isolate max-md:-translate-y-[55px] max-md:[text-shadow:none] max-md:before:pointer-events-none max-md:before:absolute max-md:before:-inset-2 max-md:before:-z-10 max-md:before:rounded-xl max-md:before:bg-ink/60 max-md:before:blur-md max-md:[@media(max-height:650px)]:leading-6 text-[17px] leading-7 text-paper/85 sm:text-[18px]">
            Ai primit o recomandare pentru radioterapie sau ai nevoie de o a doua opinie? Îți explic ce{" "}
            <Link href="/servicii" className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper">opțiuni de tratament</Link>{" "}
            ai, cum se desfășoară și care sunt pașii următori.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 max-md:-translate-y-[25px] max-md:[@media(max-height:650px)]:mt-2 max-md:[@media(max-height:650px)]:gap-1">
            <p className="text-[17px] leading-7 text-paper">Discută direct cu mine</p>
            <MagneticButton
              href={`tel:${clinic.contact.phoneHref}`}
              variant="light"
            >
              Programează un consult
              <ArrowIcon />
            </MagneticButton>
          </div>

          <p className="mt-6 max-md:-translate-y-[25px] max-md:[@media(max-height:650px)]:mt-2 text-[13px] leading-5 text-paper/70">
            <Link href="/dr-tudor-ciobanu" className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper">{doctor.name}</Link> · {doctor.title} · {clinic.hours.days},{" "}
            {clinic.hours.time}
          </p>
        </div>
      </div>
    </>
  );
}

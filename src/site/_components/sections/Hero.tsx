import Link from "../../next/link";
import Image from "../../next/image";
import { clinic } from "../../_lib/clinic";
import { doctor } from "../../_lib/doctor";
import { photos } from "../../_lib/images";
import { ArrowIcon } from "../ui/Button";
import { MagneticButton } from "../ui/motion/MagneticButton";
import { TextReveal } from "../ui/motion/TextReveal";

/**
 * Full-bleed photo plate (hauskit archetype A): doctor portrait covers the
 * card, a warm bottom gradient keeps the overlaid text legible. Headline +
 * CTA anchored bottom; the floating header lockup brands the top. The
 * headline speaks to the patient's situation, the subline puts the doctor
 * in front.
 */
export function Hero() {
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
      <div className="plate-fill relative z-10 flex flex-col justify-end p-6 sm:p-10 md:p-14 [text-shadow:0_1px_18px_rgb(0_0_0/0.5)]">
        <div className="-mb-3 max-w-3xl sm:-mb-2 md:max-w-[52%] xl:max-w-3xl">
          <TextReveal
            as="h1"
            text="Radioterapie în Piatra Neamț cu Dr. Tudor Ciobanu."
            className="font-serif text-[clamp(2.25rem,1.4rem+3.2vw,4rem)] leading-[1.06] tracking-[-0.015em] text-paper"
          />
          <p className="mt-5 max-w-xl text-[17px] leading-7 text-paper/85 sm:text-[18px]">
            Consultația, planificarea și ședințele de radioterapie sunt etapele
            îngrijirii tale. Discută direct cu mine despre diagnostic și{" "}
            <Link href="/servicii" className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper">opțiunile de tratament</Link>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton
              href={`tel:${clinic.contact.phoneHref}`}
              variant="light"
            >
              Programează un consult
              <ArrowIcon />
            </MagneticButton>
          </div>

          <p className="mt-6 text-[13px] leading-5 text-paper/70">
            <Link href="/dr-tudor-ciobanu" className="underline decoration-paper/40 underline-offset-4 hover:decoration-paper">{doctor.name}</Link> · {doctor.title} · {clinic.hours.days}{" "}
            {clinic.hours.time}
          </p>
        </div>
      </div>
    </>
  );
}

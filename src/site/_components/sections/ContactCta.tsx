import { clinic } from "../../_lib/clinic";
import { ArrowIcon } from "../ui/Button";
import { FadeIn } from "../ui/motion/FadeIn";
import { MagneticButton } from "../ui/motion/MagneticButton";
import { TextReveal } from "../ui/motion/TextReveal";
import { Eyebrow } from "../ui/Section";

export function ContactCta() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
      <FadeIn>
        <Eyebrow tone="soft" index="08">
          Programare
        </Eyebrow>
      </FadeIn>
      <TextReveal
        as="h2"
        text="Ai o recomandare pentru radioterapie sau vrei o a doua opinie?"
        className="mt-6 max-w-3xl font-serif text-h2 leading-[1.05] text-paper"
      />
      <FadeIn delay={200}>
        <p className="mt-6 max-w-xl text-[16px] leading-7 text-paper/72">
          Sună-mă sau trimite o solicitare prin formular. Îți spun ce documente
          mai sunt necesare pentru consult și care sunt pașii următori.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <MagneticButton
            href={`tel:${clinic.contact.phoneHref}`}
            variant="light"
          >
            Sună-mă · {clinic.contact.phone}
            <ArrowIcon />
          </MagneticButton>
          <MagneticButton href="/contact#programare" variant="outline" strength={0.2}>
            Trimite o solicitare
          </MagneticButton>
        </div>
        <p className="mt-6 text-[13px] leading-5 text-paper/60">
          Program telefonic: {clinic.hours.days.toLowerCase()}, {clinic.hours.time}.
        </p>
      </FadeIn>
    </div>
  );
}

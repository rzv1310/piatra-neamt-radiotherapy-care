import type { Metadata } from "../next";
import { Plate } from "../_components/layout/Plate";
import { ArrowIcon } from "../_components/ui/Button";
import { FadeIn } from "../_components/ui/motion/FadeIn";
import { MagneticButton } from "../_components/ui/motion/MagneticButton";
import { TextReveal } from "../_components/ui/motion/TextReveal";
import { Eyebrow } from "../_components/ui/Section";
import { buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Pagina nu există · Radioterapie Piatra Neamț" },
  description:
    "Pagina căutată nu a putut fi găsită. Revino la pagina principală sau vezi lista tratamentelor de radioterapie.",
  path: "/",
  noIndex: true,
});

export default function NotFound() {
  return (
    <Plate tone="dark">
      <div className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow tone="soft">Eroare 404</Eyebrow>
        </FadeIn>
        <TextReveal
          as="h1"
          text="Adresa căutată nu există."
          delay={80}
          className="mt-6 font-serif text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] leading-[1.05] text-paper"
        />
        <FadeIn delay={200}>
          <p className="mt-6 max-w-xl text-[16px] leading-7 text-paper/72">
            Linkul pe care l-ai urmat este probabil greșit sau pagina a fost
            mutată. Poți reveni la pagina principală sau poți vedea direct lista
            tratamentelor de radioterapie.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <MagneticButton href="/" variant="light">
              Înapoi la pagina principală
              <ArrowIcon />
            </MagneticButton>
            <MagneticButton href="/servicii" variant="outline" strength={0.2}>
              Vezi tratamentele
            </MagneticButton>
          </div>
        </FadeIn>
      </div>
    </Plate>
  );
}

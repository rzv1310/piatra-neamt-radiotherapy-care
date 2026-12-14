import { clinic } from "../../_lib/clinic";
import { processSteps } from "../../_lib/process";
import { FadeIn } from "../ui/motion/FadeIn";
import { Stagger, StaggerItem } from "../ui/motion/Stagger";
import { Eyebrow, SectionHeading } from "../ui/Section";

/*
 * The equipment list, demoted to a quiet footnote of the journey: one line of
 * specs, small caps, after the steps. Keeps the #echipament anchor.
 */
const techSpecs = [
  clinic.equipment.accelerator,
  clinic.equipment.ctSim,
  "4D-CT",
  "CBCT integrat",
  clinic.equipment.surface,
  clinic.equipment.couch,
];

export function Proces() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <FadeIn>
        <Eyebrow tone="soft" index="02">
          Parcursul tău
        </Eyebrow>
        <SectionHeading className="mt-5 max-w-3xl !text-paper">
          De la primul consult la monitorizare.
        </SectionHeading>
        <p className="mt-5 max-w-2xl text-[16px] leading-7 text-paper/72">
          Parcursul este organizat ca o succesiune de verificări, nu ca o listă
          de promisiuni. Fiecare etapă are un scop clar, documentație proprie și
          criterii pentru a trece la următoarea.
        </p>
      </FadeIn>

      <Stagger
        as="ol"
        className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5"
        stagger={0.08}
      >
        {processSteps.map((s) => (
          <StaggerItem as="li" key={s.n} className="border-t border-paper/15 pt-5">
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-[28px] tabular-nums leading-none text-paper">
                {s.n}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-teal-soft">
                {s.tag}
              </span>
            </div>
            <h3 className="mt-5 font-serif text-[20px] leading-tight text-paper">
              {s.title}
            </h3>
            <p className="mt-2 text-[14px] leading-6 text-paper/70">{s.body}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={120}>
        <div
          id="echipament"
          className="mt-16 grid gap-6 border-t border-paper/15 pt-8 md:grid-cols-2 md:gap-12"
        >
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-soft">
              Tehnologia, pe scurt
            </h3>
            <p className="mt-3 max-w-md text-[14px] leading-6 text-paper/65">
              Tratamentul se face pe un{" "}
              <a
                href="https://www.elekta.com/products/radiation-therapy/versa-hd/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="underline underline-offset-2 hover:text-paper"
              >
                accelerator liniar {clinic.equipment.accelerator}
              </a>
              , cu verificare imagistică înaintea
              fiecărei ședințe. Tehnologia rămâne însă doar instrumentul: planul
              și deciziile sunt ale echipei medicale.
            </p>
          </div>
          <p className="text-[12px] uppercase leading-6 tracking-[0.1em] text-paper/55 md:self-end md:text-right">
            {techSpecs.join(" · ")}
          </p>
        </div>
      </FadeIn>
    </div>
  );
}

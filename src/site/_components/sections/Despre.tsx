import { Pieces } from "./ArticleBody";
import { linkify } from "../../_lib/autolink";
import Image from "../../next/image";
import Link from "../../next/link";
import { clinic } from "../../_lib/clinic";
import { doctorPath } from "../../_lib/nav";
import { doctor } from "../../_lib/doctor";
import { photos } from "../../_lib/images";
import { ArrowIcon } from "../ui/Button";
import { FadeIn } from "../ui/motion/FadeIn";
import { Eyebrow, SectionHeading } from "../ui/Section";

/**
 * The doctor, given a real section: framed portrait with a name card, his
 * signature line as a pull-quote, and how he works in three calm paragraphs.
 * Editorial split layout on the sand plate.
 */
export function Despre() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
      <FadeIn className="lg:col-span-5">
        <div className="image-frame relative aspect-[4/5] max-w-md rounded-[24px] shadow-portrait">
          <Image
            src={photos.doctorPortrait}
            alt={photos.doctorPortraitAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="glass absolute bottom-4 left-4 z-10 rounded-xl px-4 py-3">
            <p className="font-serif text-[18px] leading-tight text-ink">
              {doctor.name}
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-text">
              {doctor.title}
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="lg:col-span-7">
        <FadeIn>
          <Eyebrow index="03">Medic</Eyebrow>
          <SectionHeading className="mt-5 max-w-xl">
            Tratamentul are un plan. Tu ai un medic.
          </SectionHeading>
        </FadeIn>

        <FadeIn delay={120}>
          <blockquote className="mt-8 border-l-2 border-teal/40 pl-5 font-serif text-[clamp(1.3rem,1.05rem+1.1vw,1.7rem)] italic leading-[1.3] text-ink-soft">
            „{doctor.quote}”
          </blockquote>

          <div className="mt-7 flex max-w-xl flex-col gap-4 text-[16px] leading-7 text-muted">
            {doctor.approach.map((p) => (
              <p key={p}><Pieces pieces={linkify(p, "/", new Set())} /></p>
            ))}
          </div>

          <Link
            href={doctorPath}
            className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-teal-deep underline-offset-4 hover:underline"
          >
            Despre {doctor.name}
            <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </Link>

          <a
            href={`tel:${clinic.contact.phoneHref}`}
            className="group mt-4 flex items-center gap-2 text-[15px] font-semibold text-teal-deep underline-offset-4 hover:underline"
          >
            Programează un consult · {clinic.contact.phone}
            <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </a>
        </FadeIn>
      </div>
    </div>
  );
}

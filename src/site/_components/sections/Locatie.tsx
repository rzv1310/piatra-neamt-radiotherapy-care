import { clinic } from "../../_lib/clinic";
import { ArrowIcon } from "../ui/Button";
import { FadeIn } from "../ui/motion/FadeIn";
import { Eyebrow, SectionHeading } from "../ui/Section";
import { MapEmbed } from "./MapEmbed";

export function Locatie() {
  const info: Array<[string, string, string | null]> = [
    ["Adresă", `${clinic.street}, ${clinic.postalCode} ${clinic.locality}`, clinic.maps.address],
    ["Program", `${clinic.hours.days}, ${clinic.hours.time}`, null],
    ["Telefon", clinic.contact.phone, `tel:${clinic.contact.phoneHref}`],
    ["E-mail", clinic.contact.email, `mailto:${clinic.contact.email}`],
  ];

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:items-start lg:gap-12">
      <FadeIn className="min-w-0 lg:col-span-5 lg:self-start">
        <Eyebrow index="07">Locație</Eyebrow>
        <SectionHeading className="mt-5">
          Unde mă găsești în Piatra Neamț.
        </SectionHeading>
        <dl className="mt-8 border-t border-line">
          {info.map(([k, v, href]) => (
            <div key={k} className="border-b border-line py-4">
              <dt className="text-[12px] font-bold uppercase tracking-[0.1em] text-accent-text">
                {k}
              </dt>
              <dd className="mt-1 break-words font-serif text-[19px] leading-tight text-ink">
                {href ? (
                  <a href={href} target={k === "Adresă" ? "_blank" : undefined} rel={k === "Adresă" ? "noopener noreferrer" : undefined} className="transition-colors hover:text-teal-deep">
                    {v}
                  </a>
                ) : v}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={clinic.maps.address}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 inline-flex min-h-12 items-center gap-2 rounded-[9px] bg-teal-deep px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink"
        >
          Deschide în Google Maps
          <ArrowIcon />
        </a>
      </FadeIn>

      <FadeIn delay={120} className="min-w-0 lg:col-span-7 lg:self-stretch">
        <div className="overflow-hidden rounded-[10px] [--homepage-map-height:202px] min-[360px]:[--homepage-map-height:182px] sm:[--homepage-map-height:180px] md:[--homepage-map-height:340px] lg:[--homepage-map-height:360px]">
          <MapEmbed src={clinic.maps.embed} height="var(--homepage-map-height)" />
        </div>
      </FadeIn>
    </div>
  );
}

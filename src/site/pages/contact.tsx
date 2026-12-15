import type { Metadata } from "../next";
import { Plate } from "../_components/layout/Plate";
import { ContactForm } from "../_components/sections/ContactForm";
import { FadeIn } from "../_components/ui/motion/FadeIn";
import { Stagger, StaggerItem } from "../_components/ui/motion/Stagger";
import { Eyebrow } from "../_components/ui/Section";
import { Breadcrumbs } from "../_components/ui/Breadcrumbs";
import { clinic } from "../_lib/clinic";
import { buildMetadata } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Contact și programare · Radioterapie Piatra Neamț" },
  description:
    "Programează o consultație de radioterapie în Piatra Neamț: telefon, e-mail și formular de contact. Dr. Tudor Ciobanu.",
  path: "/contact",
  type: "website",
});

const info: Array<[string, string, string | null]> = [
  ["Telefon", clinic.contact.phone, `tel:${clinic.contact.phoneHref}`],
  ["E-mail", clinic.contact.email, `mailto:${clinic.contact.email}`],
  ["Program", `${clinic.hours.days}, ${clinic.hours.time}`, null],
  ["Adresă", `${clinic.street}, ${clinic.postalCode} ${clinic.locality}`, clinic.maps.address],
];

export default function ContactPage() {
  return (
    <Plate tone="page">
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <Breadcrumbs
            items={[{ href: "/", label: "Acasă" }, { label: "Contact și programare" }]}
          />
        </FadeIn>
        <FadeIn>
          <div className="mt-8">
            <Eyebrow>Programare și contact</Eyebrow>
          </div>
          <h1 className="mt-5 max-w-3xl font-serif text-h2 text-ink">
            Sună pentru un consult de radioterapie în Piatra Neamț
          </h1>
        </FadeIn>

        <Stagger className="mt-12 grid min-w-0 gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-12" stagger={0.08}>
            {info.map(([k, v, href]) => (
              <StaggerItem
                key={k}
                className={`glass lift group min-w-0 rounded-2xl px-5 py-5 ${k === "Telefon" ? "order-1" : "order-3"} lg:order-1 lg:col-start-1`}
              >
                <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-sage">
                  {k}
                </div>
                {href ? (
                  <a
                    href={href}
                    target={k === "Adresă" ? "_blank" : undefined}
                    rel={k === "Adresă" ? "noopener noreferrer" : undefined}
                    className="mt-2 block whitespace-pre-line break-words font-serif text-[20px] leading-snug text-ink transition-colors hover:text-teal sm:text-[22px]"
                  >
                    {v}
                  </a>
                ) : (
                  <div className="mt-2 whitespace-pre-line break-words font-serif text-[20px] leading-snug text-ink sm:text-[22px]">
                    {v}
                  </div>
                )}
              </StaggerItem>
            ))}
          <FadeIn delay={120} className="order-2 my-5 min-w-0 self-start lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:my-0">
            <h2 className="mb-6 font-serif text-[28px] leading-tight text-ink sm:text-[32px]">
              Vrei să te sunăm noi pentru o programare?
            </h2>
            <div className="rounded-2xl bg-sand p-6 sm:p-8">
              <ContactForm />
            </div>
          </FadeIn>
        </Stagger>
      </div>
    </Plate>
  );
}

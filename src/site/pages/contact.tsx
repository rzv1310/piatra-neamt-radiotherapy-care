import type { Metadata } from "../next";
import { Plate } from "../_components/layout/Plate";
import { ContactForm } from "../_components/sections/ContactForm";
import { FadeIn } from "../_components/ui/motion/FadeIn";
import { Stagger, StaggerItem } from "../_components/ui/motion/Stagger";
import { Eyebrow } from "../_components/ui/Section";
import { JsonLd } from "../_components/seo/JsonLd";
import { Breadcrumbs } from "../_components/ui/Breadcrumbs";
import { clinic } from "../_lib/clinic";
import { buildMetadata, jsonLdContact } from "../_lib/site";

export const metadata: Metadata = buildMetadata({
  title: { absolute: "Contact & programare · Radioterapie Piatra Neamț" },
  description:
    "Programează o consultație de radioterapie în Piatra Neamț: telefon, e-mail și formular de contact. Dr. Tudor Ciobanu.",
  path: "/contact",
  type: "website",
});

const info: Array<[string, string, string | null]> = [
  ["Telefon", clinic.contact.phone, `tel:${clinic.contact.phoneHref}`],
  ["Email", clinic.contact.email, `mailto:${clinic.contact.email}`],
  ["Program", `${clinic.hours.days} ${clinic.hours.time}`, null],
  ["Adresă", `${clinic.street}\n${clinic.postalCode} ${clinic.locality}`, clinic.maps.address],
];

export default function ContactPage() {
  return (
    <Plate tone="page">
      <JsonLd data={jsonLdContact()} />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <Breadcrumbs
            items={[{ href: "/", label: "Acasă" }, { label: "Contact & programare" }]}
          />
        </FadeIn>
        <FadeIn>
          <div className="mt-8">
            <Eyebrow>Programare & contact</Eyebrow>
          </div>
          <h1 className="mt-5 max-w-3xl font-serif text-h2 text-ink">
            Programează un consult de radioterapie în Piatra Neamț.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-7 text-muted">
            Pentru primul consult îmi sunt utile diagnosticul, recomandarea
            medicului oncolog și investigațiile recente. Dacă nu le ai pe toate,
            trimite ce ai și îți spun ce mai este necesar.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Stagger className="flex min-w-0 flex-col gap-3" stagger={0.08}>
            {info.map(([k, v, href]) => (
              <StaggerItem
                key={k}
                className="glass lift group min-w-0 rounded-2xl px-5 py-5"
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
          </Stagger>

          <FadeIn delay={120} className="min-w-0 rounded-2xl bg-teal-deep p-6 sm:p-8">
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </Plate>
  );
}

import { useEffect, useRef, useState } from "react";
import type { Metadata } from "../next";
import Link from "../next/link";
import { Plate } from "../_components/layout/Plate";
import { MapEmbed } from "../_components/sections/MapEmbed";
import { ContactForm } from "../_components/sections/ContactForm";
import { FadeIn } from "../_components/ui/motion/FadeIn";
import { Stagger, StaggerItem } from "../_components/ui/motion/Stagger";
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
  ["E-mail", clinic.contact.email, `mailto:${clinic.contact.email}`],
  ["Program", `${clinic.hours.days}, ${clinic.hours.time}`, null],
  ["Adresă", `${clinic.street}, ${clinic.postalCode} ${clinic.locality}`, clinic.maps.address],
];

export default function ContactPage() {
  const formCardRef = useRef<HTMLDivElement>(null);
  const [mapHeight, setMapHeight] = useState(400);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const card = formCardRef.current;
    if (!card) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setMapHeight(card.getBoundingClientRect().height);
      setIsMobile(mobile.matches);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(card);
    mobile.addEventListener("change", update);
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", update);
    };
  }, []);

  return (
    <Plate tone="page">
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <h1 className="max-w-3xl font-serif text-h2 text-ink">
            Sună pentru un consult de radioterapie în Piatra Neamț
          </h1>
        </FadeIn>

        <Stagger className="mt-12 grid min-w-0 gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-12" stagger={0.08}>
          <StaggerItem className="order-1 grid min-w-0 grid-cols-2 gap-3 lg:col-start-1">
            <a
              href={`tel:${clinic.contact.phoneHref}`}
              className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-[9px] bg-teal-deep px-3 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sună-mă
            </a>
            <a
              href={`https://wa.me/${clinic.contact.phoneHref.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-[9px] bg-[#25D366] px-3 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41" /></svg>
              WhatsApp
            </a>
          </StaggerItem>
            {info.map(([k, v, href]) => (
              <StaggerItem
                key={k}
                className="glass lift group order-3 min-w-0 rounded-2xl px-5 py-5 lg:order-1 lg:col-start-1"
              >
                <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-accent-text">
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
            <div ref={formCardRef} className="rounded-2xl bg-sand p-6 sm:p-8">
              <ContactForm />
            </div>
          </FadeIn>
        </Stagger>
        <FadeIn className="mt-8">
          <Link href="/radioterapie-decontata-cas#documente" className="inline-flex font-semibold text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal">
            Ce documente sunt necesare pentru decontare?
          </Link>
        </FadeIn>
      </div>
      <div className="mx-auto w-full max-w-6xl px-5 pb-[30px] sm:px-8">
        <div className="mx-auto w-full">
          <div className="overflow-hidden rounded-[10px]">
            <MapEmbed src={clinic.maps.embed} height={isMobile ? mapHeight / 2 : mapHeight} />
          </div>
          <a
            href={clinic.maps.address}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[40px] inline-flex min-h-12 w-full items-center justify-center rounded-[9px] bg-teal-deep px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
          >
            Obține indicații
          </a>
        </div>
        <FadeIn className="mt-10">
          <Breadcrumbs
            items={[{ href: "/", label: "Acasă" }, { label: "Contact și programare" }]}
          />
        </FadeIn>
      </div>
    </Plate>
  );
}

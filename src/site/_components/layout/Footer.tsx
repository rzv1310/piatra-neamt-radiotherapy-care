import { Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "../../next/link";
import { clinic } from "../../_lib/clinic";
import { conditions } from "../../_lib/conditions";
import { legalLinks, primaryNav } from "../../_lib/nav";
import { services } from "../../_lib/services";
import { conditionPath, servicePath, site } from "../../_lib/site";
import { Motif } from "../ui/Motif";
import { CookieSettingsButton } from "./CookieSettingsButton";


const fLink =
  "group relative inline-flex w-fit items-center text-muted transition-colors hover:text-ink";
const underline =
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-teal-deep after:transition-transform after:duration-300 group-hover:after:scale-x-100";

export function Footer() {
  return (
    <footer className="relative w-full text-ink">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-teal-deep opacity-[0.07]">
        <Motif className="spin-slow h-full w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <h2 className="font-serif text-[22px] leading-none text-ink">
              <Link href="/" className="transition-opacity hover:opacity-75">
                Radioterapie{" "}
                <span className="text-teal-deep">Piatra Neamț</span>
              </Link>
            </h2>
            <p className="mt-4 max-w-xs text-[14px] leading-6 text-muted">
              Radioterapie oncologică modernă în municipiul Piatra Neamț,
              planificată individual pentru fiecare pacient.
            </p>
            <address className="mt-6 flex flex-col gap-2 not-italic text-[14px] text-muted">
              <a href={clinic.maps.address} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                {clinic.street}, {clinic.postalCode} {clinic.locality}
              </a>
              <a href={`tel:${clinic.contact.phoneHref}`} className={`${fLink} ${underline} font-bold`}>
                {clinic.contact.phone}
              </a>
              <a href={`mailto:${clinic.contact.email}`} className={`${fLink} ${underline}`}>
                {clinic.contact.email}
              </a>
              <span>
                {clinic.hours.days}, {clinic.hours.time}
              </span>
              <span className="flex items-center gap-4">
                <a href="https://www.facebook.com/tudor.ciobanu.3" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted transition-colors hover:text-ink">
                  <Facebook size={20} strokeWidth={1.75} aria-hidden />
                </a>
                <a href="https://www.instagram.com/dr.tudor.ciobanu/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted transition-colors hover:text-ink">
                  <Instagram size={20} strokeWidth={1.75} aria-hidden />
                </a>
                <a href="https://www.linkedin.com/in/tudor-ciobanu-39830010a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted transition-colors hover:text-ink">
                  <Linkedin size={20} strokeWidth={1.75} aria-hidden />
                </a>
              </span>
            </address>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-deep">
              <Link href="/servicii" className="transition-colors hover:text-ink">
                Tratamente
              </Link>
            </h3>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)} className={`${fLink} ${underline}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-deep">
              <Link href="/afectiuni" className="transition-colors hover:text-ink">
                Afecțiuni
              </Link>
            </h3>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {conditions.map((c) => (
                <li key={c.slug}>
                  <Link href={conditionPath(c.slug)} className={`${fLink} ${underline}`}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-deep">
              Navigare
            </h3>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {primaryNav.filter((n) => n.href !== "/radioterapie-decontata-cas").map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={`${fLink} ${underline}`}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/radioterapie-decontata-cas" className={`${fLink} ${underline}`}>
                  Radioterapie prin CAS
                </Link>
              </li>
              <li>
                <a href="https://reclamatiisal.anpc.ro/" target="_blank" rel="nofollow noopener noreferrer" className={`${fLink} ${underline}`}>
                  ANPC-SAL
                </a>
              </li>
              <li>
                <a href="https://consumer-redress.ec.europa.eu/index_ro" target="_blank" rel="nofollow noopener noreferrer" className={`${fLink} ${underline}`}>
                  ANPC-SOL
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className={`${fLink} ${underline}`}>
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-teal-deep/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 py-6 text-[12px] text-muted sm:flex-row sm:justify-between sm:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}

import Link from "../../next/link";
import { clinic } from "../../_lib/clinic";
import { conditions } from "../../_lib/conditions";
import { homeAnchors, legalLinks, primaryNav } from "../../_lib/nav";
import { services } from "../../_lib/services";
import { conditionPath, servicePath, site } from "../../_lib/site";
import { Motif } from "../ui/Motif";
import { CookieSettingsButton } from "./CookieSettingsButton";


const fLink =
  "group relative inline-flex w-fit items-center text-paper/72 transition-colors hover:text-paper";
const underline =
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-teal-soft after:transition-transform after:duration-300 group-hover:after:scale-x-100";

export function Footer() {
  return (
    <footer className="relative w-full text-paper">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-teal-soft opacity-[0.07]">
        <Motif className="spin-slow h-full w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-[30px] leading-none text-paper">
              Radioterapie{" "}
              <span className="text-teal-soft">Piatra Neamț</span>
            </p>
            <p className="mt-4 max-w-xs text-[14px] leading-6 text-paper/72">
              Radioterapie oncologică modernă, planificată individual pentru
              fiecare pacient.
            </p>
            <address className="mt-6 flex flex-col gap-2 not-italic text-[14px] text-paper/72">
              <span>
                {clinic.street}, {clinic.postalCode} {clinic.locality}
              </span>
              <a href={`tel:${clinic.contact.phoneHref}`} className={`${fLink} ${underline}`}>
                {clinic.contact.phone}
              </a>
              <a href={`mailto:${clinic.contact.email}`} className={`${fLink} ${underline}`}>
                {clinic.contact.email}
              </a>
              <span>
                {clinic.hours.days} {clinic.hours.time}
              </span>
              <a href="https://www.facebook.com/tudor.ciobanu.3" target="_blank" rel="noopener noreferrer" className={`${fLink} ${underline}`}>
                Facebook
              </a>
              <a href="https://www.instagram.com/dr.tudor.ciobanu/" target="_blank" rel="noopener noreferrer" className={`${fLink} ${underline}`}>
                Instagram
              </a>
              <a href="https://amethyst-radiotherapy.ro/doctor/dr-tudor-ciobanu/" target="_blank" rel="nofollow noopener" className={`${fLink} ${underline}`}>
                Profil Amethyst
              </a>
            </address>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-soft">
              <Link href="/servicii" className="transition-colors hover:text-paper">
                Tratamente
              </Link>
            </p>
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
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-soft">
              <Link href="/afectiuni" className="transition-colors hover:text-paper">
                Afecțiuni
              </Link>
            </p>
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
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-soft">
              Navigare
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {[...primaryNav, ...homeAnchors].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={`${fLink} ${underline}`}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-paper/14">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 py-6 text-[12px] text-paper/62 sm:flex-row sm:justify-between sm:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-paper">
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

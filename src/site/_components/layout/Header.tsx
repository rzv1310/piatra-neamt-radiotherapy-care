import Link from "../../next/link";
import { usePathname } from "../../next/navigation";
import { useEffect, useState } from "react";
import { clinic } from "../../_lib/clinic";
import { primaryNav } from "../../_lib/nav";
import { Logo } from "../ui/Logo";
import { MobileMenu } from "./MobileMenu";

type Tone = "dark" | "light";

const DARK_PLATES = new Set(["dark", "photo"]);

/**
 * Light tone = light controls (over dark/photo plates). Dark tone =
 * ink-on-light controls. Sampled just under the lockup so we read the plate
 * actually behind the header, hauskit-style.
 */
function detectHeaderTone(): Tone {
  if (typeof window === "undefined") return "light";
  const x = window.innerWidth / 2;
  const y = 56;
  const els = document.elementsFromPoint(x, y);
  for (const el of els) {
    const plate = (el as HTMLElement).closest?.<HTMLElement>("[data-plate-tone]");
    if (plate) {
      const tone = plate.dataset.plateTone;
      return tone && DARK_PLATES.has(tone) ? "light" : "dark";
    }
  }
  // Nothing under the sample point = the cream body gutter.
  return "dark";
}

/**
 * Transparent floating header (hauskit model): no bar, just the brand lockup
 * and two pills floating over the plates, recoloured per the plate beneath.
 * Plates slide under it freely - there is no header band to collide with.
 */
export function Header() {
  const pathname = usePathname();
  const [tone, setTone] = useState<Tone>("light");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTone(detectHeaderTone()));
    };
    // Defer until after first paint so plates are measurable.
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const pillClass =
    tone === "light"
      ? "bg-paper text-ink hover:bg-cream"
      : "bg-ink text-paper hover:bg-teal-deep";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex h-[72px] w-full items-center justify-between px-6 pt-2 sm:px-10 sm:pt-3 md:px-14">
        <Logo tone={tone === "light" ? "invert" : "ink"} />

        <nav
          aria-label="Principal"
          className="hidden items-center gap-6 md:flex"
        >
          {primaryNav.map((n) => {
            const active =
              pathname === n.href || pathname.startsWith(`${n.href}/`);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "text-[13px] font-semibold transition-colors",
                  tone === "light"
                    ? "text-paper/85 hover:text-paper"
                    : "text-ink/70 hover:text-ink",
                  active ? "underline decoration-teal underline-offset-8" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${clinic.contact.phoneHref}`}
            aria-label={`Sună-mă la ${clinic.contact.phone}`}
            className={`inline-flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-semibold shadow-soft transition-colors sm:px-4 ${pillClass}`}
          >
            <PhoneGlyph />
            <span className="hidden sm:inline">{clinic.contact.phone}</span>
          </a>
          <MobileMenu pillClass={pillClass} />
        </div>
      </div>
    </header>
  );
}

function PhoneGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.6 3.6a1.4 1.4 0 0 1 1.2.7l1.5 2.6a1.4 1.4 0 0 1-.2 1.7L8 9.5a11 11 0 0 0 4.5 4.5l.9-1.1a1.4 1.4 0 0 1 1.7-.2l2.6 1.5a1.4 1.4 0 0 1 .7 1.2v2.4a1.6 1.6 0 0 1-1.7 1.6C9.7 19.3 4.7 14.3 4 7.3a1.6 1.6 0 0 1 1.6-1.7z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

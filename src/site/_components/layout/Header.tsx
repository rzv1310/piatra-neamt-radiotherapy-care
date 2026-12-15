import Link from "../../next/link";
import { usePathname } from "../../next/navigation";
import { clinic } from "../../_lib/clinic";
import { primaryNav } from "../../_lib/nav";
import { Logo } from "../ui/Logo";
import { MobileMenu } from "./MobileMenu";

type Tone = "dark" | "light";

/**
 * Fixed header bar with a solid cream background; plates pin below it.
 */
export function Header() {
  const pathname = usePathname();
  const tone = "dark" as Tone;

  const pillClass =
    tone === "light"
      ? "bg-paper text-ink hover:bg-cream"
      : "bg-teal-deep text-paper hover:bg-teal";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-teal-deep bg-cream">
      <div className="pointer-events-auto mx-auto flex h-[72px] w-full items-center justify-between px-6 sm:px-10 md:px-14">
        <Logo tone={tone === "light" ? "invert" : "ink"} />

        <nav
          aria-label="Principal"
          className="hidden items-center gap-4 md:flex lg:gap-6"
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
          <MobileMenu pillClass={pillClass} />
          <a
            href={`tel:${clinic.contact.phoneHref}`}
            aria-label={`Sună-mă la ${clinic.contact.phone}`}
            className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[9px] px-3 text-[13px] font-semibold shadow-soft transition-colors sm:px-4 ${pillClass}`}
          >
            <PhoneGlyph />
            <span className="hidden sm:inline">{clinic.contact.phone}</span>
          </a>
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

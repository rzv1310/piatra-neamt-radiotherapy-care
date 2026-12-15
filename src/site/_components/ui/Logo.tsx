import Link from "../../next/link";

/**
 * Brand mark: an open ring (the aperture / care) cradling a focal point, with a
 * warm beam striking that focus - the convergence of a single shaped beam on
 * one target, the essence of modern radiotherapy. Deliberately abstract, not a
 * genre cliché (no crosshair, atom, ribbon or cross), and built from plain
 * paths so it renders identically in the header and as a favicon.
 */
export function Logo({
  className = "",
  tone = "ink",
}: {
  className?: string;
  /** `invert` renders the wordmark light, for use over dark/photo plates. */
  tone?: "ink" | "invert";
}) {
  const invert = tone === "invert";
  return (
    <Link
      href="/"
      aria-label="Radioterapie Piatra Neamț - acasă"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-md bg-ink text-paper"
      >
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
          {/* open ring cradling the focus */}
          <path
            d="M22.6 8.4 A 9.5 9.5 0 1 0 22.6 23.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* warm beam striking the focal point */}
          <line
            x1="26"
            y1="7"
            x2="18.2"
            y2="14.2"
            stroke="#b89a72"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* focal point */}
          <circle cx="16" cy="16" r="3.3" fill="currentColor" />
        </svg>
      </span>
      <span
        className={`flex flex-col leading-none ${invert ? "text-paper" : "text-ink"}`}
      >
        <span className="font-serif text-[18px]">Radioterapie</span>
        <span
          className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
            invert ? "text-teal-soft" : "text-accent-text"
          }`}
        >
          Piatra Neamț
        </span>
      </span>
    </Link>
  );
}

import type { FaqEntry } from "../../_lib/content/types";

/**
 * FAQ accordion built on native <details>, so every answer is present in the
 * static HTML — the FAQPage JSON-LD and the visible content stay identical.
 * Server component; the open/close transition is pure CSS (see globals.css)
 * and is disabled under `prefers-reduced-motion`.
 */
export function FaqAccordion({
  items,
  name,
  defaultOpen = 0,
}: {
  items: readonly FaqEntry[];
  /** Groups the <details> so only one stays open at a time. */
  name: string;
  defaultOpen?: number;
}) {
  return (
    <div>
      {items.map((f, i) => (
        <details
          key={f.q}
          name={name}
          open={i === defaultOpen}
          className="faq border-b border-line first:border-t"
        >
          <summary className="faq-summary flex w-full cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
            <h3 className="font-serif text-[19px] leading-snug text-ink sm:text-[21px]">
              {f.q}
            </h3>
            <span
              aria-hidden
              className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-teal-deep"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <div className="faq-body pb-6 pr-10">
            <p className="max-w-2xl text-[15px] leading-7 text-muted">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

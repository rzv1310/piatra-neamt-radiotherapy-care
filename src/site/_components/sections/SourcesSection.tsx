import { SOURCES_DISCLAIMER, type ExternalSource } from "../../_lib/external-sources";

export function SourcesSection({ sources }: { sources: readonly ExternalSource[] }) {
  return (
    <section aria-labelledby="sources-heading" className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
      <h2 id="sources-heading" className="font-serif text-[28px] leading-tight text-ink">Surse și informații suplimentare</h2>
      <ul className="mt-6 space-y-3">
        {sources.map((source) => (
          <li key={`${source.label}-${source.href}`}>
            <a
              href={source.href}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-[15px] leading-7 text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-7 border-t border-line pt-6 text-[14px] leading-7 text-muted">{SOURCES_DISCLAIMER}</p>
    </section>
  );
}

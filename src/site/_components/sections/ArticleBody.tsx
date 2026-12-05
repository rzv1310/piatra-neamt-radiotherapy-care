import type { ContentSection } from "../../_lib/content/types";
import { RESERVED_ANCHORS, slugify } from "../../_lib/format";

/** Stable, unique, non-reserved anchors for the article sections. */
export function sectionAnchors(sections: readonly ContentSection[]) {
  const seen = new Set<string>();
  return sections.map((s) => {
    let id = slugify(s.heading) || "sectiune";
    if (RESERVED_ANCHORS.has(id)) id = `${id}-detalii`;
    let candidate = id;
    let n = 2;
    while (seen.has(candidate)) candidate = `${id}-${n++}`;
    seen.add(candidate);
    return { id: candidate, title: s.heading };
  });
}

/**
 * Long-form article body: one real <h2> per section, paragraphs, optional list.
 * Rendered as pure server markup without scroll-reveal wrappers so crawlers
 * always see fully opaque medical copy.
 */
export function ArticleBody({ sections }: { sections: readonly ContentSection[] }) {
  const anchors = sectionAnchors(sections);
  return (
    <article className="max-w-3xl">
      {sections.map((s, i) => (
        <section
          key={anchors[i].id}
          id={anchors[i].id}
          className="scroll-mt-28 border-t border-line py-9 first:border-t-0 first:pt-0"
        >
          <h2 className="font-serif text-[clamp(1.4rem,1.15rem+1.1vw,2rem)] leading-[1.15] text-ink">
            {s.heading}
          </h2>
          {s.body.map((p, j) => (
            <p key={j} className="mt-5 text-[16px] leading-8 text-muted">
              {p}
            </p>
          ))}
          {s.list?.length ? (
            <ul className="mt-5 grid gap-2.5">
              {s.list.map((li, k) => (
                <li
                  key={k}
                  className="grid grid-cols-[28px_1fr] gap-3 text-[16px] leading-7 text-muted"
                >
                  <span className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-teal">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}

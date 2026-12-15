import type { ContentSection } from "../../_lib/content/types";
import { RESERVED_ANCHORS, slugify } from "../../_lib/format";
import { linkify, type Piece } from "../../_lib/autolink";
import Link from "../../next/link";
import { usePathname } from "../../next/navigation";

export function Pieces({ pieces }: { pieces: Piece[] }) {
  return (
    <>
      {pieces.map((x, i) =>
        typeof x === "string" ? (
          x
        ) : (
          <Link key={i} href={x.href} className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">
            {x.text}
          </Link>
        ),
      )}
    </>
  );
}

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
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  const used = new Set<string>();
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
              <Pieces pieces={linkify(p, path, used)} />
            </p>
          ))}
          {s.list?.length ? (
            <ul className="mt-5 grid gap-2.5">
              {s.list.map((li, k) => (
                <li
                  key={k}
                  className="grid grid-cols-[28px_1fr] gap-3 text-[16px] leading-7 text-muted"
                >
                  <span className="mt-1 font-mono text-[12px] font-semibold tabular-nums text-accent-text">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span><Pieces pieces={linkify(li, path, used)} /></span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}

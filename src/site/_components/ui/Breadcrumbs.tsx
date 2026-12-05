import Link from "../../next/link";

export type Crumb = { href?: string; label: string };

/**
 * Visible breadcrumb trail. Labels must match the BreadcrumbList JSON-LD
 * emitted for the same page (see `_lib/site.ts`).
 */
export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: "light" | "dark";
}) {
  const muted = tone === "dark" ? "text-paper/60" : "text-muted";
  const current = tone === "dark" ? "text-paper" : "text-ink";
  const hover = tone === "dark" ? "hover:text-paper" : "hover:text-ink";
  const sep = tone === "dark" ? "text-paper/30" : "text-line";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] ${muted}`}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${it.label}-${i}`} className="flex items-center gap-2">
              {it.href && !last ? (
                <Link href={it.href} className={`${hover} transition-colors`}>
                  {it.label}
                </Link>
              ) : (
                <span className={current} aria-current={last ? "page" : undefined}>
                  {it.label}
                </span>
              )}
              {!last ? (
                <span aria-hidden className={sep}>
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import Link from "../../next/link";
import { ArrowIcon } from "./Button";
import { Stagger, StaggerItem } from "./motion/Stagger";

export type LinkCardItem = {
  href: string;
  code?: string;
  title: string;
  sub?: string;
};

/** Grid of link cards - related treatments, conditions, hub listings. */
export function LinkCardGrid({
  items,
  columns = 3,
}: {
  items: LinkCardItem[];
  columns?: 2 | 3;
}) {
  if (!items.length) return null;
  const cols = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <Stagger as="ul" className={`grid grid-cols-1 gap-4 ${cols}`} stagger={0.06}>
      {items.map((it) => (
        <StaggerItem as="li" key={it.href}>
          <Link
            href={it.href}
            className="glass lift group flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-teal/50"
          >
            <div className="flex items-center justify-between">
              {it.code ? (
                <span className="font-mono text-[12px] font-semibold tracking-wide text-accent-text">
                  {it.code}
                </span>
              ) : (
                <span />
              )}
              <ArrowIcon className="text-teal transition-transform group-hover:translate-x-1" />
            </div>
            <span className="mt-4 block font-serif text-[20px] leading-tight text-ink transition-colors group-hover:text-teal-deep">
              {it.title}
            </span>
            {it.sub ? (
              <span className="mt-2 block text-[14px] leading-6 text-muted">
                {it.sub}
              </span>
            ) : null}
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

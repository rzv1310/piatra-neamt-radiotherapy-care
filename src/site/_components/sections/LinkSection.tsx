import Link from "../../next/link";
import { LinkCardGrid, type LinkCardItem } from "../ui/LinkCards";
import { FadeIn } from "../ui/motion/FadeIn";
import { Eyebrow } from "../ui/Section";

/** An eyebrow + heading + "see all" link above a grid of link cards. */
export function LinkSection({
  eyebrow,
  title,
  items,
  moreHref,
  moreLabel,
  columns = 3,
}: {
  eyebrow: string;
  title: string;
  items: LinkCardItem[];
  moreHref?: string;
  moreLabel?: string;
  columns?: 2 | 3;
}) {
  if (!items.length) return null;
  return (
    <section>
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 font-serif text-[clamp(1.35rem,1.1rem+1vw,1.9rem)] leading-tight text-ink">
              {title}
            </h2>
          </div>
          {moreHref && moreLabel ? (
            <Link
              href={moreHref}
              className="text-[14px] font-semibold text-teal-deep underline-offset-4 hover:underline"
            >
              {moreLabel} →
            </Link>
          ) : null}
        </div>
      </FadeIn>
      <div className="mt-8">
        <LinkCardGrid items={items} columns={columns} />
      </div>
    </section>
  );
}

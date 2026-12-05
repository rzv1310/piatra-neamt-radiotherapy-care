import { jsonLdLegal } from "../../_lib/site";
import { Plate } from "../layout/Plate";
import { JsonLd } from "../seo/JsonLd";
import { Breadcrumbs } from "../ui/Breadcrumbs";
import { FadeIn } from "../ui/motion/FadeIn";

export function LegalArticle({
  title,
  path,
  updated = "decembrie 2026",
  children,
}: {
  title: string;
  path: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <Plate tone="page">
      <JsonLd data={jsonLdLegal(path, title)} />
      <article className="relative mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <Breadcrumbs
            items={[{ href: "/", label: "Acasă" }, { label: title }]}
          />
          <h1 className="mt-8 font-serif text-[40px] leading-[1.05] text-ink sm:text-[56px]">
            {title}
          </h1>
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-muted">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-clay" />
            Ultima actualizare: {updated}
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 text-[15px] leading-7 text-muted [&_a]:text-teal [&_a]:underline-offset-2 hover:[&_a]:underline [&_h2]:mt-6 [&_h2]:font-serif [&_h2]:text-[24px] [&_h2]:text-ink [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
            {children}
          </div>
        </FadeIn>
      </article>
    </Plate>
  );
}

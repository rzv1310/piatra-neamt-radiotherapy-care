import { createFileRoute, notFound } from "@tanstack/react-router";
import { ConditionPage } from "@/site/_components/templates/ConditionPage";
import { getCondition } from "@/site/_lib/conditions";
import { buildMetadata, conditionPath } from "@/site/_lib/site";
import { toHead } from "@/site/head";
import cancerSanSchema from "@/site/_lib/cancer-san-schema.json";

export const Route = createFileRoute("/afectiuni/$slug")({
  loader: ({ params }) => {
    const item = getCondition(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getCondition(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    const metadata = toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path: conditionPath(item.slug),
        type: "article",
        modifiedTime: item.lastReviewed,
      }),
    );
    return item.slug === "cancer-san"
      ? { ...metadata, scripts: [{ type: "application/ld+json", children: JSON.stringify(cancerSanSchema) }] }
      : metadata;
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useLoaderData();
  return (
    <>
      <ConditionPage slug={slug} />
    </>
  );
}

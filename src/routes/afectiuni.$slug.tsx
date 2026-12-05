import { createFileRoute, notFound } from "@tanstack/react-router";
import { JsonLd } from "@/site/_components/seo/JsonLd";
import { ConditionPage } from "@/site/_components/templates/ConditionPage";
import { getCondition } from "@/site/_lib/conditions";
import { buildMetadata, conditionPath, jsonLdCondition } from "@/site/_lib/site";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/afectiuni/$slug")({
  loader: ({ params }) => {
    const item = getCondition(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getCondition(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    return toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path: conditionPath(item.slug),
        type: "article",
        modifiedTime: item.lastReviewed,
      }),
    );
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useLoaderData();
  return (
    <>
      <JsonLd data={jsonLdCondition(slug)} />
      <ConditionPage slug={slug} />
    </>
  );
}

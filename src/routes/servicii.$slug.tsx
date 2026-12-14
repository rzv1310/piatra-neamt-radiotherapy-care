import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage } from "@/site/_components/templates/ServicePage";
import { getService } from "@/site/_lib/services";
import { buildMetadata, servicePath } from "@/site/_lib/site";
import { toHead } from "@/site/head";
import curativeSchema from "@/site/_lib/radioterapie-curativa-schema.json";
import palliativeSchema from "@/site/_lib/radioterapie-paliativa-schema.json";

export const Route = createFileRoute("/servicii/$slug")({
  loader: ({ params }) => {
    const item = getService(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getService(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    const head = toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path: servicePath(item.slug),
        type: "article",
        modifiedTime: item.lastReviewed,
      }),
    );
    const schema =
      item.slug === "radioterapie-curativa"
        ? curativeSchema
        : item.slug === "radioterapie-paliativa"
          ? palliativeSchema
          : undefined;
    if (!schema) return head;
    return {
      ...head,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useLoaderData();
  return (
    <>
      <ServicePage slug={slug} />
    </>
  );
}

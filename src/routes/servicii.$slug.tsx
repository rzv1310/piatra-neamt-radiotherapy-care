import { createFileRoute, notFound } from "@tanstack/react-router";
import { JsonLd } from "@/site/_components/seo/JsonLd";
import { ServicePage } from "@/site/_components/templates/ServicePage";
import { getService } from "@/site/_lib/services";
import { buildMetadata, servicePath, jsonLdService } from "@/site/_lib/site";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/servicii/$slug")({
  loader: ({ params }) => {
    const item = getService(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getService(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    return toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path: servicePath(item.slug),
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
      <JsonLd data={jsonLdService(slug)} />
      <ServicePage slug={slug} />
    </>
  );
}

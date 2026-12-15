import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage } from "@/site/_components/templates/ServicePage";
import { getService } from "@/site/_lib/services";
import { buildMetadata, servicePath } from "@/site/_lib/site";
import { toHead } from "@/site/head";
import curativeSchema from "@/site/_lib/radioterapie-curativa-schema.json";
import palliativeSchema from "@/site/_lib/radioterapie-paliativa-schema.json";
import imrtVmatSchema from "@/site/_lib/imrt-vmat-schema.json";
import srsSchema from "@/site/_lib/srs-schema.json";
import srtSbrtSchema from "@/site/_lib/srt-sbrt-schema.json";
import dibhSchema from "@/site/_lib/dibh-schema.json";
import igrtSchema from "@/site/_lib/igrt-schema.json";
import { withMedicalPageMetadata } from "@/site/_lib/schema-citations";

const serviceSchemas = {
  "radioterapie-curativa": curativeSchema,
  "radioterapie-paliativa": palliativeSchema,
  "imrt-vmat": imrtVmatSchema,
  srs: srsSchema,
  "srt-sbrt": srtSbrtSchema,
  dibh: dibhSchema,
  igrt: igrtSchema,
};

export const Route = createFileRoute("/servicii/$slug")({
  loader: ({ params }) => {
    const item = getService(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getService(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    const path = servicePath(item.slug);
    const head = toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path,
        type: "article",
        modifiedTime: item.updatedAt,
      }),
    );
    const schema = serviceSchemas[item.slug as keyof typeof serviceSchemas];
    if (!schema) return head;
    return {
      ...head,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(withMedicalPageMetadata(schema, path, item.updatedAt)) }],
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

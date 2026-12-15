import { createFileRoute, notFound } from "@tanstack/react-router";
import { ConditionPage } from "@/site/_components/templates/ConditionPage";
import { getCondition } from "@/site/_lib/conditions";
import { buildMetadata, conditionPath } from "@/site/_lib/site";
import { toHead } from "@/site/head";
import cancerSanSchema from "@/site/_lib/cancer-san-schema.json";
import cancerCapGatSchema from "@/site/_lib/cancer-cap-gat-schema.json";
import cancerProstataSchema from "@/site/_lib/cancer-prostata-schema.json";
import cancerPulmonarSchema from "@/site/_lib/cancer-pulmonar-schema.json";
import metastazeSchema from "@/site/_lib/metastaze-oligometastatice-osoase-schema.json";
import tumoriCerebraleSchema from "@/site/_lib/tumori-cerebrale-schema.json";
import { withMedicalPageMetadata, type SchemaWithGraph } from "@/site/_lib/schema-citations";

const conditionSchemas: Record<string, SchemaWithGraph> = {
  "cancer-san": cancerSanSchema,
  "cancer-cap-gat": cancerCapGatSchema,
  "cancer-prostata": cancerProstataSchema,
  "cancer-pulmonar": cancerPulmonarSchema,
  "metastaze-oligometastatice-osoase": metastazeSchema,
  "tumori-cerebrale": tumoriCerebraleSchema,
};

export const Route = createFileRoute("/afectiuni/$slug")({
  loader: ({ params }) => {
    const item = getCondition(params.slug);
    if (!item) throw notFound();
    return { slug: item.slug };
  },
  head: ({ loaderData }) => {
    const item = loaderData ? getCondition(loaderData.slug) : undefined;
    if (!item) return { meta: [{ title: "Pagina nu a fost găsită" }, { name: "robots", content: "noindex" }] };
    const path = conditionPath(item.slug);
    const metadata = toHead(
      buildMetadata({
        title: { absolute: item.seo.title },
        description: item.seo.description,
        keywords: item.seo.keywords,
        path,
        type: "article",
        modifiedTime: item.updatedAt,
      }),
    );
    const schema = conditionSchemas[item.slug];
    return schema
      ? { ...metadata, scripts: [{ type: "application/ld+json", children: JSON.stringify(withMedicalPageMetadata(schema, path, item.updatedAt)) }] }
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

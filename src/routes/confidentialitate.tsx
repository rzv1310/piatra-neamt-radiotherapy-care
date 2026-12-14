import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/confidentialitate";
import { toHead } from "@/site/head";
import schema from "@/site/_lib/confidentialitate-schema.json";

export const Route = createFileRoute("/confidentialitate")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  component: Page,
});

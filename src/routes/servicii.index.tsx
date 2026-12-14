import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/servicii";
import { toHead } from "@/site/head";
import servicesSchema from "@/site/_lib/services-schema.json";

export const Route = createFileRoute("/servicii/")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(servicesSchema) }],
  }),
  component: Page,
});

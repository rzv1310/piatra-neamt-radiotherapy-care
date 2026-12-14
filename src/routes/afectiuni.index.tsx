import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/afectiuni";
import { toHead } from "@/site/head";
import conditionsSchema from "@/site/_lib/conditions-schema.json";

export const Route = createFileRoute("/afectiuni/")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(conditionsSchema) }],
  }),
  component: Page,
});

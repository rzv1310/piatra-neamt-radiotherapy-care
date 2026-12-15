import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/politica-editoriala";
import { toHead } from "@/site/head";
import editorialSchema from "@/site/_lib/politica-editoriala-schema.json";

export const Route = createFileRoute("/politica-editoriala")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(editorialSchema) }],
  }),
  component: Page,
});

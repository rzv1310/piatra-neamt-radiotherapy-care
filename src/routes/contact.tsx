import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/contact";
import { toHead } from "@/site/head";
import contactSchema from "@/site/_lib/contact-schema.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(contactSchema) }],
  }),
  component: Page,
});

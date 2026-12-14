import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/informare-pacient";
import { toHead } from "@/site/head";
import schema from "@/site/_lib/informare-pacient-schema.json";

export const Route = createFileRoute("/informare-pacient")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  component: Page,
});

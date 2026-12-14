import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/drepturi-pacient";
import { toHead } from "@/site/head";
import schema from "@/site/_lib/drepturi-pacient-schema.json";

export const Route = createFileRoute("/drepturi-pacient")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  component: Page,
});

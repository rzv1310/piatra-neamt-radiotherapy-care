import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/termeni";
import { toHead } from "@/site/head";
import schema from "@/site/_lib/termeni-schema.json";

export const Route = createFileRoute("/termeni")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schema) }],
  }),
  component: Page,
});

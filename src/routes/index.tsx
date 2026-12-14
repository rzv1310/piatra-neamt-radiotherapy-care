import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/home";
import { toHead } from "@/site/head";
import homeSchema from "@/site/_lib/home-schema.json";

export const Route = createFileRoute("/")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(homeSchema) }],
  }),
  component: Page,
});

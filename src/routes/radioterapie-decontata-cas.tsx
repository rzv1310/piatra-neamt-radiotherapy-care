import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/radioterapie-decontata-cas";
import { toHead } from "@/site/head";
import casSchema from "@/site/_lib/radioterapie-decontata-cas-schema.json";

export const Route = createFileRoute("/radioterapie-decontata-cas")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(casSchema) }],
  }),
  component: Page,
});

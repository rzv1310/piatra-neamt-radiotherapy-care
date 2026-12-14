import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/dr-tudor-ciobanu";
import { toHead } from "@/site/head";
import doctorSchema from "@/site/_lib/doctor-schema.json";

export const Route = createFileRoute("/dr-tudor-ciobanu")({
  head: () => ({
    ...toHead(metadata),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(doctorSchema) }],
  }),
  component: Page,
});

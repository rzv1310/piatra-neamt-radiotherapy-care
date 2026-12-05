import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/confidentialitate";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/confidentialitate")({
  head: () => toHead(metadata),
  component: Page,
});

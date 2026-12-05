import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/contact";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/contact")({
  head: () => toHead(metadata),
  component: Page,
});

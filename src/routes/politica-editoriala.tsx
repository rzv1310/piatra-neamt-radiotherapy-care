import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/politica-editoriala";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/politica-editoriala")({
  head: () => toHead(metadata),
  component: Page,
});

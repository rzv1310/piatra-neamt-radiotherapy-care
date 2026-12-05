import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/servicii";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/servicii/")({
  head: () => toHead(metadata),
  component: Page,
});

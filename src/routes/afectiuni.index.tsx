import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/afectiuni";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/afectiuni/")({
  head: () => toHead(metadata),
  component: Page,
});

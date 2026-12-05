import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/drepturi-pacient";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/drepturi-pacient")({
  head: () => toHead(metadata),
  component: Page,
});

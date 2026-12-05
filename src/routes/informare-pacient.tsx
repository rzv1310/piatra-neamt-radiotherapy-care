import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/informare-pacient";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/informare-pacient")({
  head: () => toHead(metadata),
  component: Page,
});

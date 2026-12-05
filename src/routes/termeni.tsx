import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/termeni";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/termeni")({
  head: () => toHead(metadata),
  component: Page,
});

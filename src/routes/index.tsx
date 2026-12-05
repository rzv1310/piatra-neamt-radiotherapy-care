import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/home";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/")({
  head: () => toHead(metadata),
  component: Page,
});

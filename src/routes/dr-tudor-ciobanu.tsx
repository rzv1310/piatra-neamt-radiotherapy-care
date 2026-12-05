import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/site/pages/dr-tudor-ciobanu";
import { toHead } from "@/site/head";

export const Route = createFileRoute("/dr-tudor-ciobanu")({
  head: () => toHead(metadata),
  component: Page,
});

import { readFile, writeFile } from "node:fs/promises";
import { sitemapEntries } from "../src/site/_lib/site";

// Build-time maintenance only: preserve the original URLs, images and priorities.
const file = new URL("../public/sitemap.xml", import.meta.url);
const source = await readFile(file, "utf8");
const entries = new Map(sitemapEntries().map((entry) => [entry.path, entry]));
const updated = source.replace(/<url>.*?<\/url>/gs, (block) => {
  const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1];
  if (!loc) throw new Error("Sitemap entry has no loc");
  const entry = entries.get(new URL(loc).pathname);
  if (!entry) return block;
  const withoutDate = block.replace(/<lastmod>.*?<\/lastmod>\n?/g, "");
  return entry.lastModified
    ? withoutDate.replace("</loc>", `</loc>\n<lastmod>${entry.lastModified}</lastmod>`)
    : withoutDate;
});
await writeFile(file, updated);
console.log("Sitemap dates synchronized from page metadata.");
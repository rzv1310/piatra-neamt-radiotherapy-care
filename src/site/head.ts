import type { Metadata } from "./next";
import { site } from "./_lib/site";

const abs = (u: string) => (/^https?:/.test(u) ? u : new URL(u, site.url).toString());
type Img = string | { url: string; width?: number; height?: number; alt?: string };

/** Converts the Next.js-style metadata objects of the original site into TanStack head(). */
export const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export function toHead(m: Metadata) {
  const t = m["title"];
  const title: string =
    typeof t === "string" ? `${t} · Radioterapie Piatra Neamț` : (t?.absolute ?? t?.default ?? site.defaultTitle);
  const meta: Array<Record<string, string>> = [{ title }];
  const add = (k: "name" | "property", key: string, v: unknown) => {
    if (v !== undefined && v !== null && v !== "") meta.push({ [k]: key, content: String(v) });
  };
  add("name", "description", m["description"]);
  for (const author of (m["authors"] ?? []) as Array<{ name: string }>) {
    add("name", "author", author.name);
  }
  add("name", "reviewedBy", m["reviewedBy"]);
  add("name", "keywords", Array.isArray(m["keywords"]) ? m["keywords"].join(", ") : m["keywords"]);
  const r = m["robots"];
  if (r) add("name", "robots", r.index === false || r.follow === false ? `${r.index === false ? "noindex" : "index"}, ${r.follow === false ? "nofollow" : "follow"}` : ROBOTS);
  const og = m["openGraph"] ?? {};
  add("property", "og:title", og.title ?? title);
  add("property", "og:description", og.description ?? m["description"]);
  add("property", "og:type", og.type ?? "website");
  add("property", "og:url", og.url);
  add("property", "og:site_name", og.siteName);
  add("property", "og:locale", og.locale);
  add("property", "article:modified_time", og.modifiedTime);
  for (const img of (og.images ?? []) as Img[]) {
    const i = typeof img === "string" ? { url: img } : img;
    add("property", "og:image", abs(i.url));
    add("property", "og:image:width", i.width);
    add("property", "og:image:height", i.height);
    add("property", "og:image:alt", i.alt);
  }
  const tw = m["twitter"] ?? {};
  add("name", "twitter:card", tw.card ?? "summary_large_image");
  add("name", "twitter:title", tw.title ?? title);
  add("name", "twitter:description", tw.description ?? m["description"]);
  for (const u of (tw.images ?? []) as string[]) add("name", "twitter:image", abs(u));
  if (tw.images?.length) add("name", "twitter:image:alt", ((og.images ?? [])[0] as { alt?: string } | undefined)?.alt);
  const canonical = m["alternates"]?.canonical;
  return { meta, links: canonical ? [{ rel: "canonical", href: abs(canonical) }] : [] };
}

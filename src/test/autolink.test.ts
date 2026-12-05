import { describe, expect, it } from "vitest";
import { linkify, LINK_TERMS } from "../site/_lib/autolink";
import { sitemapEntries } from "../site/_lib/site";

const links = (t: string, path: string) =>
  linkify(t, path, new Set()).filter((p) => typeof p !== "string") as { text: string; href: string }[];

describe("contextual links", () => {
  it("every target is a page in the sitemap", () => {
    const paths = sitemapEntries().map((e) => e.path);
    for (const t of LINK_TERMS) expect(paths).toContain(t.href);
  });
  it("links the first mention only", () => {
    expect(links("DIBH ajută. Tot DIBH.", "/afectiuni/cancer-san")).toEqual([{ text: "DIBH", href: "/servicii/dibh" }]);
  });
  it("never links a page to itself", () => {
    expect(links("Despre DIBH.", "/servicii/dibh")).toEqual([]);
  });
});

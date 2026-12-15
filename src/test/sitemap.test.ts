import { describe, expect, it } from "vitest";
import { sitemapEntries } from "@/site/_lib/site";
import { services } from "@/site/_lib/services";
import { conditions } from "@/site/_lib/conditions";

describe("Sitemap content dates", () => {
  it("uses the owner's page-specific editorial policy update date", () => {
    expect(sitemapEntries().find((entry) => entry.path === "/politica-editoriala")?.lastModified).toBe("2026-12-15");
  });
  it("includes the CAS page with its own publication date", () => {
    expect(sitemapEntries().find((entry) => entry.path === "/radioterapie-decontata-cas")).toMatchObject({
      lastModified: "2026-12-15",
      priority: 0.8,
      changeFrequency: "monthly",
    });
  });
  it("omits fallback dates on pages without their own review date", () => {
    const entries = sitemapEntries();
    for (const path of ["/", "/servicii", "/afectiuni", "/contact", "/dr-tudor-ciobanu", "/termeni", "/confidentialitate", "/informare-pacient", "/drepturi-pacient"]) {
      const entry = entries.find((e) => e.path === path);
      expect(entry).toBeDefined();
      expect(entry?.lastModified).toBeUndefined();
    }
  });
  it("uses the recorded review date for every service and condition", () => {
    const entries = sitemapEntries();
    for (const [prefix, items] of [["servicii", services], ["afectiuni", conditions]] as const) {
      for (const item of items) {
        expect(entries.find((e) => e.path === `/${prefix}/${item.slug}`)?.lastModified).toBe(item.lastReviewed);
      }
    }
  });
});
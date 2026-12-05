import { describe, expect, it } from "vitest";
import { sitemapEntries, jsonLdSite } from "@/site/_lib/site";
import { services } from "@/site/_lib/services";
import { conditions } from "@/site/_lib/conditions";

describe("Sitemap content dates", () => {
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
  it("retains the verified physician profile in structured data", () => {
    expect(JSON.stringify(jsonLdSite())).toContain("https://amethyst-radiotherapy.ro/doctor/dr-tudor-ciobanu/");
  });
});
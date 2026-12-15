import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { createElement, type AnchorHTMLAttributes } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ReviewedBy } from "@/site/_components/ui/ReviewedBy";
import { services } from "@/site/_lib/services";
import { conditions } from "@/site/_lib/conditions";
import { buildMetadata, sitemapEntries } from "@/site/_lib/site";
import { toHead } from "@/site/head";
import { medicalPageSources } from "@/site/_lib/external-sources";
import { withMedicalPageCitations, withMedicalPageMetadata } from "@/site/_lib/schema-citations";
import curativeSchema from "@/site/_lib/radioterapie-curativa-schema.json";
import palliativeSchema from "@/site/_lib/radioterapie-paliativa-schema.json";
import imrtVmatSchema from "@/site/_lib/imrt-vmat-schema.json";
import srsSchema from "@/site/_lib/srs-schema.json";
import srtSbrtSchema from "@/site/_lib/srt-sbrt-schema.json";
import dibhSchema from "@/site/_lib/dibh-schema.json";
import igrtSchema from "@/site/_lib/igrt-schema.json";
import cancerSanSchema from "@/site/_lib/cancer-san-schema.json";
import cancerCapGatSchema from "@/site/_lib/cancer-cap-gat-schema.json";
import cancerProstataSchema from "@/site/_lib/cancer-prostata-schema.json";
import cancerPulmonarSchema from "@/site/_lib/cancer-pulmonar-schema.json";
import metastazeSchema from "@/site/_lib/metastaze-oligometastatice-osoase-schema.json";
import tumoriCerebraleSchema from "@/site/_lib/tumori-cerebrale-schema.json";

vi.mock("@/site/next/link", () => ({
  default: ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => createElement("a", props, children),
}));

const schemas = {
  "/servicii/radioterapie-curativa": curativeSchema,
  "/servicii/radioterapie-paliativa": palliativeSchema,
  "/servicii/imrt-vmat": imrtVmatSchema,
  "/servicii/srs": srsSchema,
  "/servicii/srt-sbrt": srtSbrtSchema,
  "/servicii/dibh": dibhSchema,
  "/servicii/igrt": igrtSchema,
  "/afectiuni/cancer-san": cancerSanSchema,
  "/afectiuni/cancer-cap-gat": cancerCapGatSchema,
  "/afectiuni/cancer-prostata": cancerProstataSchema,
  "/afectiuni/cancer-pulmonar": cancerPulmonarSchema,
  "/afectiuni/metastaze-oligometastatice-osoase": metastazeSchema,
  "/afectiuni/tumori-cerebrale": tumoriCerebraleSchema,
};

describe("MedicalWebPage citations", () => {
  it.each(Object.entries(schemas))("uses the visible sources only on the main entity for %s", (path, schema) => {
    const original = structuredClone(schema);
    const result = withMedicalPageCitations(schema, path);
    const webpageId = `https://radioterapiepiatraneamt.ro${path}#webpage`;
    const mainEntity = result["@graph"].find((entity) => entity["@id"] === webpageId);

    expect(mainEntity?.citation).toEqual(medicalPageSources[path]?.map((source) => source.href));
    expect(result["@graph"]).toHaveLength(schema["@graph"].length);
    for (const entity of result["@graph"].filter((item) => item["@id"] !== webpageId)) {
      expect(entity).not.toHaveProperty("citation");
    }
    expect(schema).toEqual(original);
  });

  it("uses the exact approved DIBH citations", () => {
    const result = withMedicalPageCitations(dibhSchema, "/servicii/dibh");
    const mainEntity = result["@graph"].find(
      (entity) => entity["@id"] === "https://radioterapiepiatraneamt.ro/servicii/dibh#webpage",
    );

    expect(mainEntity?.citation).toEqual([
      "https://pubmed.ncbi.nlm.nih.gov/37301263/",
      "https://pubmed.ncbi.nlm.nih.gov/26229669/",
      "https://pubmed.ncbi.nlm.nih.gov/35661677/",
    ]);
  });
});

describe("Medical page update dates", () => {
  it.each(Object.entries(schemas))("synchronizes all four dates without inventing publication history for %s", (path, schema) => {
    const item = [...services, ...conditions].find((entry) => path.endsWith(`/${entry.slug}`));
    if (!item) throw new Error(`Missing content for ${path}`);
    expect(item.updatedAt).toBe("2026-12-15");
    const original = structuredClone(schema);
    const result = withMedicalPageMetadata(schema, path, item.updatedAt);
    const id = `https://radioterapiepiatraneamt.ro${path}#webpage`;
    const page = result["@graph"].find((entity) => entity["@id"] === id);
    const originalPage = original["@graph"].find((entity) => entity["@id"] === id);
    expect(page?.dateModified).toBe("2026-12-15");
    expect(page).not.toHaveProperty("datePublished");
    expect(page?.datePublished).toBe(originalPage && "datePublished" in originalPage ? originalPage.datePublished : undefined);
    expect(result["@graph"].filter((entity) => entity["@id"] !== id)).toEqual(original["@graph"].filter((entity) => entity["@id"] !== id));
    expect(schema).toEqual(original);

    const visible = renderToStaticMarkup(createElement(ReviewedBy, { updatedAt: item.updatedAt })).replace(/<[^>]+>/g, "");
    expect(visible).toContain("Revizuit medical de Dr. Tudor Ciobanu, medic specialist în radioterapie · Actualizat la 15 decembrie 2026");
    const head = toHead(buildMetadata({ title: item.seo.title, description: item.seo.description, path, type: "article", modifiedTime: item.updatedAt }));
    expect(head.meta.find((tag) => tag.property === "article:modified_time")?.content).toBe("2026-12-15");
    expect(sitemapEntries().find((entry) => entry.path === path)?.lastModified).toBe("2026-12-15");
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const block = xml.match(/<url>.*?<\/url>/gs)?.find((entry) => entry.includes(`<loc>https://radioterapiepiatraneamt.ro${path}</loc>`));
    expect(block).toContain("<lastmod>2026-12-15</lastmod>");
  });

  it("keeps a known publication date unchanged while using a different update date", () => {
    const path = "/servicii/dibh";
    const schema = { "@graph": [{ "@id": `https://radioterapiepiatraneamt.ro${path}#webpage`, "@type": "MedicalWebPage", datePublished: "2024-03-07" }] };
    const page = withMedicalPageMetadata(schema, path, "2027-01-09")["@graph"][0];
    expect(page).toMatchObject({ datePublished: "2024-03-07", dateModified: "2027-01-09" });
    expect(renderToStaticMarkup(createElement(ReviewedBy, { updatedAt: "2027-01-09" }))).toContain("Actualizat la 9 ianuarie 2027");
  });
});

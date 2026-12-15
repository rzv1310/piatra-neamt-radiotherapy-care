import { describe, expect, it } from "vitest";
import { medicalPageSources } from "@/site/_lib/external-sources";
import { withMedicalPageCitations } from "@/site/_lib/schema-citations";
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

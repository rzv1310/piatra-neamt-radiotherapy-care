import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import homeSchema from "@/site/_lib/home-schema.json";
import doctorSchema from "@/site/_lib/doctor-schema.json";
import contactSchema from "@/site/_lib/contact-schema.json";
import servicesSchema from "@/site/_lib/services-schema.json";
import curativeSchema from "@/site/_lib/radioterapie-curativa-schema.json";
import palliativeSchema from "@/site/_lib/radioterapie-paliativa-schema.json";
import imrtVmatSchema from "@/site/_lib/imrt-vmat-schema.json";
import srsSchema from "@/site/_lib/srs-schema.json";
import srtSbrtSchema from "@/site/_lib/srt-sbrt-schema.json";
import dibhSchema from "@/site/_lib/dibh-schema.json";
import igrtSchema from "@/site/_lib/igrt-schema.json";
import conditionsSchema from "@/site/_lib/conditions-schema.json";
import cancerSanSchema from "@/site/_lib/cancer-san-schema.json";
import privacySchema from "@/site/_lib/confidentialitate-schema.json";
import rightsSchema from "@/site/_lib/drepturi-pacient-schema.json";
import informationSchema from "@/site/_lib/informare-pacient-schema.json";
import termsSchema from "@/site/_lib/termeni-schema.json";
import cancerCapGatSchema from "@/site/_lib/cancer-cap-gat-schema.json";
import cancerProstataSchema from "@/site/_lib/cancer-prostata-schema.json";
import cancerPulmonarSchema from "@/site/_lib/cancer-pulmonar-schema.json";
import metastazeSchema from "@/site/_lib/metastaze-oligometastatice-osoase-schema.json";
import tumoriCerebraleSchema from "@/site/_lib/tumori-cerebrale-schema.json";
import { getCondition } from "@/site/_lib/conditions";
import editorialSchema from "@/site/_lib/politica-editoriala-schema.json";
import casSchema from "@/site/_lib/radioterapie-decontata-cas-schema.json";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

describe("Structured data", () => {
  it("keeps the supplied editorial policy schema", () => {
    const graph = editorialSchema["@graph"];
    expect(graph).toHaveLength(5);
    expect(graph.find((entry) => entry["@type"] === "WebPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/politica-editoriala#webpage",
      url: "https://radioterapiepiatraneamt.ro/politica-editoriala",
      dateModified: "2026-12-15",
    });
    expect(graph.find((entry) => entry["@type"] === "MedicalClinic")).toMatchObject({
      publishingPrinciples: "https://radioterapiepiatraneamt.ro/politica-editoriala",
    });
    expect(graph.map((entry) => entry["@type"])).toEqual([
      "WebPage", "BreadcrumbList", "MedicalClinic", ["Person", "IndividualPhysician"], "WebSite",
    ]);
  });

  it.each([
    ["home", homeSchema], ["doctor", doctorSchema], ["contact", contactSchema],
    ["services", servicesSchema], ["conditions", conditionsSchema],
    ["curative", curativeSchema], ["palliative", palliativeSchema],
    ["imrt-vmat", imrtVmatSchema], ["srs", srsSchema], ["srt-sbrt", srtSbrtSchema],
    ["dibh", dibhSchema], ["igrt", igrtSchema], ["cancer-san", cancerSanSchema],
    ["cancer-cap-gat", cancerCapGatSchema], ["cancer-prostata", cancerProstataSchema],
    ["cancer-pulmonar", cancerPulmonarSchema], ["metastaze", metastazeSchema],
    ["tumori-cerebrale", tumoriCerebraleSchema], ["privacy", privacySchema],
    ["rights", rightsSchema], ["information", informationSchema], ["terms", termsSchema],
    ["radioterapie-decontata-cas", casSchema],
  ])("links the clinic publishing principles to the editorial policy on %s", (_page, schema) => {
    const clinics = schema["@graph"].filter((entry) => entry["@type"] === "MedicalClinic");
    expect(clinics).toHaveLength(1);
    expect(clinics[0]).toMatchObject({
      publishingPrinciples: "https://radioterapiepiatraneamt.ro/politica-editoriala",
    });
  });

  it.each([
    { path: "servicii/radioterapie-curativa", schema: curativeSchema },
    { path: "servicii/radioterapie-paliativa", schema: palliativeSchema },
    { path: "servicii/imrt-vmat", schema: imrtVmatSchema },
    { path: "servicii/srs", schema: srsSchema },
    { path: "servicii/srt-sbrt", schema: srtSbrtSchema },
    { path: "servicii/dibh", schema: dibhSchema },
    { path: "servicii/igrt", schema: igrtSchema },
    { path: "afectiuni/cancer-san", schema: cancerSanSchema },
    { path: "afectiuni/cancer-cap-gat", schema: cancerCapGatSchema },
    { path: "afectiuni/cancer-prostata", schema: cancerProstataSchema },
    { path: "afectiuni/cancer-pulmonar", schema: cancerPulmonarSchema },
    { path: "afectiuni/metastaze-oligometastatice-osoase", schema: metastazeSchema },
    { path: "afectiuni/tumori-cerebrale", schema: tumoriCerebraleSchema },
  ])("keeps the requested author, reviewer and publisher on $path", ({ path, schema }) => {
    const page = schema["@graph"].find(
      (entry) => entry["@id"] === `https://radioterapiepiatraneamt.ro/${path}#webpage`,
    );
    expect(page).toBeDefined();
    for (const [key, id] of [
      ["author", "https://radioterapiepiatraneamt.ro/#clinic"],
      ["reviewedBy", "https://radioterapiepiatraneamt.ro/#physician"],
      ["publisher", "https://radioterapiepiatraneamt.ro/#clinic"],
    ]) {
      expect(Reflect.get(page!, key)).toEqual({ "@id": id });
    }
  });

  it.each([
    ["homepage", homeSchema],
    ["doctor", doctorSchema],
  ])("keeps the requested clinic coordinates on %s", (_page, schema) => {
    expect(schema["@graph"].find((entry) => entry["@type"] === "MedicalClinic")).toMatchObject({
      geo: {
        "@type": "GeoCoordinates",
        latitude: 46.9328626,
        longitude: 26.4003319,
      },
    });
  });

  it("keeps the homepage schema the owner provided", () => {
    const graph = homeSchema["@graph"];
    expect(graph).toHaveLength(14);
    const clinic = graph.find((e) => e["@type"] === "MedicalClinic");
    expect(clinic).toMatchObject({
      name: "Radioterapie Piatra Neamt",
      url: "https://radioterapiepiatraneamt.ro/",
      telephone: "+40745987084",
      hasMap: "https://maps.app.goo.gl/AFpERQPdHds9yvhVA",
    });
    expect(graph.find((e) => e["@type"] === "FAQPage")?.mainEntity).toHaveLength(6);
  });

  it("keeps the doctor page schema the owner provided", () => {
    const graph = doctorSchema["@graph"];
    expect(graph).toHaveLength(13);
    expect(graph.find((e) => e["@type"] === "ProfilePage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/dr-tudor-ciobanu#webpage",
      url: "https://radioterapiepiatraneamt.ro/dr-tudor-ciobanu",
    });
    const physician = graph.find(
      (e) => Array.isArray(e["@type"]) && e["@type"].includes("IndividualPhysician"),
    );
    expect(physician).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/#physician",
      name: "Dr. Tudor Ciobanu",
      telephone: "+40745987084",
      medicalSpecialty: "https://schema.org/Oncologic",
    });
  });

  it.each([
    ["medicalSpecialty", 2],
    ["relevantSpecialty", 7],
  ] as const)("uses a URL string for every %s", (key, count) => {
    const entries = homeSchema["@graph"].filter((entry) => key in entry);
    expect(entries).toHaveLength(count);
    for (const entry of entries) {
      expect(Reflect.get(entry, key)).toBe("https://schema.org/Oncologic");
    }
  });

  it("keeps the contact page schema the owner provided", () => {
    const graph = contactSchema["@graph"];
    expect(graph).toHaveLength(5);
    expect(graph.find((entry) => entry["@type"] === "ContactPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/contact#webpage",
      url: "https://radioterapiepiatraneamt.ro/contact",
    });
    expect(graph.find((entry) => entry["@type"] === "MedicalClinic")).toMatchObject({
      telephone: "+40745987084",
      email: "contact@radioterapiepiatraneamt.ro",
      hasMap: "https://maps.app.goo.gl/AFpERQPdHds9yvhVA",
    });
  });

  it("keeps the services page schema the owner provided", () => {
    const graph = servicesSchema["@graph"];
    expect(graph).toHaveLength(12);
    expect(graph.find((entry) => entry["@type"] === "CollectionPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/servicii#webpage",
      url: "https://radioterapiepiatraneamt.ro/servicii",
    });
    expect(graph.find((entry) => entry["@type"] === "ItemList")).toMatchObject({
      numberOfItems: 7,
    });
    expect(graph.find((entry) => entry["@type"] === "ItemList")?.itemListElement).toHaveLength(7);
  });

  it("keeps the curative radiotherapy page schema the owner provided", () => {
    const graph = curativeSchema["@graph"];
    expect(graph).toHaveLength(12);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/servicii/radioterapie-curativa#webpage",
      url: "https://radioterapiepiatraneamt.ro/servicii/radioterapie-curativa",
    });
    expect(graph.find((entry) => entry["@type"] === "RadiationTherapy")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/servicii/radioterapie-curativa#procedure",
      name: "Radioterapie curativă",
    });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(4);
  });

  it("keeps the palliative radiotherapy page schema the owner provided", () => {
    const graph = palliativeSchema["@graph"];
    expect(graph).toHaveLength(11);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/servicii/radioterapie-paliativa#webpage",
      url: "https://radioterapiepiatraneamt.ro/servicii/radioterapie-paliativa",
    });
    expect(graph.find((entry) => entry["@type"] === "RadiationTherapy")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/servicii/radioterapie-paliativa#procedure",
      name: "Radioterapie paliativă",
    });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(4);
  });

  it.each([
    { slug: "imrt-vmat", schema: imrtVmatSchema, entities: 12, faqs: 4, conditions: 4 },
    { slug: "srs", schema: srsSchema, entities: 10, faqs: 4, conditions: 0 },
    { slug: "srt-sbrt", schema: srtSbrtSchema, entities: 11, faqs: 4, conditions: 2 },
  ])("keeps the fixed $slug treatment schema", ({ slug, schema, entities, faqs, conditions }) => {
    const graph = schema["@graph"];
    const url = `https://radioterapiepiatraneamt.ro/servicii/${slug}`;
    expect(graph).toHaveLength(entities);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      "@id": `${url}#webpage`,
      url,
    });
    expect(graph.find((entry) => entry["@type"] === "RadiationTherapy")).toMatchObject({
      "@id": `${url}#procedure`,
      url,
    });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(faqs);
    expect(graph.filter((entry) => entry["@type"] === "MedicalCondition")).toHaveLength(conditions);
  });

  it.each([
    { slug: "radioterapie-paliativa", schema: palliativeSchema },
    { slug: "srs", schema: srsSchema },
    { slug: "srt-sbrt", schema: srtSbrtSchema },
  ])("keeps the audited page references in $slug", ({ schema }) => {
    const graph = schema["@graph"];
    for (const slug of ["tumori-cerebrale", "metastaze-oligometastatice-osoase"]) {
      const url = `https://radioterapiepiatraneamt.ro/afectiuni/${slug}`;
      const references = graph.filter((entry) => entry["@id"].startsWith(url));
      if (slug === "tumori-cerebrale" && schema === srtSbrtSchema) continue;
      expect(references).toHaveLength(1);
      expect(references[0]).toMatchObject({ "@type": "MedicalWebPage", "@id": `${url}#webpage`, url });
      expect(graph[0].mentions).toContainEqual({ "@id": `${url}#webpage` });
    }
  });

  it("keeps the owner-provided IGRT schema", () => {
    const graph = igrtSchema["@graph"];
    const url = "https://radioterapiepiatraneamt.ro/servicii/igrt";
    expect(graph).toHaveLength(11);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({ "@id": `${url}#webpage` });
    expect(graph.find((entry) => entry["@type"] === "RadiationTherapy")).toMatchObject({ "@id": `${url}#procedure` });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(5);
    expect(graph.filter((entry) => entry["@type"] === "MedicalCondition")).toHaveLength(3);
  });

  it("keeps the owner-provided DIBH schema", () => {
    const graph = dibhSchema["@graph"];
    const url = "https://radioterapiepiatraneamt.ro/servicii/dibh";
    expect(graph).toHaveLength(9);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({ "@id": `${url}#webpage` });
    expect(graph.find((entry) => entry["@type"] === "MedicalProcedure")).toMatchObject({ "@id": `${url}#procedure` });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(4);
    expect(graph.filter((entry) => entry["@type"] === "MedicalCondition")).toHaveLength(1);
  });

  it("keeps the conditions page schema the owner provided", () => {
    const graph = conditionsSchema["@graph"];
    expect(graph).toHaveLength(5);
    const page = graph.find(
      (entry) => Array.isArray(entry["@type"]) && entry["@type"].includes("CollectionPage"),
    );
    expect(page).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/afectiuni#webpage",
      url: "https://radioterapiepiatraneamt.ro/afectiuni",
    });
    expect(graph.find((entry) => entry["@type"] === "ItemList")).toMatchObject({
      numberOfItems: 6,
    });
    expect(graph.find((entry) => entry["@type"] === "ItemList")?.itemListElement).toHaveLength(6);
  });

  it("keeps the breast cancer page schema the owner provided", () => {
    const graph = cancerSanSchema["@graph"];
    expect(graph).toHaveLength(11);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      "@id": "https://radioterapiepiatraneamt.ro/afectiuni/cancer-san#webpage",
      url: "https://radioterapiepiatraneamt.ro/afectiuni/cancer-san",
      dateModified: "2026-08-15",
    });
    expect(graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity).toHaveLength(4);
  });

  it.each([
    { slug: "cancer-cap-gat", schema: cancerCapGatSchema, entities: 10 },
    { slug: "cancer-prostata", schema: cancerProstataSchema, entities: 11 },
    { slug: "cancer-pulmonar", schema: cancerPulmonarSchema, entities: 11 },
    { slug: "metastaze-oligometastatice-osoase", schema: metastazeSchema, entities: 12 },
    { slug: "tumori-cerebrale", schema: tumoriCerebraleSchema, entities: 12 },
  ])("keeps the supplied $slug schema aligned with its page", ({ slug, schema, entities }) => {
    const graph = schema["@graph"];
    const item = getCondition(slug);
    expect(item).toBeDefined();
    expect(graph).toHaveLength(entities);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      url: `https://radioterapiepiatraneamt.ro/afectiuni/${slug}`,
      dateModified: item?.lastReviewed,
    });
    const faq = graph.find((entry) => entry["@type"] === "FAQPage")?.mainEntity;
    expect(faq).toHaveLength(4);
    if (!Array.isArray(faq)) throw new Error(`Missing FAQ for ${slug}`);
    expect(faq.map((question) => {
      if (!("acceptedAnswer" in question)) throw new Error(`Invalid FAQ for ${slug}`);
      return { q: question.name, a: question.acceptedAnswer.text };
    })).toEqual(item?.faq);
  });

  it.each([
    { slug: "confidentialitate", schema: privacySchema },
    { slug: "drepturi-pacient", schema: rightsSchema },
    { slug: "informare-pacient", schema: informationSchema },
    { slug: "termeni", schema: termsSchema },
  ])("keeps the supplied $slug schema", ({ slug, schema }) => {
    const graph = schema["@graph"];
    expect(graph).toHaveLength(4);
    expect(graph.find((entry) => entry["@type"] === "WebPage")).toMatchObject({
      url: `https://radioterapiepiatraneamt.ro/${slug}`,
    });
    expect(graph.map((entry) => entry["@type"]).sort()).toEqual([
      "BreadcrumbList", "MedicalClinic", "WebPage", "WebSite",
    ]);
  });

  it("is limited to routes with supplied schemas", () => {
    const withSchema = walk("src")
      .filter((f) => /\.tsx?$/.test(f) && !f.includes("src/test/"))
      .filter((f) => readFileSync(f, "utf8").includes("ld+json"))
      .sort();
    expect(withSchema).toEqual([
      "src/routes/afectiuni.$slug.tsx",
      "src/routes/afectiuni.index.tsx",
      "src/routes/confidentialitate.tsx",
      "src/routes/contact.tsx",
      "src/routes/dr-tudor-ciobanu.tsx",
      "src/routes/drepturi-pacient.tsx",
      "src/routes/index.tsx",
      "src/routes/informare-pacient.tsx",
      "src/routes/politica-editoriala.tsx",
      "src/routes/radioterapie-decontata-cas.tsx",
      "src/routes/servicii.$slug.tsx",
      "src/routes/servicii.index.tsx",
      "src/routes/termeni.tsx",
    ]);
  });
});

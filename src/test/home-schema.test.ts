import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import homeSchema from "@/site/_lib/home-schema.json";
import doctorSchema from "@/site/_lib/doctor-schema.json";
import contactSchema from "@/site/_lib/contact-schema.json";
import servicesSchema from "@/site/_lib/services-schema.json";
import curativeSchema from "@/site/_lib/radioterapie-curativa-schema.json";
import palliativeSchema from "@/site/_lib/radioterapie-paliativa-schema.json";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

describe("Structured data", () => {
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

  it("is limited to the homepage, doctor, contact and treatment routes with supplied schemas", () => {
    const withSchema = walk("src")
      .filter((f) => /\.tsx?$/.test(f) && !f.includes("src/test/"))
      .filter((f) => readFileSync(f, "utf8").includes("ld+json"))
      .sort();
    expect(withSchema).toEqual([
      "src/routes/contact.tsx",
      "src/routes/dr-tudor-ciobanu.tsx",
      "src/routes/index.tsx",
      "src/routes/servicii.$slug.tsx",
      "src/routes/servicii.index.tsx",
    ]);
  });
});

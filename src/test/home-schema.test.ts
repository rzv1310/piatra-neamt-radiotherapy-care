import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import homeSchema from "@/site/_lib/home-schema.json";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

describe("Structured data", () => {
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

  it("is the only schema in the site, added on the homepage route", () => {
    const withSchema = walk("src")
      .filter((f) => /\.tsx?$/.test(f) && !f.includes("src/test/"))
      .filter((f) => readFileSync(f, "utf8").includes("ld+json"));
    expect(withSchema).toEqual(["src/routes/index.tsx"]);
  });
});

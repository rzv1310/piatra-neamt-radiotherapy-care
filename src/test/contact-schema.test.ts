import { describe, expect, it } from "vitest";
import { jsonLdSite } from "@/site/_lib/site";

describe("Practice contact structured data", () => {
  const graph = jsonLdSite()["@graph"];

  it.each(["MedicalClinic", "Physician"])("includes the practice telephone for %s", (type) => {
    expect(graph.find((entity) => entity["@type"] === type)).toMatchObject({
      telephone: "+40 745 987 084",
    });
  });

  it("uses the requested practice name and URL for the clinic", () => {
    const entity = graph.find((entry) => entry["@type"] === "MedicalClinic");
    expect(entity).toMatchObject({
      name: "Radioterapie Piatra Neamt",
      url: "https://radioterapiepiatraneamt.ro/",
    });
    expect(JSON.stringify(entity).toLowerCase()).not.toContain("amethyst");
  });

  it.each(["MedicalClinic", "Physician"])("uses the requested address map for %s", (type) => {
    expect(graph.find((entity) => entity["@type"] === type)).toMatchObject({
      hasMap: "https://maps.app.goo.gl/AFpERQPdHds9yvhVA",
      address: {
        "@type": "PostalAddress",
        streetAddress: "cabinet nr. 1, Strada Ion Ionescu de la Brad 31H",
        postalCode: "610209",
        addressLocality: "Piatra Neamț",
      },
    });
  });

  it("keeps the physician phone and email as plain contact values", () => {
    expect(graph.find((entity) => entity["@type"] === "Physician")).toMatchObject({
      telephone: "+40 745 987 084",
      email: "contact@radioterapiepiatraneamt.ro",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+40 745 987 084",
        email: "contact@radioterapiepiatraneamt.ro",
      },
    });
  });
});
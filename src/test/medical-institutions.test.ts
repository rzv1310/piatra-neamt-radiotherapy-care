import { describe, expect, it } from "vitest";
import { jsonLdSite } from "@/site/_lib/site";

describe("Physician medical institutions", () => {
  const physician = jsonLdSite()["@graph"].find((entity) => entity["@type"] === "Physician");

  it("includes the training institution's supplied URL", () => {
    expect(physician).toMatchObject({
      alumniOf: {
        "@type": "Organization",
        name: "Institutul Regional de Oncologie Iași",
        url: "https://www.iroiasi.ro/",
      },
    });
  });

  it("adds Bacău hospital without removing the existing clinic affiliation", () => {
    expect(physician).toMatchObject({
      hospitalAffiliation: [
        { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
        {
          "@type": "Hospital",
          name: "Spitalul Județean de Urgență Bacău",
          url: "https://www.spitaluljudeteanbacau.ro/compartiment-radioterapie/",
        },
      ],
      worksFor: { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
    });
  });
});
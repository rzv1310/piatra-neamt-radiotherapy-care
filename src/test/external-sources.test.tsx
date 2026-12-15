import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SourcesSection } from "../site/_components/sections/SourcesSection";
import { editorialSources, medicalPageSources, SOURCES_DISCLAIMER } from "../site/_lib/external-sources";

const expectedMedicalUrls: Record<string, string[]> = {
  "/servicii/radioterapie-curativa": [
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy",
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
    "https://pubmed.ncbi.nlm.nih.gov/22019144/",
  ],
  "/servicii/radioterapie-paliativa": [
    "https://pubmed.ncbi.nlm.nih.gov/38788923/",
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy",
    "https://pubmed.ncbi.nlm.nih.gov/35534352/",
  ],
  "/servicii/imrt-vmat": [
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
    "https://pubmed.ncbi.nlm.nih.gov/21236730/",
    "https://pubmed.ncbi.nlm.nih.gov/39078350/",
  ],
  "/servicii/srs": [
    "https://pubmed.ncbi.nlm.nih.gov/35534352/",
    "https://pubmed.ncbi.nlm.nih.gov/34932393/",
    "https://pubmed.ncbi.nlm.nih.gov/38292892/",
  ],
  "/servicii/srt-sbrt": [
    "https://pubmed.ncbi.nlm.nih.gov/28596092/",
    "https://pubmed.ncbi.nlm.nih.gov/37294262/",
    "https://pubmed.ncbi.nlm.nih.gov/32484754/",
  ],
  "/servicii/dibh": [
    "https://pubmed.ncbi.nlm.nih.gov/37301263/",
    "https://pubmed.ncbi.nlm.nih.gov/26229669/",
    "https://pubmed.ncbi.nlm.nih.gov/35661677/",
  ],
  "/servicii/igrt": [
    "https://pubmed.ncbi.nlm.nih.gov/36585312/",
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
    "https://pubmed.ncbi.nlm.nih.gov/35661677/",
  ],
  "/afectiuni/cancer-san": [
    "https://pubmed.ncbi.nlm.nih.gov/29545124/",
    "https://pubmed.ncbi.nlm.nih.gov/32580883/",
    "https://pubmed.ncbi.nlm.nih.gov/22019144/",
  ],
  "/afectiuni/cancer-prostata": [
    "https://pubmed.ncbi.nlm.nih.gov/36912538/",
    "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq",
    "https://pubmed.ncbi.nlm.nih.gov/42946126/",
  ],
  "/afectiuni/cancer-pulmonar": [
    "https://pubmed.ncbi.nlm.nih.gov/28596092/",
    "https://pubmed.ncbi.nlm.nih.gov/37080641/",
    "https://pubmed.ncbi.nlm.nih.gov/37294262/",
  ],
  "/afectiuni/cancer-cap-gat": [
    "https://pubmed.ncbi.nlm.nih.gov/39078350/",
    "https://pubmed.ncbi.nlm.nih.gov/21236730/",
    "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam",
  ],
  "/afectiuni/tumori-cerebrale": [
    "https://pubmed.ncbi.nlm.nih.gov/33293629/",
    "https://pubmed.ncbi.nlm.nih.gov/35534352/",
    "https://pubmed.ncbi.nlm.nih.gov/34932393/",
  ],
  "/afectiuni/metastaze-oligometastatice-osoase": [
    "https://pubmed.ncbi.nlm.nih.gov/38788923/",
    "https://pubmed.ncbi.nlm.nih.gov/32484754/",
    "https://pubmed.ncbi.nlm.nih.gov/37294262/",
  ],
};

const expectedEditorialUrls = [
  "https://www.estro.org/",
  "https://www.astro.org/",
  "https://www.esmo.org/",
  "https://www.nccn.org/",
  "https://www.cancer.gov/",
  "https://www.iaea.org/",
  "https://pubmed.ncbi.nlm.nih.gov/",
  "https://www.who.int/",
];

afterEach(cleanup);

describe("external medical sources", () => {
  it("keeps the three supplied URLs in order on each of the 13 medical pages", () => {
    expect(Object.keys(medicalPageSources).sort()).toEqual(Object.keys(expectedMedicalUrls).sort());
    expect(Object.values(medicalPageSources).flat()).toHaveLength(39);

    for (const [path, expectedUrls] of Object.entries(expectedMedicalUrls)) {
      const sources = medicalPageSources[path];
      expect(sources?.map((source) => source.href)).toEqual(expectedUrls);
      for (const source of sources ?? []) {
        expect(source.href).not.toMatch(/[?&]utm_/i);
        expect(new URL(source.href).search).toBe("");
      }
    }
  });

  it("opens every medical source in a new tab without sponsored or ugc", () => {
    for (const sources of Object.values(medicalPageSources)) {
      const { unmount } = render(<SourcesSection sources={sources} />);
      const links = screen.getAllByRole("link");
      expect(links).toHaveLength(3);

      for (const link of links) {
        expect(link).toHaveAttribute("target", "_blank");
        const rel = link.getAttribute("rel")?.split(/\s+/) ?? [];
        expect(rel).toEqual(expect.arrayContaining(["nofollow", "noopener", "noreferrer"]));
        expect(rel).not.toContain("sponsored");
        expect(rel).not.toContain("ugc");
      }
      unmount();
    }
  });

  it("shows the exact shared medical disclaimer after the sources", () => {
    const sources = Object.values(medicalPageSources)[0] ?? [];
    const { container } = render(<SourcesSection sources={sources} />);
    const list = screen.getByRole("list");
    const disclaimer = screen.getByText(SOURCES_DISCLAIMER);
    expect(list.nextElementSibling).toBe(disclaimer);
    expect(container.querySelectorAll("p")).toHaveLength(1);
  });

  it("keeps the eight supplied editorial-policy URLs without added parameters", () => {
    const sources = Object.values(editorialSources);
    expect(sources.map((source) => source.href)).toEqual(expectedEditorialUrls);
    for (const source of sources) {
      expect(new URL(source.href).search).toBe("");
    }
  });
});

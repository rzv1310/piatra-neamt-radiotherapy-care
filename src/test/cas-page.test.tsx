import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CasPage, { CAS_LAST_REVIEWED, CAS_PATH, casFaqs, metadata } from "../site/pages/radioterapie-decontata-cas";
import { DecontareCas } from "../site/_components/sections/DecontareCas";
import { primaryNav } from "../site/_lib/nav";
import casSchema from "../site/_lib/radioterapie-decontata-cas-schema.json";

vi.mock("../site/next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a>,
}));
vi.mock("../site/next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));
vi.mock("../site/_components/layout/Plate", () => ({
  Plate: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("../site/_components/sections/MapEmbed", () => ({ MapEmbed: () => <div>Hartă</div> }));

afterEach(cleanup);

describe("Radioterapie decontată prin CAS", () => {
  it("uses the supplied metadata and medical attribution without keywords", () => {
    expect(CAS_PATH).toBe("/radioterapie-decontata-cas");
    expect(CAS_LAST_REVIEWED).toBe("2026-12-15");
    expect(metadata).toMatchObject({
      title: { absolute: "Radioterapie prin CAS în Piatra Neamț | Dr. Tudor Ciobanu" },
      description: "Află cum poți beneficia de radioterapie decontată prin CAS în Piatra Neamț, ce documente sunt necesare și cum te programezi la Dr. Tudor Ciobanu.",
      authors: [{ name: "Radioterapie Piatra Neamt" }],
      reviewedBy: "Dr. Tudor Ciobanu",
      alternates: { canonical: "https://radioterapiepiatraneamt.ro/radioterapie-decontata-cas" },
    });
    expect(metadata).not.toHaveProperty("keywords");
  });

  it("renders the supplied sections, FAQs and treatment and condition links", () => {
    const { container } = render(<CasPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Radioterapie decontată prin CAS în Piatra Neamț" })).toBeInTheDocument();
    expect(screen.getAllByText("centrul Amethyst precizează că nu solicită bilet de internare.", { exact: false })).toHaveLength(1);
    expect(container.querySelectorAll("details")).toHaveLength(10);
    for (const href of [
      "/servicii/radioterapie-curativa",
      "/servicii/radioterapie-paliativa",
      "/servicii/imrt-vmat",
      "/servicii/srs",
      "/servicii/srt-sbrt",
      "/servicii/igrt",
      "/servicii/dibh",
      "/afectiuni/cancer-san",
      "/afectiuni/cancer-prostata",
      "/afectiuni/cancer-pulmonar",
      "/afectiuni/cancer-cap-gat",
      "/afectiuni/tumori-cerebrale",
      "/afectiuni/metastaze-oligometastatice-osoase",
    ]) {
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
    expect(container.querySelector('a[href="https://amethyst-radiotherapy.ro/pacienti/decontare-cnas/"]')).toHaveAttribute("rel", expect.stringContaining("nofollow"));
  });

  it("adds the requested navigation item and homepage call to action", () => {
    expect(primaryNav).toContainEqual({ href: CAS_PATH, label: "Decontare CAS" });
    const { container } = render(<DecontareCas />);
    const link = container.querySelector(`a[href="${CAS_PATH}"]`);
    expect(link).toHaveTextContent("Află cum poți beneficia de radioterapie prin CAS");
  });

  it("keeps the schema aligned with the ten visible answers and adds no price or free-access flags", () => {
    const graph = casSchema["@graph"];
    const faq = graph.find((entry) => entry["@type"] === "FAQPage");
    expect(graph).toHaveLength(7);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      url: "https://radioterapiepiatraneamt.ro/radioterapie-decontata-cas",
      dateModified: CAS_LAST_REVIEWED,
      author: { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
      reviewedBy: { "@id": "https://radioterapiepiatraneamt.ro/#physician" },
      publisher: { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
    });
    expect(faq?.mainEntity).toHaveLength(casFaqs.length);
    if (!faq || !Array.isArray(faq.mainEntity)) throw new Error("Missing CAS FAQ schema");
    expect(faq.mainEntity.map((question) => ({ q: question.name, a: question.acceptedAnswer.text }))).toEqual(casFaqs);
    expect(JSON.stringify(casSchema)).not.toMatch(/"price"|"isAccessibleForFree"/);
    expect(graph.find((entry) => entry["@type"] === "MedicalClinic")).toMatchObject({
      publishingPrinciples: "https://radioterapiepiatraneamt.ro/politica-editoriala",
    });
  });
});

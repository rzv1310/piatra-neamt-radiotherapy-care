import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CasPage, { CAS_LAST_REVIEWED, CAS_PATH, casFaqs, metadata } from "../site/pages/radioterapie-decontata-cas";
import { DecontareCas } from "../site/_components/sections/DecontareCas";
import { primaryNav } from "../site/_lib/nav";
import casSchema from "../site/_lib/radioterapie-decontata-cas-schema.json";
import { SOURCES_DISCLAIMER } from "../site/_lib/external-sources";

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

  it("places the requested table of contents immediately after the introduction", () => {
    const { container } = render(<CasPage />);
    const header = screen.getByRole("heading", { level: 1 }).closest("header");
    const toc = screen.getByRole("navigation", { name: "Cuprins" });
    const items = [
      ["Cât costă radioterapia?", "costuri"],
      ["Cine poate beneficia?", "eligibilitate"],
      ["Documente necesare", "documente"],
      ["Bilet de trimitere", "bilet-trimitere"],
      ["Etapele tratamentului", "etape"],
      ["Întrebări frecvente", "intrebari"],
      ["Adresă și program", "locatie"],
      ["Programare", "programare"],
    ] as const;

    expect(header?.nextElementSibling).toBe(toc);
    expect(within(toc).getByRole("heading", { level: 2, name: "Cuprins" })).toBeInTheDocument();
    expect(within(toc).getAllByRole("link")).toHaveLength(8);
    for (const [label, id] of items) {
      expect(within(toc).getByRole("link", { name: label })).toHaveAttribute("href", `#${id}`);
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    const ids = Array.from(container.querySelectorAll("[id]")).map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("places breadcrumbs and medical review between the header and treatment costs", () => {
    render(<CasPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    const breadcrumbs = screen.getByRole("navigation", { name: "Breadcrumb" });
    const reviewed = screen.getByText(/^Revizuit medical de/);
    const costs = screen.getByRole("heading", { level: 2, name: "Cât costă radioterapia în Piatra Neamț?" });
    expect(heading.compareDocumentPosition(breadcrumbs) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(breadcrumbs.nextElementSibling).toBe(reviewed);
    expect(reviewed.compareDocumentPosition(costs) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("renders the supplied sections, FAQs and treatment and condition links", () => {
    const { container } = render(<CasPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Radioterapie decontată prin CAS în Piatra Neamț" })).toBeInTheDocument();
    expect(screen.getAllByText("clinica nu solicită bilet de internare.", { exact: false })).toHaveLength(1);
    expect(screen.queryByText(/Centrul Amethyst precizează/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Vreau să fiu sunat" })).toHaveAttribute("href", "/contact#programare");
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
  });

  it("uses the WhatsApp button and removes the phone number from the schedule line", () => {
    render(<CasPage />);
    const whatsapp = screen.getByRole("link", { name: "Scrie-mi pe WhatsApp" });
    expect(whatsapp).toHaveAttribute("href", "https://wa.me/40745987084");
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(screen.queryByRole("link", { name: "Trimite o solicitare de programare" })).not.toBeInTheDocument();
    expect(screen.queryByText(/0745 987 084 · Luni-vineri, 08:00-18:00/)).not.toBeInTheDocument();
    expect(screen.getAllByText("Luni-vineri, 08:00-18:00")).not.toHaveLength(0);
  });

  it("shows only linked treatment titles as bullets and removes the treatment location summary", () => {
    render(<CasPage />);
    const treatmentList = screen.getByRole("group", { name: "Tipuri de radioterapie" });
    const groups = {
      "În funcție de scopul tratamentului": ["Radioterapie curativă", "Radioterapie paliativă"],
      "Tehnici de radioterapie": ["Radioterapie cu intensitate modulată (IMRT/VMAT)", "Radiochirurgie stereotaxică (SRS)", "Radioterapie stereotaxică (SRT/SBRT)"],
      "Metode de ghidare și control al respirației": ["Radioterapie ghidată imagistic (IGRT)", "Tehnica retenției inspiratorii profunde (DIBH)"],
    };
    for (const [title, names] of Object.entries(groups)) {
      expect(within(treatmentList).getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
      const list = within(treatmentList).getByRole("list", { name: title });
      expect(within(list).getAllByRole("link").map((link) => link.textContent)).toEqual(names);
    }
    expect(treatmentList.querySelectorAll("li")).toHaveLength(7);
    expect(treatmentList.querySelectorAll("a")).toHaveLength(7);
    expect(treatmentList).not.toHaveTextContent("Tratament cu intenție de vindecare");
    expect(treatmentList).not.toHaveTextContent("Tehnici care permit adaptarea");
    expect(screen.queryByText(/Locul tratamentului/)).not.toBeInTheDocument();
  });

  it("uses the revised scheduling step and initial-consultation answer", () => {
    render(<CasPage />);
    const step = screen.getByText(/Mă poți suna la/);
    expect(step).toHaveTextContent("Mă poți suna la 0745 987 084 sau poți completa formularul pentru a fi contactat în vederea programării.");
    expect(within(step).getByRole("link", { name: "formularul" })).toHaveAttribute("href", "/contact#programare");
    expect(casFaqs).toContainEqual({
      q: "Consultația inițială de radioterapie este decontată?",
      a: "Consultația în ambulatoriu este decontată prin CAS în condițiile aplicabile furnizorului și în baza documentelor necesare.",
    });
  });

  it("keeps all three external sources nofollow and replaces the old note with the shared disclaimer", () => {
    const { container } = render(<CasPage />);
    expect(screen.getByText(SOURCES_DISCLAIMER)).toBeInTheDocument();
    expect(screen.queryByText(/Informațiile privind decontarea serviciilor medicale se pot modifica/)).not.toBeInTheDocument();
    for (const href of [
      "https://cnas.ro/wp-content/uploads/2024/06/PROGRAMUL-NATIONAL-DE-ONCOLOGIE.pdf",
      "https://amethyst-radiotherapy.ro/pacienti/decontare-cnas/",
      "https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/radioterapie/",
    ]) {
      expect(container.querySelector(`a[href="${href}"]`)).toHaveAttribute("rel", expect.stringContaining("nofollow"));
    }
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
    expect(graph.map((entry) => entry["@type"])).toEqual([
      "MedicalWebPage", "MedicalClinic", ["Person", "IndividualPhysician"],
      "WebSite", "BreadcrumbList", "FAQPage",
    ]);
    expect(graph.find((entry) => entry["@type"] === "MedicalWebPage")).toMatchObject({
      url: "https://radioterapiepiatraneamt.ro/radioterapie-decontata-cas",
      dateModified: CAS_LAST_REVIEWED,
      author: { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
      reviewedBy: { "@id": "https://radioterapiepiatraneamt.ro/#physician" },
      publisher: { "@id": "https://radioterapiepiatraneamt.ro/#clinic" },
      about: [
        { "@type": "Thing", name: "Decontarea radioterapiei prin CAS în Piatra Neamț" },
        { "@type": "RadiationTherapy", name: "Radioterapie externă" },
      ],
      citation: [
        "https://cnas.ro/wp-content/uploads/2024/06/PROGRAMUL-NATIONAL-DE-ONCOLOGIE.pdf",
        "https://amethyst-radiotherapy.ro/pacienti/decontare-cnas/",
        "https://amethyst-radiotherapy.ro/centre-amethyst/piatra-neamt/radioterapie/",
      ],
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

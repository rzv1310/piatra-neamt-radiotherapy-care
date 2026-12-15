import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ArticleBody } from "../site/_components/sections/ArticleBody";
import AfectiuniHub from "../site/pages/afectiuni";
import type { ContentSection } from "../site/_lib/content/types";
import { dibh } from "../site/_lib/content/services/dibh";
import { igrt } from "../site/_lib/content/services/igrt";
import { imrtVmat } from "../site/_lib/content/services/imrt-vmat";
import { cancerSan } from "../site/_lib/content/conditions/cancer-san";
import { cancerProstata } from "../site/_lib/content/conditions/cancer-prostata";
import { cancerPulmonar } from "../site/_lib/content/conditions/cancer-pulmonar";
import { cancerCapGat } from "../site/_lib/content/conditions/cancer-cap-gat";
import { tumoriCerebrale } from "../site/_lib/content/conditions/tumori-cerebrale";
import { metastazeOligometastaticeOsoase } from "../site/_lib/content/conditions/metastaze-oligometastatice-osoase";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("../site/next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a>,
}));

vi.mock("../site/next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

vi.mock("../site/_components/templates/HubPage", () => ({
  HubPage: ({ intro, footnote }: { intro?: ReactNode; footnote?: ReactNode }) => <div>{intro}{footnote}</div>,
}));

afterEach(cleanup);

const articleCases: Array<{ path: string; anchor: string; sections: ContentSection[] }> = [
  {
    path: "/servicii/imrt-vmat",
    anchor: "Cum verifici dacă tratamentul poate fi decontat prin CAS",
    sections: imrtVmat.sections,
  },
  {
    path: "/servicii/igrt",
    anchor: "Condiții de decontare a radioterapiei",
    sections: igrt.sections,
  },
  {
    path: "/servicii/dibh",
    anchor: "Ce acte îți trebuie pentru radioterapia prin CAS",
    sections: dibh.sections,
  },
  {
    path: "/afectiuni/cancer-san",
    anchor: "Decontarea radioterapiei pentru cancerul de sân",
    sections: cancerSan.sections,
  },
  {
    path: "/afectiuni/cancer-prostata",
    anchor: "Radioterapie pentru cancerul de prostată prin CAS",
    sections: cancerProstata.sections,
  },
  {
    path: "/afectiuni/cancer-pulmonar",
    anchor: "Cum poți beneficia de radioterapie prin CAS",
    sections: cancerPulmonar.sections,
  },
  {
    path: "/afectiuni/cancer-cap-gat",
    anchor: "Condiții de decontare prin CAS",
    sections: cancerCapGat.sections,
  },
  {
    path: "/afectiuni/tumori-cerebrale",
    anchor: "Decontarea tratamentului de radioterapie",
    sections: tumoriCerebrale.sections,
  },
  {
    path: "/afectiuni/metastaze-oligometastatice-osoase",
    anchor: "Radioterapie decontată prin CAS",
    sections: metastazeOligometastaticeOsoase.sections,
  },
];

describe("contextual CAS links", () => {
  for (const testCase of articleCases) {
    it(`renders the requested link inside a paragraph on ${testCase.path}`, () => {
      navigation.pathname = testCase.path;
      render(<ArticleBody sections={testCase.sections} />);

      const links = screen.getAllByRole("link", { name: testCase.anchor });
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAttribute("href", "/radioterapie-decontata-cas");
      expect(links[0]?.closest("p")).not.toBeNull();
    });
  }

  it("renders the requested link in a conditions hub introduction paragraph", () => {
    render(<AfectiuniHub />);

    const links = screen.getAllByRole("link", { name: "Când poate fi decontată radioterapia prin CAS" });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/radioterapie-decontata-cas");
    expect(links[0]?.closest("p")).not.toBeNull();
  });
});

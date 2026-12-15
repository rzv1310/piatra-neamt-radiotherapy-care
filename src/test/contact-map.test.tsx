import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import ContactPage from "../site/pages/contact";

vi.mock("../site/next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a>,
}));
vi.mock("../site/_components/layout/Plate", () => ({ Plate: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("../site/_components/ui/motion/FadeIn", () => ({ FadeIn: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("../site/_components/ui/motion/Stagger", () => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;
  return { Stagger: Wrapper, StaggerItem: Wrapper };
});
vi.mock("../site/_components/ui/Breadcrumbs", () => ({ Breadcrumbs: () => <nav data-testid="contact-breadcrumbs" /> }));
vi.mock("../site/_components/sections/ContactForm", () => ({ ContactForm: () => <form /> }));
vi.mock("../site/_components/sections/MapEmbed", () => ({ MapEmbed: ({ height }: { height: number }) => <div data-testid="contact-map" style={{ height }} /> }));

function mockViewport(mobile: boolean) {
  vi.stubGlobal("matchMedia", vi.fn().mockImplementation(() => ({
    matches: mobile,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })));
}

beforeEach(() => { mockViewport(false); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("matches the map height to the form card and updates when that card resizes on desktop", () => {
  let height = 410;
  let resize: (() => void) | undefined;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ height }) as DOMRect);
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: () => void) { resize = callback; }
    observe() {}
    disconnect() {}
  });
  render(<ContactPage />);
  expect(screen.getByTestId("contact-map")).toHaveStyle({ height: "410px" });
  height = 260;
  act(() => resize?.());
  expect(screen.getByTestId("contact-map")).toHaveStyle({ height: "260px" });
});

it("uses half the form card height for the map on mobile", () => {
  mockViewport(true);
  let height = 410;
  let resize: (() => void) | undefined;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ height }) as DOMRect);
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: () => void) { resize = callback; }
    observe() {}
    disconnect() {}
  });
  render(<ContactPage />);
  expect(screen.getByTestId("contact-map")).toHaveStyle({ height: "205px" });
  height = 260;
  act(() => resize?.());
  expect(screen.getByTestId("contact-map")).toHaveStyle({ height: "130px" });
});

it("links the reimbursement documents question directly to the CAS documents section", () => {
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect() {}
  });
  render(<ContactPage />);

  expect(screen.getByRole("link", { name: "Ce documente sunt necesare pentru decontare?" })).toHaveAttribute(
    "href",
    "/radioterapie-decontata-cas#documente",
  );
});

it("opens clinic directions and places the visual breadcrumbs after the map", () => {
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect() {}
  });
  render(<ContactPage />);

  const directions = screen.getByRole("link", { name: "Obține indicații" });
  expect(directions).toHaveAttribute("href", "https://maps.app.goo.gl/AFpERQPdHds9yvhVA");
  expect(directions).toHaveAttribute("target", "_blank");

  const breadcrumbs = screen.getByTestId("contact-breadcrumbs");
  expect(directions.compareDocumentPosition(breadcrumbs) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

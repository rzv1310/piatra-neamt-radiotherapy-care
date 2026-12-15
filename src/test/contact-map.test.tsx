import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ContactPage from "../site/pages/contact";

vi.mock("../site/_components/layout/Plate", () => ({ Plate: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("../site/_components/ui/motion/FadeIn", () => ({ FadeIn: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("../site/_components/ui/motion/Stagger", () => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;
  return { Stagger: Wrapper, StaggerItem: Wrapper };
});
vi.mock("../site/_components/ui/Breadcrumbs", () => ({ Breadcrumbs: () => <nav data-testid="contact-breadcrumbs" /> }));
vi.mock("../site/_components/sections/ContactForm", () => ({ ContactForm: () => <form /> }));
vi.mock("../site/_components/sections/MapEmbed", () => ({ MapEmbed: ({ height }: { height: number }) => <div data-testid="contact-map" style={{ height }} /> }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("matches the map height to the form card and updates when that card resizes", () => {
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

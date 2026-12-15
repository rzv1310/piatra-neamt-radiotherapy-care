import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HashScroll } from "../site/_components/layout/HashScroll";

const rect = (top: number) => ({ top }) as DOMRect;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  document.body.innerHTML = "";
  document.documentElement.style.removeProperty("--gap");
  document.documentElement.style.removeProperty("--stack-gap");
  document.documentElement.style.removeProperty("--top-inset");
  history.replaceState(null, "", "/");
});

describe("HashScroll", () => {
  it("includes a nested section offset when calculating its destination", () => {
    document.body.innerHTML = `
      <main id="main">
        <div id="card"><section><div id="costuri">Costuri</div></section></div>
      </main>
      <a id="trigger" href="#costuri">Cât costă radioterapia?</a>
    `;
    document.documentElement.style.setProperty("--gap", "14px");
    document.documentElement.style.setProperty("--stack-gap", "14px");
    document.documentElement.style.setProperty("--top-inset", "80px");
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => true,
    }));
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const main = document.getElementById("main") as HTMLElement;
    const card = document.getElementById("card") as HTMLElement;
    const target = document.getElementById("costuri") as HTMLElement;
    vi.spyOn(main, "getBoundingClientRect").mockReturnValue(rect(100));
    vi.spyOn(card, "getBoundingClientRect").mockReturnValue(rect(100));
    vi.spyOn(target, "getBoundingClientRect").mockReturnValue(rect(350));

    render(<HashScroll />);
    fireEvent.click(document.getElementById("trigger") as HTMLAnchorElement);

    expect(window.location.hash).toBe("#costuri");
    expect(scrollTo).toHaveBeenCalledWith(0, 284);
  });
});

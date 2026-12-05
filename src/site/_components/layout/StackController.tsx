
import { useEffect } from "react";

/**
 * Hides each stack card once it's fully covered by the next one.
 *
 * In the sticky card-stack, a card is "fully covered" when the next section has
 * pinned at the top (its top edge is at the gutter offset). We then set the
 * covered card's painted surface to `visibility: hidden` — it keeps its layout
 * space (so scroll height and stacking don't change), it just stops painting,
 * so it can never peek through a gap during later transitions. Restored when
 * you scroll back up. Each paintable surface is marked `[data-stack-surface]`.
 *
 * This lives in the root layout, so the scroll listener is bound once and
 * persists across client-side navigations. The key detail: `update()` reads
 * `main.children` FRESH every run, so after Next swaps `#main`'s children on
 * navigation it operates on the current page's cards (never stale, detached
 * nodes from the page that mounted first).
 */
export function StackController() {
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    const surface = (el: HTMLElement) =>
      (el.querySelector("[data-stack-surface]") as HTMLElement | null) ?? el;
    const topInsetPx = () => {
      const root = getComputedStyle(document.documentElement);
      return (
        parseFloat(root.getPropertyValue("--top-inset")) ||
        parseFloat(root.getPropertyValue("--gap")) ||
        14
      );
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const children = Array.from(main.children) as HTMLElement[]; // fresh, nav-safe
      const inset = topInsetPx();
      for (let i = 0; i < children.length - 1; i++) {
        const nextTop = children[i + 1].getBoundingClientRect().top;
        const covered = nextTop <= inset + 1; // next card pinned over this one
        surface(children[i]).style.visibility = covered ? "hidden" : "visible";
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

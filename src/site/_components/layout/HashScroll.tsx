
import { useEffect } from "react";

/**
 * Anchor navigation for the sticky card-stack.
 *
 * Native hash scrolling is broken here on two counts:
 *  1. It measures a pinned card at its *pinned* position, not its real document
 *     position - so jumping back up to an already-pinned card barely moves
 *     ("can't go back").
 *  2. `scroll-behavior: smooth` snaps back to 0 when the sticky stack is present.
 *
 * So we compute each card's true flow position from the cumulative heights of
 * the `#main` children (stable regardless of pinning) and jump there instantly,
 * re-asserting once after the click settles to defeat any late reset.
 */
export function HashScroll() {
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    const root = document.documentElement;
    const px = (name: string, fallback: number) =>
      parseFloat(getComputedStyle(root).getPropertyValue(name)) || fallback;

    /** Document Y of the card whose section carries `id`, summed from the heights
     *  of the preceding #main children + the gutter gaps + #main's own offset. */
    const flowTop = (id: string): number | null => {
      const sec = document.getElementById(id);
      if (!sec) return null;
      let wrapper: HTMLElement | null = sec;
      while (wrapper && wrapper.parentElement !== main)
        wrapper = wrapper.parentElement;
      if (!wrapper) return null;

      const gap = px("--gap", 14);
      const stackGap = px("--stack-gap", gap);
      const children = Array.from(main.children) as HTMLElement[];
      const idx = children.indexOf(wrapper);
      let y = 0;
      for (let j = 0; j < idx; j++) y += children[j].offsetHeight + stackGap;
      const mainTop = main.getBoundingClientRect().top + window.scrollY;
      const padTop = parseFloat(getComputedStyle(main).paddingTop) || gap;
      return mainTop + padTop + y;
    };

    const jump = (id: string) => {
      const top = flowTop(id);
      if (top == null) return;
      const y = Math.max(0, Math.round(top - px("--top-inset", px("--gap", 14))));
      const apply = () => {
        root.style.scrollBehavior = "auto"; // native smooth is broken in the stack
        window.scrollTo(0, y);
      };
      apply();
      // Re-assert after the click / hashchange settles (some frames later the
      // stack can nudge the position).
      setTimeout(apply, 60);
    };

    // Intercept same-page hash links in capture so we run before Next's <Link>;
    // preventDefault makes its handler bail (it checks `defaultPrevented`).
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#")
        return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (!document.getElementById(id)) return;
      e.preventDefault();
      if (location.hash !== url.hash) history.replaceState(null, "", url.hash);
      jump(id);
    };
    document.addEventListener("click", onClick, true);

    // Landing on /#section (cross-page nav, reload, back/forward).
    const onHash = () => {
      if (location.hash) jump(decodeURIComponent(location.hash.slice(1)));
    };
    window.addEventListener("hashchange", onHash);
    if (location.hash)
      setTimeout(() => jump(decodeURIComponent(location.hash.slice(1))), 0);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return null;
}

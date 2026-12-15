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
 * So we compute each section's true flow position from the cumulative heights of
 * the `#main` children, plus its offset inside the card, and animate with a
 * controlled scroll loop. The final position is re-asserted after the stack
 * settles. Reduced-motion visitors get the same destination without animation.
 */
export function HashScroll() {
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    const root = document.documentElement;
    let animationFrame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let priorScrollBehavior: string | null = null;

    const px = (name: string, fallback: number) =>
      parseFloat(getComputedStyle(root).getPropertyValue(name)) || fallback;

    const restoreScrollBehavior = () => {
      if (priorScrollBehavior === null) return;
      root.style.scrollBehavior = priorScrollBehavior;
      priorScrollBehavior = null;
    };

    const cancelMotion = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = undefined;
      restoreScrollBehavior();
    };

    /** Document Y of the requested section, including its position inside the
     * card. Card heights come from their stable flow layout, not pinning. */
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
      const sectionOffset = sec === wrapper
        ? 0
        : sec.getBoundingClientRect().top - wrapper.getBoundingClientRect().top;
      return mainTop + padTop + y + sectionOffset;
    };

    const jump = (id: string) => {
      const top = flowTop(id);
      if (top == null) return;
      cancelMotion();
      const y = Math.max(0, Math.round(top - px("--top-inset", px("--gap", 14))));
      const startY = window.scrollY;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      priorScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";

      const destination = () => {
        const currentTop = flowTop(id);
        return currentTop == null
          ? y
          : Math.max(0, Math.round(currentTop - px("--top-inset", px("--gap", 14))));
      };

      const finish = () => {
        animationFrame = 0;
        window.scrollTo(0, destination());
        settleTimer = setTimeout(() => {
          window.scrollTo(0, destination());
          settleTimer = undefined;
          restoreScrollBehavior();
        }, 60);
      };

      if (reduceMotion || Math.abs(y - startY) < 2) {
        finish();
        return;
      }

      const startedAt = performance.now();
      const duration = Math.min(900, Math.max(450, Math.abs(y - startY) * 0.35));
      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo(0, Math.round(startY + (y - startY) * eased));
        if (progress < 1) animationFrame = requestAnimationFrame(step);
        else finish();
      };
      animationFrame = requestAnimationFrame(step);
    };

    // Intercept same-page hash links in capture so the controlled scroll runs
    // before the router or the browser can apply their native behavior.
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
      cancelMotion();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return null;
}

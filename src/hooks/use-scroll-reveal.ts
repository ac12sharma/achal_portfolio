import { useEffect, useLayoutEffect } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Fades [data-reveal] blocks in once as they scroll into view. Content is fully visible
 * without JavaScript and for prefers-reduced-motion (the CSS only applies under
 * no-preference). Blocks already on screen are marked before paint, so nothing flashes.
 */
export const useScrollReveal = (key: string) => {
  useIsomorphicLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-revealed");
      else io.observe(el);
    });
    // Keyboard focus can land in a block before it scrolls into view: show it immediately.
    const onFocus = (e: FocusEvent) => (e.target as Element).closest?.("[data-reveal]")?.classList.add("is-revealed");
    document.addEventListener("focusin", onFocus);
    root.classList.add("reveal-ready");
    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onFocus);
    };
  }, [key]);
};

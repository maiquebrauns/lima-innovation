"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades and lifts every `[data-reveal]` element into place the first time it
 * scrolls into view. Mounted once in the root layout.
 *
 * - Hidden state only applies under `html.js` (set by an inline script before
 *   paint), so without JavaScript everything is simply visible.
 * - `data-reveal-delay="160"` (ms) staggers items in a group.
 * - Elements added later (filters, route changes) are picked up automatically.
 * - Reduced-motion users see everything immediately (see globals.css).
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-revealed");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // Already scrolled past (anchor jump, restored scroll): show it, don't animate.
          if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) {
            el.style.transition = "none";
            show(el);
            io.unobserve(el);
            continue;
          }
          if (!entry.isIntersecting) continue;
          const delay = el.dataset.revealDelay;
          if (delay) el.style.transitionDelay = `${delay}ms`;
          show(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const observeAll = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => io.observe(el));
    };
    observeAll(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]:not(.is-revealed)")) io.observe(node);
          observeAll(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // A fast jump can skip an element without the observer firing: catch anything left above the fold.
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
          if (el.getBoundingClientRect().bottom < 0) {
            el.style.transition = "none";
            show(el);
            io.unobserve(el);
          }
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

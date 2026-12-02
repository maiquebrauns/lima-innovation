"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scrolls to an in-page target, gliding through Lenis when it is running. */
export function scrollToTarget(el: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis) window.__lenis.scrollTo(el, { immediate: reduce });
  else el.scrollIntoView({ block: "start" });
}

/**
 * Inertia ("buttery") wheel scrolling for the whole site, via Lenis.
 * Lenis turns itself off for reduced-motion users and leaves touch scrolling native.
 *
 * Same-page hash links (#quote, /#work…) are routed through Lenis here, in the
 * capture phase, so they glide too and never fight Next.js' own link scrolling.
 * Anything with `data-lenis-prevent` (the map, the mobile menu) scrolls natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 1 });
    window.__lenis = lenis;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      history.replaceState(history.state, "", url.hash);
      // Next frame: lets click handlers (e.g. closing the mobile menu) release scroll locks first.
      requestAnimationFrame(() => scrollToTarget(el));
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}

"use client";

import { RefObject, useEffect, useState, useSyncExternalStore } from "react";

interface ScrollVideoOptions {
  containerRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  src: string;
  mobileSrc?: string;
}

interface ScrollVideoState {
  /** 0..1 scroll progress through the container. */
  progress: number;
  /** True once the video has decoded its first frame. */
  ready: boolean;
  /** True when the visitor prefers reduced motion (no video is loaded). */
  reducedMotion: boolean;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Reduced-motion preference as an external store (SSR-safe). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}

/**
 * Binds a muted <video> to the scroll position of its container.
 * The video file is only attached after the page has finished loading
 * (idle), so the poster and content render first. Mobile gets a lighter file.
 */
export function useScrollVideo({ containerRef, videoRef, src, mobileSrc }: ScrollVideoOptions): ScrollVideoState {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [readySrc, setReadySrc] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || reducedMotion) return;

    const chosen =
      mobileSrc && window.matchMedia("(max-width: 767px)").matches ? mobileSrc : src;

    let duration = 0;
    let target = 0;
    let lastTime = -1;
    let ticking = false;
    let cancelled = false;

    const seek = () => {
      if (!duration || !Number.isFinite(duration) || video.readyState < 1) return;
      const t = Math.max(0.001, Math.min(duration - 0.05, target * duration));
      if (Math.abs(t - lastTime) > 0.01) {
        lastTime = t;
        try {
          video.currentTime = t;
        } catch {
          /* seeking before data is available; next frame retries */
        }
      }
    };

    const apply = () => {
      ticking = false;
      seek();
      setProgress(target);
    };

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = container.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? -rect.top / scrollable : 0;
      target = Math.min(1, Math.max(0, p));
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(apply);
      }
    };

    const onMeta = () => {
      duration = video.duration;
      lastTime = -1;
      seek();
    };
    const onData = () => {
      onMeta();
      setReadySrc(chosen);
    };

    const attach = () => {
      if (cancelled) return;
      video.preload = "auto";
      video.src = chosen;
      video.load();
    };

    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(attach, { timeout: 1500 });
      } else {
        timeoutHandle = setTimeout(attach, 300);
      }
    };

    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("loadeddata", onData);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
      window.removeEventListener("load", schedule);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("loadeddata", onData);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef, videoRef, src, mobileSrc, reducedMotion]);

  return {
    progress: reducedMotion ? 0 : progress,
    ready: !reducedMotion && readySrc !== null,
    reducedMotion,
  };
}

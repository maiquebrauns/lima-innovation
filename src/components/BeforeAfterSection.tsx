"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BEFORE_AFTER, BeforeAfterItem } from "@/data/content";
import { container } from "@/lib/ui";

interface BeforeAfterSectionProps {
  items?: BeforeAfterItem[];
  title?: string;
  className?: string;
}

/** One job sheet per item, photo side alternating. The section title sits on the first. */
export function BeforeAfterSection({
  items = BEFORE_AFTER,
  title = "Before and after",
  className = "bg-snow",
}: BeforeAfterSectionProps) {
  if (items.length === 0) return null;
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-title"
      className={`${className} py-20 sm:py-28`}
    >
      <div className={`${container} flex flex-col gap-20 sm:gap-28`}>
        {items.map((item, i) => (
          <JobSheet
            key={item.before}
            item={item}
            index={i}
            title={i === 0 ? title : undefined}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * "Job sheet" before/after: a large drag-to-compare photo with a measuring-tape
 * handle, next to the title, the job caption and Before/After keys that glide
 * the handle to either end. A full-size invisible range input does the
 * dragging, so mouse, touch and arrow keys all work. When the photo first
 * scrolls into view the handle nudges side to side once, hinting it can move.
 */
function JobSheet({
  item,
  index,
  title,
}: {
  item: BeforeAfterItem;
  index: number;
  title?: string;
}) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const glideRaf = useRef(0);

  // One-time "wiggle" hint when the photo first becomes visible.
  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 500;
        const tick = (now: number) => {
          if (touched.current) return;
          const t = Math.min(Math.max((now - start) / 1600, 0), 1);
          setPos(50 - Math.sin(t * Math.PI * 2) * (1 - t) * 22);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glideRaf.current);
    };
  }, []);

  const glide = (to: number) => {
    touched.current = true;
    cancelAnimationFrame(glideRaf.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setPos(to);
    const from = pos;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min((now - t0) / 650, 1);
      setPos(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) glideRaf.current = requestAnimationFrame(step);
    };
    glideRaf.current = requestAnimationFrame(step);
  };

  const sizes = "(max-width: 1024px) 100vw, 680px";
  const keyBase =
    "min-h-11 rounded-[2px] px-5 text-[15px] font-semibold transition-colors";

  return (
    <div
      className={`grid items-center gap-10 lg:gap-16 ${index % 2 ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]"}`}
    >
      <div
        ref={frame}
        data-reveal
        className={`group relative aspect-square ${index % 2 ? "lg:order-2" : ""} select-none overflow-hidden rounded-[3px] bg-line shadow-[0_30px_60px_-30px_rgba(31,48,43,.55)] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-[3px] has-[input:focus-visible]:outline-cedar`}
      >
        <Image
          src={item.after}
          alt={item.afterAlt}
          fill
          sizes={sizes}
          className="pointer-events-none object-cover"
          draggable={false}
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={item.before}
            alt={item.beforeAlt}
            fill
            sizes={sizes}
            className="pointer-events-none object-cover"
            draggable={false}
          />
        </div>

        {/* Measuring-tape handle */}
        <div
          className="pointer-events-none absolute inset-y-0"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 -left-px w-[2px] bg-cedar" />
          <div className="absolute inset-y-0 left-0 w-3 [background:repeating-linear-gradient(to_bottom,var(--color-cedar)_0_2px,transparent_2px_18px)]" />
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[3px] bg-cedar px-2 py-2 text-paper shadow-lg transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
            <ChevronLeft className="inline h-4 w-4" strokeWidth={3} />
            <ChevronRight className="inline h-4 w-4" strokeWidth={3} />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => {
            touched.current = true;
            cancelAnimationFrame(glideRaf.current);
            setPos(Number(e.target.value));
          }}
          aria-label={`${item.title}: compare before and after`}
          aria-valuetext={`${Math.round(pos)}% before`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>

      <div data-reveal data-reveal-delay="120">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cedar">
          Job sheet · {String(index + 1).padStart(2, "0")}
        </p>
        {title ? (
          <>
            <h2
              id="before-after-title"
              className="mt-3 font-display text-[clamp(2.125rem,4.5vw,3.375rem)] leading-[1.05] text-forest"
            >
              {title}
            </h2>
            <p className="mt-2 font-display text-[22px] text-forest">
              {item.title}
            </p>
          </>
        ) : (
          <h3 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.08] text-forest">
            {item.title}
          </h3>
        )}
        <p className="mt-4 max-w-[46ch] text-lg text-granite">{item.caption}</p>

        <div
          className="mt-8 inline-flex rounded-[3px] border border-forest p-1"
          role="group"
          aria-label="Show photo"
        >
          <button
            type="button"
            onClick={() => glide(100)}
            aria-pressed={pos > 75}
            className={`${keyBase} ${pos > 75 ? "bg-forest text-paper" : "text-forest hover:bg-forest/10"}`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => glide(0)}
            aria-pressed={pos < 25}
            className={`${keyBase} ${pos < 25 ? "bg-cedar text-paper" : "text-forest hover:bg-forest/10"}`}
          >
            After
          </button>
        </div>
      </div>
    </div>
  );
}

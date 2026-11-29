"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BeforeAfterProps {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  /** Tailwind aspect class for the frame. */
  aspect?: string;
  sizes?: string;
  /** object-position, applied identically to both photos so they stay aligned. */
  position?: string;
  label: string;
}

/**
 * Drag-to-compare photo: the "before" image sits on top and is clipped at the
 * handle. A full-size, invisible range input does the dragging, so it works with
 * mouse, touch and keyboard (arrow keys) out of the box. When it first scrolls
 * into view the handle nudges side to side once, hinting that it can be moved.
 */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  aspect = "aspect-[4/5]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  position = "50% 50%",
  label,
}: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const touchedRef = useRef(false);

  // One-time "wiggle" hint when the slider first becomes visible.
  useEffect(() => {
    const el = frameRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 500;
        const duration = 1600;
        const tick = (now: number) => {
          if (cancelled || touchedRef.current) return;
          const t = Math.min(Math.max((now - start) / duration, 0), 1);
          // 50 → 30 → 70 → 50, eased
          const wave = Math.sin(t * Math.PI * 2) * (1 - t) * 22;
          setPos(50 - wave);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className={`group relative select-none overflow-hidden rounded-[3px] bg-line has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-[3px] has-[input:focus-visible]:outline-cedar ${aspect}`}
    >
      <Image src={after} alt={afterAlt} fill sizes={sizes} className="pointer-events-none object-cover" style={{ objectPosition: position }} draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill sizes={sizes} className="pointer-events-none object-cover" style={{ objectPosition: position }} draggable={false} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-[2px] bg-ink/75 px-2.5 py-1 text-[13px] font-semibold text-paper">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-[2px] bg-cedar px-2.5 py-1 text-[13px] font-semibold text-paper">
        After
      </span>

      {/* Handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
        <div className="absolute inset-y-0 -left-px w-[3px] bg-paper shadow-[0_0_8px_rgba(0,0,0,0.45)]" />
        <div className="absolute left-0 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-forest shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
          <ChevronLeft className="h-5 w-5 -mr-1" strokeWidth={2.5} />
          <ChevronRight className="h-5 w-5 -ml-1" strokeWidth={2.5} />
        </div>
      </div>

      {!touched && (
        <span className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-ink/70 px-3 py-1 text-[13px] font-semibold text-paper">
          Drag to compare
        </span>
      )}

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => {
          setPos(Number(e.target.value));
          setTouched(true);
          touchedRef.current = true;
        }}
        aria-label={`${label}: compare before and after`}
        aria-valuetext={`${Math.round(pos)}% before`}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useScrollVideo } from "@/lib/useScrollVideo";
import { container } from "@/lib/ui";

export interface VideoStep {
  title: string;
  description: string;
  start: number;
  end: number;
}

interface ScrollVideoStageProps {
  src: string;
  mobileSrc?: string;
  poster?: string;
  steps: VideoStep[];
  /** Height of fixed chrome above the stage (navbar, tabs). */
  topOffset?: number;
  label: string;
}

/**
 * Scroll-scrubbed installation footage with the current step docked over it
 * and a dimension line tracking progress. Under reduced motion it shows the
 * poster as a still image; pages render the steps as a list next to it.
 */
export function ScrollVideoStage({ src, mobileSrc, poster, steps, topOffset = 72, label }: ScrollVideoStageProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { progress, ready, reducedMotion } = useScrollVideo({ containerRef, videoRef, src, mobileSrc });

  if (reducedMotion) {
    if (!poster) return null;
    return (
      <div className={container}>
        <div className="relative aspect-[16/9] overflow-hidden bg-line">
          <Image src={poster} alt={label} fill sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
        </div>
      </div>
    );
  }

  const found = steps.findIndex((s) => progress >= s.start && progress < s.end);
  const activeIdx = found !== -1 ? found : progress >= 1 ? steps.length - 1 : 0;
  const step = steps[activeIdx];

  return (
    <section ref={containerRef} aria-label={label} className="relative h-[300vh] bg-forest">
      <div className="sticky overflow-hidden" style={{ top: topOffset, height: `calc(100svh - ${topOffset}px)` }}>
        {poster && (
          <Image
            src={poster}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
          />
        )}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent" />

        <div className={`${container} absolute inset-x-0 bottom-0 pb-7`}>
          <div className="max-w-md bg-paper p-5 text-ink sm:p-6">
            <p className="text-sm font-semibold text-cedar tabular-nums">
              Stage {activeIdx + 1} of {steps.length}
            </p>
            <p className="font-display mt-1 text-[26px] leading-tight text-forest sm:text-[30px]">{step.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-granite sm:text-[16px]">{step.description}</p>
          </div>

          <div aria-hidden="true" className="relative mt-6 h-3">
            <span className="absolute left-0 top-0 h-3 w-px bg-paper/70" />
            <span className="absolute right-0 top-0 h-3 w-px bg-paper/70" />
            <span className="absolute inset-x-0 top-1.5 border-t border-paper/35" />
            <span
              className="absolute inset-x-0 top-[5px] h-[3px] origin-left bg-cedar"
              style={{ transform: `scaleX(${progress})` }}
            />
            {steps.slice(1).map((s) => (
              <span key={s.title} className="absolute top-0.5 h-2 w-px bg-paper/60" style={{ left: `${s.start * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

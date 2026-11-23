"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { useScrollVideo } from "@/lib/useScrollVideo";
import { button, container } from "@/lib/ui";

/** Build stages visible in the hero timelapse, at their share of the clip. */
const STAGES = [
  { at: 0, label: "Weather wrap" },
  { at: 0.25, label: "Siding" },
  { at: 0.5, label: "Deck and trim" },
  { at: 0.75, label: "Finished" },
];

const POSTER = "/assets/videos/hero-scroll-poster.jpg";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { progress, ready, reducedMotion } = useScrollVideo({
    containerRef,
    videoRef,
    src: "/assets/videos/hero-scroll-keyint.mp4",
    mobileSrc: "/assets/videos/mobile/hero-720.mp4",
  });

  const activeStage = STAGES.reduce((acc, s, i) => (progress >= s.at ? i : acc), 0);
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-labelledby="hero-title"
      className={`relative bg-forest ${reducedMotion ? "h-[100svh]" : "h-[260vh]"}`}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Image
          src={POSTER}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
        />
        {!reducedMotion && (
          <video
            ref={videoRef}
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Legibility: one bottom-up forest wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-forest/0 sm:via-forest/40"
        />

        <div className={`${container} relative flex h-full flex-col justify-end pb-28 sm:pb-32`}>
          <h1
            id="hero-title"
            className="font-display max-w-[15ch] text-[clamp(2.75rem,7vw,5.25rem)] text-paper"
          >
            Windows, doors, siding and decks built for Colorado weather.
          </h1>
          <p className="mt-5 max-w-[46ch] text-pretty text-lg text-paper/85 sm:text-xl">
            Lima Innovations is a Loveland-based exterior contractor serving Northern Colorado. Free on-site
            estimates.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#quote" className={button("primary", "lg")}>
              Get a free quote
            </Link>
            <a href={phoneHref} className={`${button("ghost-light", "lg")} tabular-nums`}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call {phone}
            </a>
          </div>
        </div>

        {/* Build-stage dimension line, advancing with the scroll */}
        {!reducedMotion && (
          <div aria-hidden="true" className={`${container} absolute inset-x-0 bottom-0 pb-7`}>
            <div className="relative h-3">
              <span className="absolute left-0 top-0 h-3 w-px bg-paper/70" />
              <span className="absolute right-0 top-0 h-3 w-px bg-paper/70" />
              <span className="absolute inset-x-0 top-1.5 border-t border-paper/35" />
              <span
                className="absolute inset-x-0 top-[5px] h-[3px] origin-left bg-cedar"
                style={{ transform: `scaleX(${progress})` }}
              />
              {STAGES.slice(1).map((s) => (
                <span
                  key={s.label}
                  className="absolute top-0.5 h-2 w-px bg-paper/60"
                  style={{ left: `${s.at * 100}%` }}
                />
              ))}
            </div>
            <div className="relative mt-2 h-5 text-sm font-semibold">
              {STAGES.map((s, i) => (
                <span
                  key={s.label}
                  className={`absolute whitespace-nowrap transition-colors ${
                    i === activeStage ? "text-paper" : "hidden text-paper/55 sm:inline"
                  }`}
                  style={{ left: `${s.at * 100}%` }}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

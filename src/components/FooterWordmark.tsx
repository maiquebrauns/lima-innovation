import React from "react";

/**
 * The oversized brand mark at the bottom of the footer: a copper mountain range
 * drawn from the logo's peaks over the full name, both fading toward the bottom.
 */
export function FooterWordmark() {
  return (
    <svg viewBox="0 0 1000 260" className="block h-auto w-full">
      <defs>
        <linearGradient id="fw-range" x1="0" y1="40" x2="0" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-cedar)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--color-cedar)" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="fw-name" x1="0" y1="204" x2="0" y2="254" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-paper)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--color-paper)" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#fw-range)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <polyline points="0,200 90,120 140,165 250,40 340,150 400,95 520,200 600,130 660,175 760,60 850,160 910,110 1000,200" />
        <polyline points="200,200 250,130 300,200" />
        <polyline points="710,200 760,140 810,200" />
      </g>
      <text
        x="500"
        y="252"
        textAnchor="middle"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill="url(#fw-name)"
        style={{ fontFamily: "var(--font-sans)", fontSize: 64, fontWeight: 700, letterSpacing: "0.3em" }}
      >
        LIMA INNOVATIONS
      </text>
    </svg>
  );
}

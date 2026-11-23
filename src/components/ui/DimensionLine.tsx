import React from "react";

interface DimensionLineProps {
  /** What the line measures, e.g. "4 services". Read by screen readers. */
  label: string;
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Architectural dimension line: a hairline with end ticks and a centered
 * measurement label. Used to state how much content a section holds.
 */
export function DimensionLine({ label, tone = "dark", className = "" }: DimensionLineProps) {
  const stroke = tone === "dark" ? "border-forest/45" : "border-paper/50";
  const tick = tone === "dark" ? "bg-forest/60" : "bg-paper/70";
  const text = tone === "dark" ? "text-forest" : "text-paper";

  return (
    <div className={`relative flex items-center ${className}`}>
      <span aria-hidden="true" className={`h-3 w-px ${tick}`} />
      <span aria-hidden="true" className={`flex-1 border-t ${stroke}`} />
      <span className={`mx-3 text-sm font-semibold tabular-nums ${text}`}>
        {label}
      </span>
      <span aria-hidden="true" className={`flex-1 border-t ${stroke}`} />
      <span aria-hidden="true" className={`h-3 w-px ${tick}`} />
    </div>
  );
}

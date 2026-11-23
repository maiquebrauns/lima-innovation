import React from "react";

interface StampProps {
  lines: string[];
  tone?: "dark" | "light";
  className?: string;
}

/** Lumber grade-stamp style seal for verifiable facts. */
export function Stamp({ lines, tone = "light", className = "" }: StampProps) {
  const color = tone === "light" ? "border-paper/85 text-paper" : "border-cedar text-cedar";
  return (
    <div
      className={`inline-flex -rotate-2 flex-col items-center border-2 px-5 py-3 text-center leading-tight ${color} ${className}`}
    >
      <span aria-hidden="true" className="mb-1.5 flex w-full items-center gap-2">
        <span className="h-px flex-1 bg-current opacity-70" />
        <svg viewBox="0 0 40 32" className="h-4 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 26L16 8L24 18L30 10L38 26" />
        </svg>
        <span className="h-px flex-1 bg-current opacity-70" />
      </span>
      {lines.map((line) => (
        <span
          key={line}
          className="block text-[15px] font-extrabold [font-stretch:75%]"
        >
          {line}
        </span>
      ))}
    </div>
  );
}

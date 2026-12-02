"use client";

import React from "react";

interface QuoteLinkProps {
  service: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Jumps to the page's #quote form and pre-selects a service there,
 * so the visitor goes from "I want this" to the form in one click.
 */
export function QuoteLink({ service, className, children }: QuoteLinkProps) {
  // The scroll itself is handled site-wide by SmoothScroll.
  const onClick = () => {
    window.dispatchEvent(new CustomEvent("lima:select-service", { detail: { service } }));
  };

  return (
    <a href="#quote" className={className} onClick={onClick}>
      {children}
    </a>
  );
}

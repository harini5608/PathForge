import React from "react";

const TONES = {
  brand: "bg-brand-50 text-brand-600",
  amp: "bg-amp-50 text-amp-600",
  neutral: "bg-canvas text-ink-muted border border-line",
  good: "bg-emerald-50 text-good",
  xp: "bg-amber-50 text-xp-500",
};

export default function Badge({ tone = "neutral", children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

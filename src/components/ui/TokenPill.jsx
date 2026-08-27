import React from "react";
import { Sparkles } from "lucide-react";

export default function TokenPill({ pct = 0 }) {
  return (
    <div className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-line bg-canvas font-mono text-xs">
      <span className="w-6 h-6 rounded-full bg-amp-gradient flex items-center justify-center">
        <Sparkles size={12} className="text-white" />
      </span>
      <span className="text-ink-soft font-semibold">{pct}%</span>
      <span className="text-ink-faint hidden sm:inline">path progress</span>
    </div>
  );
}

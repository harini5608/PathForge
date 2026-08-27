import React, { useState } from "react";
import { Sparkles, ChevronDown } from "lucide-react";

export default function RecommendationExplainer({ why }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-xs font-semibold text-amp-600 hover:text-amp-700"
      >
        <Sparkles size={12} />
        Why was this recommended?
        <ChevronDown size={13} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <p className="mt-2 text-xs text-ink-muted leading-relaxed bg-amp-50 border border-amp-200 rounded-lg p-3">
          {why}
        </p>
      )}
    </div>
  );
}

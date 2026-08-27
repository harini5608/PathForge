import React, { useState } from "react";
import { Check } from "lucide-react";

export default function QuickReplies({ options, multi = false, onSubmit, submitLabel = "Continue" }) {
  const [selected, setSelected] = useState([]);

  function toggle(opt) {
    if (multi) {
      setSelected((prev) => (prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]));
    } else {
      onSubmit([opt]);
    }
  }

  return (
    <div className="pl-11 flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = selected.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => toggle(opt)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium border transition-colors flex items-center gap-1.5 ${
                isSelected
                  ? "bg-amp-500 border-amp-500 text-white"
                  : "bg-surface border-line text-ink-soft hover:border-amp-400 hover:text-amp-600"
              }`}
            >
              {isSelected && <Check size={13} />}
              {opt}
            </button>
          );
        })}
      </div>
      {multi && (
        <button
          disabled={!selected.length}
          onClick={() => onSubmit(selected)}
          className="self-start px-4 py-2 rounded-full text-sm font-semibold text-white bg-amp-gradient disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition"
        >
          {submitLabel} {selected.length > 0 && `(${selected.length})`}
        </button>
      )}
    </div>
  );
}

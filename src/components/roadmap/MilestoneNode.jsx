import React from "react";
import { Check, Clock, Lock } from "lucide-react";
import Badge from "../ui/Badge.jsx";

export default function MilestoneNode({ milestone, done, locked, onToggle }) {
  return (
    <div className="relative pl-14 pb-9 last:pb-0">
      <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center w-9">
        <button
          onClick={() => !locked && onToggle(milestone.id)}
          disabled={locked}
          className={`w-9 h-9 rounded-full flex items-center justify-center border-2 shrink-0 transition-colors ${
            done
              ? "bg-good border-good text-white"
              : locked
              ? "bg-canvas border-line text-ink-faint cursor-not-allowed"
              : "bg-surface border-amp-400 text-amp-500 hover:bg-amp-50"
          }`}
          aria-label={done ? "Mark incomplete" : "Mark complete"}
        >
          {done ? <Check size={16} /> : locked ? <Lock size={13} /> : null}
        </button>
        <div className="flex-1 w-px bg-line mt-1" />
      </div>

      <div
        className={`rounded-xl2 border p-5 ${
          done ? "bg-emerald-50/50 border-emerald-200" : "bg-surface border-line shadow-card"
        }`}
      >
        <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
          <h4 className="font-display font-semibold text-ink">{milestone.title}</h4>
          <span className="text-xs text-ink-faint flex items-center gap-1 font-mono">
            <Clock size={11} /> {milestone.hours}h
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <Badge tone="neutral">{milestone.domain}</Badge>
          <Badge tone="neutral">
            {milestone.resources.length} resource{milestone.resources.length !== 1 ? "s" : ""}
          </Badge>
          {locked && <Badge tone="xp">Unlocks after prerequisites</Badge>}
          {done && <Badge tone="good">Completed</Badge>}
        </div>
        <p className="text-xs text-ink-muted leading-relaxed">{milestone.why}</p>
      </div>
    </div>
  );
}

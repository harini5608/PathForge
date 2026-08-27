import React from "react";
import { computeReadiness } from "../../engine/careerReadiness.js";
import { CheckCircle2, Target } from "lucide-react";

export default function CareerReadiness({ profile, completedMilestones }) {
  const r = computeReadiness(profile, completedMilestones);

  return (
    <div className="bg-surface border border-line rounded-xl2 shadow-card p-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-ink">{profile.goal} Readiness</h3>
        <span className="font-display font-bold text-2xl bg-amp-gradient bg-clip-text text-transparent">
          {r.pct}%
        </span>
      </div>
      <p className="text-xs text-ink-muted mb-4">
        {r.acquiredCount} of {r.totalTargets} required skills acquired
      </p>

      <div className="w-full h-2.5 rounded-full bg-canvas overflow-hidden mb-6">
        <div
          className="h-full bg-amp-gradient rounded-full transition-all duration-700"
          style={{ width: `${r.pct}%` }}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-good mb-2">
            <CheckCircle2 size={13} /> Strong areas
          </div>
          {r.strongAreas.length ? (
            <ul className="space-y-1.5">
              {r.strongAreas.map((s) => (
                <li key={s} className="text-sm text-ink-soft flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-good shrink-0" /> {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-ink-faint">None yet — every milestone you complete lands here.</p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 mb-2">
            <Target size={13} /> Recommended focus
          </div>
          {r.focusAreas.length ? (
            <ul className="space-y-1.5">
              {r.focusAreas.map((s) => (
                <li key={s} className="text-sm text-ink-soft flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" /> {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-ink-faint">You've covered every required skill 🎉</p>
          )}
        </div>
      </div>
    </div>
  );
}

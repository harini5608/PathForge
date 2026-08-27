import React from "react";

export default function BadgeShelf({ badges }) {
  return (
    <div className="bg-surface border border-line rounded-xl2 shadow-card p-6">
      <h3 className="font-display font-semibold text-ink mb-1">Achievements</h3>
      <p className="text-xs text-ink-muted mb-4">Unlocked automatically as you make real progress.</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {badges.map((b) => (
          <div
            key={b.id}
            className={`flex flex-col items-center text-center gap-1.5 p-3 rounded-xl border transition-opacity ${
              b.unlocked ? "border-amp-200 bg-amp-50" : "border-line bg-canvas opacity-40 grayscale"
            }`}
            title={b.unlocked ? "Unlocked" : "Locked"}
          >
            <span className="text-2xl">{b.icon}</span>
            <span className="text-[11px] font-medium text-ink-soft leading-tight">{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

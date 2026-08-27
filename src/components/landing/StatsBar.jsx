import React from "react";
import { SKILLS, DOMAINS, GOAL_TARGETS } from "../../data/skillGraph.js";
import { CATALOG } from "../../data/courseCatalog.js";

const STATS = [
  { label: "Skills mapped", value: SKILLS.length },
  { label: "Courses, projects & assessments", value: CATALOG.length },
  { label: "Career tracks", value: DOMAINS.length },
  { label: "Goal-based roadmaps", value: Object.keys(GOAL_TARGETS).length },
];

export default function StatsBar() {
  return (
    <section className="section-pad -mt-14 relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 bg-surface border border-line rounded-xl2 shadow-card p-6">
        {STATS.map((s) => (
          <div key={s.label} className="text-center px-2">
            <div className="font-display font-bold text-3xl text-ink">{s.value}</div>
            <div className="text-xs text-ink-muted mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

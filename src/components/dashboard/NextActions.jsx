import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { SKILL_MAP } from "../../data/skillGraph.js";

export default function NextActions({ roadmap, completedMilestones }) {
  const completedSet = new Set(completedMilestones);
  const roadmapIds = new Set(roadmap.phases.flatMap((p) => p.milestones.map((m) => m.id)));
  const all = roadmap.phases.flatMap((p) => p.milestones.map((m) => ({ ...m, phase: p.name })));

  const actionable = all
    .filter((m) => !completedSet.has(m.id))
    .filter((m) => {
      const skill = SKILL_MAP[m.id];
      const relevant = skill.prereqs.filter((p) => roadmapIds.has(p));
      return relevant.every((p) => completedSet.has(p));
    })
    .slice(0, 3);

  if (all.every((m) => completedSet.has(m.id))) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl2 p-6 text-center">
        <p className="font-semibold text-good">Every milestone complete 🎉</p>
        <p className="text-sm text-ink-muted mt-1">You've finished the roadmap for this goal.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {actionable.map((m) => (
        <div key={m.id} className="flex items-center gap-3 p-4 rounded-xl border border-line bg-canvas">
          <PlayCircle size={20} className="text-amp-500 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink truncate">{m.title}</p>
            <p className="text-xs text-ink-muted">
              {m.phase} · {m.hours}h · {m.resources.length} resource{m.resources.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      ))}
      <Link
        to="/roadmap"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amp-600 hover:text-amp-700"
      >
        Open full roadmap <ArrowRight size={14} />
      </Link>
    </div>
  );
}

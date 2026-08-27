import React from "react";
import MilestoneNode from "./MilestoneNode.jsx";
import { SKILL_MAP } from "../../data/skillGraph.js";

function isLocked(milestoneId, completedSet, roadmapIds) {
  const skill = SKILL_MAP[milestoneId];
  const relevantPrereqs = skill.prereqs.filter((p) => roadmapIds.has(p));
  return relevantPrereqs.some((p) => !completedSet.has(p));
}

export default function PathTimeline({ roadmap, completedMilestones, onToggle }) {
  const completedSet = new Set(completedMilestones);
  const roadmapIds = new Set(roadmap.phases.flatMap((p) => p.milestones.map((m) => m.id)));

  return (
    <div className="space-y-12">
      {roadmap.phases.map((phase) => (
        <div key={phase.tier}>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display font-bold text-2xl text-amp-100">
              {String(phase.tier).padStart(2, "0")}
            </span>
            <h3 className="font-display font-semibold text-xl text-ink">{phase.name}</h3>
            <span className="text-xs text-ink-faint font-mono">
              {phase.milestones.filter((m) => completedSet.has(m.id)).length}/{phase.milestones.length} done
            </span>
          </div>
          <div>
            {phase.milestones.map((m) => (
              <MilestoneNode
                key={m.id}
                milestone={m}
                done={completedSet.has(m.id)}
                locked={isLocked(m.id, completedSet, roadmapIds)}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

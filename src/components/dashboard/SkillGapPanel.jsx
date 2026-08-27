import React from "react";
import { CheckCircle2, CircleAlert, Circle } from "lucide-react";
import { GOAL_TARGETS, SKILL_MAP } from "../../data/skillGraph.js";

export default function SkillGapPanel({ profile, completedMilestones }) {
  const targets = GOAL_TARGETS[profile.goal] || [];
  const acquired = new Set([...(profile.completedSkills || []), ...completedMilestones]);

  // First not-yet-acquired skill whose prereqs (within this target list) are met = "next up".
  let nextFound = false;
  const rows = targets.map((id) => {
    const skill = SKILL_MAP[id];
    const isAcquired = acquired.has(id);
    const prereqsMet = skill.prereqs.every((p) => !targets.includes(p) || acquired.has(p));
    const isNext = !isAcquired && prereqsMet && !nextFound;
    if (isNext) nextFound = true;
    return { id, skill, isAcquired, isNext };
  });

  return (
    <div className="bg-surface border border-line rounded-xl2 shadow-card p-6">
      <h3 className="font-display font-semibold text-ink mb-1">Skill Gap Analysis</h3>
      <p className="text-xs text-ink-muted mb-4">
        Target role: <span className="font-medium text-ink-soft">{profile.goal}</span>
      </p>
      <ul className="space-y-2.5">
        {rows.map(({ id, skill, isAcquired, isNext }) => (
          <li key={id} className="flex items-center gap-2.5 text-sm">
            {isAcquired ? (
              <CheckCircle2 size={16} className="text-good shrink-0" />
            ) : isNext ? (
              <CircleAlert size={16} className="text-xp-500 shrink-0" />
            ) : (
              <Circle size={16} className="text-ink-faint shrink-0" />
            )}
            <span
              className={
                isAcquired ? "text-ink-soft" : isNext ? "text-ink font-medium" : "text-ink-faint"
              }
            >
              {skill.name}
            </span>
            {isNext && (
              <span className="ml-auto text-[10px] font-mono uppercase tracking-wide text-xp-500 bg-amber-50 px-2 py-0.5 rounded-full">
                Next up
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

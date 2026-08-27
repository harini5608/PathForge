import { GOAL_TARGETS, SKILL_MAP } from "../data/skillGraph.js";

/**
 * Readiness = (skills the learner started with + skills they've since
 * completed as roadmap milestones) / total skills required for the goal.
 * This stays accurate as the learner progresses, not just at onboarding.
 */
export function computeReadiness(profile, completedMilestones) {
  const targets = GOAL_TARGETS[profile.goal] || [];
  const acquired = new Set([...(profile.completedSkills || []), ...completedMilestones]);
  const acquiredTargets = targets.filter((id) => acquired.has(id));
  const remaining = targets.filter((id) => !acquired.has(id));
  const pct = targets.length ? Math.round((acquiredTargets.length / targets.length) * 100) : 0;

  return {
    pct,
    strongAreas: acquiredTargets.map((id) => SKILL_MAP[id].name),
    focusAreas: remaining.slice(0, 4).map((id) => SKILL_MAP[id].name),
    totalTargets: targets.length,
    acquiredCount: acquiredTargets.length,
  };
}

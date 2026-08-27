import { generateRecommendations, TIER_LABEL } from "./recommendationEngine.js";

/**
 * Turns a flat recommendation list into a phased roadmap: Foundation ->
 * Core Skills -> Applied Practice -> Capstone, each phase holding ordered
 * milestones, plus an estimated timeline based on weekly hour budget.
 */
export function generateRoadmap(profile) {
  const recs = generateRecommendations(profile);
  const phases = [1, 2, 3, 4].map((tier) => ({
    tier,
    name: TIER_LABEL[tier],
    milestones: recs
      .filter((r) => r.skill.tier === tier)
      .map((r) => ({
        id: r.skill.id,
        title: r.skill.name,
        domain: r.skill.domain,
        resources: r.resources,
        why: r.why,
        hours: r.resources.reduce((sum, res) => sum + res.hours, 0),
      })),
  })).filter((phase) => phase.milestones.length > 0);

  const totalHours = phases.reduce(
    (sum, p) => sum + p.milestones.reduce((s, m) => s + m.hours, 0),
    0
  );
  const weeklyHours = profile.weeklyHours || 6;
  const estimatedWeeks = Math.max(1, Math.ceil(totalHours / weeklyHours));

  return { phases, totalHours, estimatedWeeks, generatedFor: profile.goal };
}

/** Flat ordered list of every milestone id across phases, for progress math. */
export function flattenMilestoneIds(roadmap) {
  return roadmap.phases.flatMap((p) => p.milestones.map((m) => m.id));
}

import { SKILL_MAP, GOAL_TARGETS } from "../data/skillGraph.js";
import { catalogForSkill } from "../data/courseCatalog.js";

/**
 * Topologically sorts a set of target skill ids respecting prerequisite edges,
 * so a skill never appears before the skills it depends on.
 */
function topoSort(targetIds) {
  const targetSet = new Set(targetIds);
  const visited = new Set();
  const order = [];

  function visit(skillId) {
    if (visited.has(skillId)) return;
    visited.add(skillId);
    const skill = SKILL_MAP[skillId];
    if (!skill) return;
    for (const prereq of skill.prereqs) {
      if (targetSet.has(prereq)) visit(prereq);
    }
    order.push(skillId);
  }

  // Preserve tier order as a tiebreaker for a sensible reading order
  [...targetIds].sort((a, b) => SKILL_MAP[a].tier - SKILL_MAP[b].tier).forEach(visit);
  return order;
}

/**
 * Compares the learner's acquired skills against the target skill set for
 * their stated goal and returns the ordered list of missing skills.
 */
export function computeSkillGap(profile) {
  const targets = GOAL_TARGETS[profile.goal] || [];
  const acquired = new Set(profile.completedSkills || []);
  const missing = targets.filter((id) => !acquired.has(id));
  return topoSort(missing);
}

const TIER_LABEL = {
  1: "Foundation",
  2: "Core Skills",
  3: "Applied Practice",
  4: "Capstone",
};

/**
 * Builds a human-readable rationale for why a given skill/resource was
 * recommended, referencing the learner's goal and any prerequisite chain.
 */
export function explainRecommendation(skillId, profile) {
  const skill = SKILL_MAP[skillId];
  const acquired = new Set(profile.completedSkills || []);
  const readyPrereqs = skill.prereqs.filter((p) => acquired.has(p));
  const pendingPrereqs = skill.prereqs.filter((p) => !acquired.has(p));

  const bits = [];
  bits.push(
    `"${skill.name}" moves you toward your goal of "${profile.goal}" — it's a ${TIER_LABEL[
      skill.tier
    ].toLowerCase()} skill in the ${skill.domain} track.`
  );
  if (readyPrereqs.length) {
    bits.push(
      `You already have ${readyPrereqs.map((p) => SKILL_MAP[p].name).join(" and ")}, which this skill builds directly on.`
    );
  }
  if (pendingPrereqs.length) {
    bits.push(
      `It's sequenced after ${pendingPrereqs.map((p) => SKILL_MAP[p].name).join(" and ")} so the fundamentals land first.`
    );
  }
  if (skill.tier === 4) {
    bits.push("It's the capstone — the milestone that proves the whole path in one shippable artifact.");
  }
  return bits.join(" ");
}

/**
 * Picks the best resource(s) for a skill given the learner's weekly time
 * budget and preferred learning style.
 */
export function pickResourcesForSkill(skillId, profile) {
  const options = catalogForSkill(skillId);
  const course = options.find((o) => o.type === "course");
  const project = options.find((o) => o.type === "project");
  const assessment = options.find((o) => o.type === "assessment");

  const picked = [];
  if (course) picked.push(course);
  if (project && (profile.learningStyle === "Hands-on projects" || SKILL_MAP[skillId].tier >= 3)) {
    picked.push(project);
  }
  if (assessment) picked.push(assessment);
  return picked.length ? picked : options.slice(0, 1);
}

/**
 * Full recommendation list: flat array of { skill, resources, why }.
 */
export function generateRecommendations(profile) {
  if (!profile.goal) return [];
  const gap = computeSkillGap(profile);
  return gap.map((skillId) => ({
    skill: SKILL_MAP[skillId],
    resources: pickResourcesForSkill(skillId, profile),
    why: explainRecommendation(skillId, profile),
  }));
}

export { TIER_LABEL };

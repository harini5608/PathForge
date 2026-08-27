import { SKILL_MAP } from "../data/skillGraph.js";

const XP_PER_HOUR = 10;
const CAPSTONE_BONUS = 75;

function dayKey(iso) {
  return iso.slice(0, 10); // YYYY-MM-DD
}

/** Longest current streak of consecutive calendar days with >=1 completion, ending today or yesterday. */
function computeStreak(log) {
  if (!log.length) return 0;
  const days = [...new Set(log.map((l) => dayKey(l.completedAt)))].sort().reverse();
  const today = dayKey(new Date().toISOString());
  const yesterday = dayKey(new Date(Date.now() - 86400000).toISOString());
  if (days[0] !== today && days[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 0; i < days.length - 1; i++) {
    const cur = new Date(days[i]);
    const next = new Date(days[i + 1]);
    const diffDays = Math.round((cur - next) / 86400000);
    if (diffDays === 1) streak++;
    else break;
  }
  return streak;
}

const BADGE_DEFS = [
  { id: "first-step", name: "First Milestone", icon: "🚀", test: (ctx) => ctx.doneCount >= 1 },
  { id: "foundation", name: "Foundation Cleared", icon: "🧱", test: (ctx) => ctx.tierDone[1] && ctx.tierTotal[1] > 0 && ctx.tierDone[1] === ctx.tierTotal[1] },
  { id: "halfway", name: "Halfway There", icon: "⚡", test: (ctx) => ctx.pct >= 50 },
  { id: "momentum", name: "Momentum (3 in a day)", icon: "🔥", test: (ctx) => ctx.maxPerDay >= 3 },
  { id: "streak-7", name: "7-Day Streak", icon: "📆", test: (ctx) => ctx.streak >= 7 },
  { id: "streak-3", name: "3-Day Streak", icon: "🔆", test: (ctx) => ctx.streak >= 3 },
  { id: "capstone", name: "Capstone Champion", icon: "🏆", test: (ctx) => ctx.capstoneDone },
];

/**
 * Computes XP, streak and unlocked badges from the learner's real completion
 * log. Nothing here is fabricated — every number traces back to an actual
 * milestone completion timestamp and the roadmap's own hour estimates.
 */
export function computeGamification({ roadmap, completedMilestones, milestoneLog }) {
  if (!roadmap) return { xp: 0, streak: 0, badges: [], pct: 0 };

  const allMilestones = roadmap.phases.flatMap((p) => p.milestones.map((m) => ({ ...m, tier: p.tier })));
  const doneSet = new Set(completedMilestones);
  const doneMilestones = allMilestones.filter((m) => doneSet.has(m.id));

  const xp =
    doneMilestones.reduce((sum, m) => sum + m.hours * XP_PER_HOUR, 0) +
    (doneMilestones.some((m) => m.tier === 4) ? CAPSTONE_BONUS : 0);

  const tierTotal = {};
  const tierDone = {};
  allMilestones.forEach((m) => {
    tierTotal[m.tier] = (tierTotal[m.tier] || 0) + 1;
    if (doneSet.has(m.id)) tierDone[m.tier] = (tierDone[m.tier] || 0) + 1;
  });

  const perDay = {};
  milestoneLog.forEach((l) => {
    const k = dayKey(l.completedAt);
    perDay[k] = (perDay[k] || 0) + 1;
  });
  const maxPerDay = Object.values(perDay).reduce((max, v) => Math.max(max, v), 0);

  const pct = allMilestones.length ? Math.round((doneMilestones.length / allMilestones.length) * 100) : 0;
  const streak = computeStreak(milestoneLog);
  const capstoneDone = doneMilestones.some((m) => SKILL_MAP[m.id]?.tier === 4);

  const ctx = { doneCount: doneMilestones.length, tierDone, tierTotal, pct, maxPerDay, streak, capstoneDone };
  const badges = BADGE_DEFS.map((b) => ({ ...b, unlocked: b.test(ctx) }));

  return { xp, streak, badges, pct };
}

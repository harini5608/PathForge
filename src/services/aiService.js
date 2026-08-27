import { SKILL_MAP } from "../data/skillGraph.js";
import { explainRecommendation } from "../engine/recommendationEngine.js";

const API_KEY = import.meta.env.VITE_LLM_API_KEY;
const BASE_URL = import.meta.env.VITE_LLM_BASE_URL || "https://api.openai.com/v1";
const MODEL = import.meta.env.VITE_LLM_MODEL || "gpt-4o-mini";

function buildSystemPrompt(profile, roadmap) {
  const milestoneList = roadmap
    ? roadmap.phases.flatMap((p) => p.milestones.map((m) => `${p.name}: ${m.title}`)).join("; ")
    : "no roadmap generated yet";
  return `You are the PathForge learning assistant. Be concise, warm and specific.
Learner profile: goal="${profile.goal || "not set"}", experience="${profile.experienceLevel || "unknown"}", weekly hours=${profile.weeklyHours || "unknown"}, interests=${(profile.interests || []).join(", ") || "none listed"}.
Their current roadmap milestones in order: ${milestoneList}.
Answer the learner's question using this context. If asked "why" about a specific skill, explain the prerequisite reasoning. Keep answers under 120 words.`;
}

/** Calls a real OpenAI-compatible endpoint if an API key is configured. */
async function callRealLLM(question, profile, roadmap) {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: buildSystemPrompt(profile, roadmap) },
        { role: "user", content: question },
      ],
      max_tokens: 300,
    }),
  });
  if (!res.ok) throw new Error(`LLM request failed: ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "I couldn't generate a response — try rephrasing.";
}

function findMentionedSkill(question) {
  const q = question.toLowerCase();
  return Object.values(SKILL_MAP).find((s) => q.includes(s.name.toLowerCase()));
}

/**
 * Local, offline reasoning engine used whenever no LLM key is configured.
 * Uses intent keyword matching against the learner's actual profile and
 * roadmap so answers stay grounded and specific, not generic filler.
 */
function localAnswer(question, profile, roadmap) {
  const q = question.toLowerCase().trim();

  if (!profile.goal) {
    return "Once you finish onboarding and tell me your goal, I can explain every recommendation and generate your roadmap. Head back to the chat setup to get started.";
  }

  const mentionedSkill = findMentionedSkill(question);
  if (mentionedSkill && (q.includes("why") || q.includes("explain"))) {
    return explainRecommendation(mentionedSkill.id, profile);
  }

  if (q.includes("how long") || q.includes("timeline") || q.includes("weeks")) {
    if (!roadmap) return "Generate your roadmap first and I'll estimate a timeline from your weekly hours.";
    return `At ${profile.weeklyHours || 6} hrs/week, your full path to "${profile.goal}" is about ${roadmap.totalHours} hours of work — roughly ${roadmap.estimatedWeeks} weeks if you stay consistent. The Capstone milestone is the finish line.`;
  }

  if (q.includes("next") || q.includes("what should i do") || q.includes("start with")) {
    if (!roadmap) return "Generate your roadmap first — then I'll point you to milestone one.";
    const first = roadmap.phases[0]?.milestones[0];
    if (!first) return "Your roadmap is empty — you may have already completed every skill for this goal!";
    return `Start with "${first.title}" in the ${roadmap.phases[0].name} phase. It has no unmet prerequisites, so it's ready to go now — budget about ${first.hours} hours.`;
  }

  if (q.includes("harder") || q.includes("easier") || q.includes("change") || q.includes("switch")) {
    return "You can change your goal, weekly hours or learning style anytime from onboarding — I'll instantly regenerate the roadmap around the new target.";
  }

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return `Hey! I'm tracking your path to "${profile.goal}". Ask me why any milestone was recommended, how long the path will take, or what to tackle next.`;
  }

  if (mentionedSkill) {
    return explainRecommendation(mentionedSkill.id, profile);
  }

  return `Good question. Based on your goal ("${profile.goal}") and ${profile.experienceLevel || "current"} experience level, I'd suggest following the roadmap phase-by-phase — each milestone unlocks once its prerequisites are marked complete. Ask me "why" about any specific skill and I'll break down the reasoning.`;
}

/**
 * Public entry point used by the UI. Tries the real LLM if configured,
 * silently falls back to the local engine on any failure so the demo
 * never breaks mid-presentation.
 */
export async function askAssistant(question, { profile, roadmap }) {
  if (API_KEY) {
    try {
      return await callRealLLM(question, profile, roadmap);
    } catch (err) {
      console.warn("Falling back to local reasoning engine:", err.message);
      return localAnswer(question, profile, roadmap);
    }
  }
  // Simulate a small thinking delay for a natural chat feel.
  await new Promise((r) => setTimeout(r, 350 + Math.random() * 350));
  return localAnswer(question, profile, roadmap);
}

export const isUsingRealLLM = Boolean(API_KEY);

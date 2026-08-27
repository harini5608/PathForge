import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, ArrowRight, SkipForward } from "lucide-react";
import ChatBubble from "./ChatBubble.jsx";
import QuickReplies from "./QuickReplies.jsx";
import { useLearner } from "../../context/LearnerContext.jsx";
import { GOAL_TARGETS, SKILL_MAP, SKILLS, DOMAINS } from "../../data/skillGraph.js";

const INTEREST_TAGS = [...DOMAINS, "Building things hands-on", "Solving business problems"];

const GOAL_KEYWORDS = {
  "Become a Machine Learning Engineer": ["machine learning", "ml engineer", "ai engineer", "artificial intelligence"],
  "Break into Data Analytics": ["data analyst", "analytics", "data analysis", "bi "],
  "Become a Full-Stack Web Developer": ["web dev", "full stack", "frontend", "backend", "react", "developer"],
  "Move into Cloud & DevOps Engineering": ["cloud", "devops", "kubernetes", "infrastructure"],
  "Start a Cybersecurity career": ["security", "cyber", "hacking", "pen test"],
  "Design better products (UI/UX)": ["design", "ux", "ui ", "product design"],
};

function matchGoal(freeText) {
  const t = freeText.toLowerCase();
  for (const [goal, keywords] of Object.entries(GOAL_KEYWORDS)) {
    if (keywords.some((k) => t.includes(k))) return goal;
  }
  return null;
}

function domainForGoal(goal) {
  const firstSkill = GOAL_TARGETS[goal]?.[0];
  return firstSkill ? SKILL_MAP[firstSkill].domain : null;
}

export default function ChatWindow() {
  const { profile, updateProfile } = useLearner();
  const navigate = useNavigate();
  const [transcript, setTranscript] = useState([]);
  const [stepId, setStepId] = useState("name");
  const [draft, setDraft] = useState("");
  const [local, setLocal] = useState({}); // buffers answers before committing to context
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [transcript, stepId]);

  function say(from, content) {
    setTranscript((prev) => [...prev, { from, content, key: prev.length }]);
  }

  function advance(nextId, botLine) {
    setStepId(nextId);
    if (botLine) setTimeout(() => say("bot", botLine), 300);
  }

  // --- Step handlers -------------------------------------------------
  function handleName(val) {
    const name = val.trim() || "there";
    say("user", name);
    setLocal((l) => ({ ...l, name }));
    updateProfile({ name });
    advance(
      "goal",
      `Great to meet you, ${name}! What's the big goal you're chasing right now? Pick the closest match below, or just type it in your own words.`
    );
  }

  function handleGoal(val) {
    const raw = Array.isArray(val) ? val[0] : val;
    const goal = GOAL_TARGETS[raw] ? raw : matchGoal(raw);
    say("user", raw);
    if (!goal) {
      say(
        "bot",
        "Hmm, I couldn't match that to one of my tracks yet — try one of the options below, or mention a keyword like \"machine learning\", \"web developer\", \"cloud\", \"security\" or \"UX\"."
      );
      return;
    }
    setLocal((l) => ({ ...l, goal }));
    updateProfile({ goal });
    advance("experience", `Got it — "${goal}". How would you describe where you're starting from?`);
  }

  function handleExperience(vals) {
    const level = vals[0];
    say("user", level);
    updateProfile({ experienceLevel: level });
    advance("interests", "What pulls you in? Pick everything that fits — this helps me weight recommendations.");
  }

  function handleInterests(vals) {
    say("user", vals.join(", "));
    updateProfile({ interests: vals });
    const domain = domainForGoal(local.goal || profile.goal);
    const domainSkills = SKILLS.filter((s) => s.domain === domain);
    setLocal((l) => ({ ...l, domainSkills }));
    advance(
      "completed",
      `Anything here you already feel solid on? Select what you've completed — or skip if you're starting fresh.`
    );
  }

  function handleCompleted(vals) {
    const domain = domainForGoal(local.goal || profile.goal);
    const domainSkills = SKILLS.filter((s) => s.domain === domain);
    const ids = vals.map((name) => domainSkills.find((s) => s.name === name)?.id).filter(Boolean);
    say("user", vals.length ? vals.join(", ") : "Starting fresh — nothing yet");
    updateProfile({ completedSkills: ids });
    advance("hours", "How many hours a week can you realistically commit?");
  }

  function handleHours(vals) {
    const map = { "3 hrs/week": 3, "6 hrs/week": 6, "10 hrs/week": 10, "15+ hrs/week": 15 };
    const val = vals[0];
    say("user", val);
    updateProfile({ weeklyHours: map[val] || 6 });
    advance("style", "Last one — how do you like to learn?");
  }

  function handleStyle(vals) {
    const val = vals[0];
    say("user", val);
    updateProfile({ learningStyle: val, onboarded: true });
    advance("done");
    setTimeout(
      () =>
        say(
          "bot",
          `That's everything I need. I've mapped your skill gaps and built a roadmap toward "${
            local.goal || profile.goal
          }". Ready to see it?`
        ),
      300
    );
  }

  // Kick off the conversation once.
  useEffect(() => {
    say("bot", "Hi! I'm the PathForge intake assistant 👋 What should I call you?");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submitText(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    const val = draft.trim();
    setDraft("");
    if (stepId === "name") handleName(val);
    else if (stepId === "goal") handleGoal(val);
  }

  const domain = domainForGoal(local.goal || profile.goal);
  const domainSkillNames = SKILLS.filter((s) => s.domain === domain).map((s) => s.name);

  return (
    <div className="flex flex-col h-[70vh] max-h-[720px] bg-canvas border border-line rounded-xl2 shadow-card overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
        {transcript.map((m) => (
          <ChatBubble key={m.key} from={m.from}>
            {m.content}
          </ChatBubble>
        ))}

        {stepId === "goal" && (
          <QuickReplies options={Object.keys(GOAL_TARGETS)} onSubmit={handleGoal} />
        )}
        {stepId === "experience" && (
          <QuickReplies
            options={["Complete beginner", "Some exposure", "Intermediate", "Advanced"]}
            onSubmit={handleExperience}
          />
        )}
        {stepId === "interests" && (
          <QuickReplies options={INTEREST_TAGS} multi onSubmit={handleInterests} submitLabel="These fit" />
        )}
        {stepId === "completed" && domain && (
          <div className="pl-11 space-y-2">
            <QuickReplies options={domainSkillNames} multi onSubmit={handleCompleted} submitLabel="That's it" />
            <button
              onClick={() => handleCompleted([])}
              className="flex items-center gap-1.5 text-xs text-ink-muted hover:text-amp-600 pl-1"
            >
              <SkipForward size={13} /> Skip — I'm starting from scratch
            </button>
          </div>
        )}
        {stepId === "hours" && (
          <QuickReplies options={["3 hrs/week", "6 hrs/week", "10 hrs/week", "15+ hrs/week"]} onSubmit={handleHours} />
        )}
        {stepId === "style" && (
          <QuickReplies options={["Structured courses", "Hands-on projects", "Mix of both"]} onSubmit={handleStyle} />
        )}
        {stepId === "done" && (
          <div className="pl-11">
            <button
              onClick={() => navigate("/recommendations")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-amp-gradient shadow-brandGlow hover:opacity-90 transition"
            >
              See my recommendations <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>

      {(stepId === "name" || stepId === "goal") && (
        <form onSubmit={submitText} className="border-t border-line bg-surface p-3 flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={stepId === "name" ? "Type your name..." : "...or describe your goal in your own words"}
            className="flex-1 px-4 py-2.5 rounded-full border border-line bg-canvas text-sm focus:outline-none focus:ring-2 focus:ring-amp-400"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-amp-gradient flex items-center justify-center text-white shrink-0 hover:opacity-90 transition"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </form>
      )}
    </div>
  );
}

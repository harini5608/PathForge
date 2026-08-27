import React from "react";
import { MessageSquare, Route, LineChart } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: MessageSquare,
    title: "Tell PathForge your goal",
    body: "A conversational intake captures your goal, experience level, interests and what you've already completed — in your own words.",
    tag: "Learner profiling",
  },
  {
    n: "02",
    icon: Route,
    title: "Get an explainable roadmap",
    body: "The recommendation engine runs a skill-gap analysis against a prerequisite graph and sequences courses, projects and assessments into phases — with a plain-language reason for every pick.",
    tag: "Recommendation engine",
  },
  {
    n: "03",
    icon: LineChart,
    title: "Track it and ask questions",
    body: "Check milestones off as you go, watch your dashboard update, and ask the AI assistant why anything was recommended or what to do next.",
    tag: "Dashboard + AI assistant",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad py-24">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-14">
          <span className="eyebrow">The Journey</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">
            Three steps to your <span className="text-brand-500">personalized path</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <div key={s.n} className="relative bg-surface border border-line rounded-xl2 shadow-card p-7">
              <span className="font-display text-5xl font-bold text-amp-100 absolute top-5 right-6 select-none">
                {s.n}
              </span>
              <div className="w-11 h-11 rounded-lg bg-amp-gradient flex items-center justify-center mb-5">
                <s.icon size={20} className="text-white" />
              </div>
              <span className="eyebrow">{s.tag}</span>
              <h3 className="font-display font-semibold text-xl mt-2 mb-2 text-ink">{s.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

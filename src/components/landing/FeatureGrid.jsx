import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, UserCircle2, Sparkles, Map, Bot, LayoutDashboard, ArrowUpRight } from "lucide-react";

const FEATURES = [
  {
    icon: MessageCircle,
    title: "Conversational intake",
    body: "Describe your goals in natural language — no dropdown-only forms.",
    to: "/onboarding",
  },
  {
    icon: UserCircle2,
    title: "Learner profiling engine",
    body: "Captures interests, experience level, completed skills and objectives.",
    to: "/onboarding",
  },
  {
    icon: Sparkles,
    title: "Recommendation engine",
    body: "Suggests the exact courses, projects and resources that close your skill gap.",
    to: "/recommendations",
  },
  {
    icon: Map,
    title: "Learning path generator",
    body: "Sequences milestones by prerequisite, from Foundation to Capstone.",
    to: "/roadmap",
  },
  {
    icon: Bot,
    title: "Explainable AI assistant",
    body: "Answers 'why this?' for every recommendation, and 'what's next?' anytime.",
    to: "/assistant",
  },
  {
    icon: LayoutDashboard,
    title: "Progress dashboard",
    body: "Visualizes skill development, milestones hit, and the next recommended action.",
    to: "/dashboard",
  },
];

export default function FeatureGrid() {
  return (
    <section className="section-pad py-24 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-14">
          <span className="eyebrow">What's inside</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">
            Every deliverable, <span className="text-amp-500">built and wired together</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="group bg-surface border border-line rounded-xl2 p-6 shadow-card hover:shadow-pop hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center mb-4">
                  <f.icon size={18} className="text-brand-500" />
                </div>
                <ArrowUpRight size={16} className="text-ink-faint group-hover:text-amp-500 transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-base text-ink mb-1.5">{f.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

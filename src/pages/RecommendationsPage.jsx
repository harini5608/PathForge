import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLearner } from "../context/LearnerContext.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Badge from "../components/ui/Badge.jsx";
import CourseCard from "../components/recommendations/CourseCard.jsx";
import RecommendationExplainer from "../components/recommendations/RecommendationExplainer.jsx";

export default function RecommendationsPage() {
  const { profile, roadmap } = useLearner();

  if (!profile.goal || !roadmap) {
    return (
      <EmptyState
        title="No recommendations yet"
        body="Complete the conversational intake so PathForge can analyze your skill gap and recommend resources."
      />
    );
  }

  const allMilestones = roadmap.phases.flatMap((p) => p.milestones.map((m) => ({ ...m, phase: p.name })));

  return (
    <section className="section-pad py-14">
      <div className="max-w-3xl mx-auto mb-10">
        <span className="eyebrow">Step 2 · Recommendation Engine</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">
          Recommended for <span className="text-brand-500">{profile.goal}</span>
        </h1>
        <p className="text-ink-muted mt-3">
          {allMilestones.length} skill{allMilestones.length !== 1 ? "s" : ""} stand between you and this goal.
          Every pick below is sequenced by prerequisite — nothing appears before what it depends on.
        </p>
      </div>

      {allMilestones.length === 0 ? (
        <div className="max-w-xl mx-auto text-center bg-surface border border-line rounded-xl2 shadow-card p-10">
          <p className="text-ink font-medium">You've already completed every skill mapped to this goal 🎉</p>
          <p className="text-ink-muted text-sm mt-2">Try a different goal from the chat setup to explore a new track.</p>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          {allMilestones.map((m, i) => (
            <div key={m.id} className="bg-surface border border-line rounded-xl2 shadow-card p-6">
              <div className="flex items-center gap-2 flex-wrap mb-3">
                <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <Badge tone="amp">{m.phase}</Badge>
                <Badge tone="neutral">{m.domain}</Badge>
              </div>
              <h3 className="font-display font-semibold text-lg text-ink mb-3">{m.title}</h3>
              <div className="space-y-2">
                {m.resources.map((r) => (
                  <CourseCard key={r.id} resource={r} />
                ))}
              </div>
              <RecommendationExplainer why={m.why} />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto mt-10 flex justify-center">
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-amp-gradient shadow-brandGlow hover:opacity-90 transition"
        >
          View the full roadmap <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

import React from "react";
import { useLearner } from "../context/LearnerContext.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import ProgressRing from "../components/ui/ProgressRing.jsx";
import PathTimeline from "../components/roadmap/PathTimeline.jsx";
import { Clock, Calendar, Target } from "lucide-react";

export default function RoadmapPage() {
  const { profile, roadmap, completedMilestones, toggleMilestone, progress } = useLearner();

  if (!profile.goal || !roadmap) {
    return (
      <EmptyState
        title="No roadmap yet"
        body="Finish the chat setup and PathForge will generate a phased, prerequisite-aware roadmap for you."
      />
    );
  }

  return (
    <section className="section-pad py-14">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_320px] gap-10">
        <div>
          <span className="eyebrow">Step 3 · Learning Path Generator</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 mb-8 text-ink">
            Your roadmap to <span className="text-brand-500">{profile.goal}</span>
          </h1>
          <PathTimeline roadmap={roadmap} completedMilestones={completedMilestones} onToggle={toggleMilestone} />
        </div>

        <aside className="lg:sticky lg:top-24 h-fit space-y-4">
          <div className="bg-surface border border-line rounded-xl2 shadow-card p-6 flex flex-col items-center text-center">
            <ProgressRing pct={progress.pct} sub={`${progress.done}/${progress.total} milestones`} />
            <p className="text-xs text-ink-muted mt-4">Tap any milestone's circle to mark it complete.</p>
          </div>

          <div className="bg-surface border border-line rounded-xl2 shadow-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amp-50 flex items-center justify-center shrink-0">
                <Clock size={16} className="text-amp-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{roadmap.totalHours} hours</p>
                <p className="text-xs text-ink-muted">Total estimated effort</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                <Calendar size={16} className="text-brand-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">~{roadmap.estimatedWeeks} weeks</p>
                <p className="text-xs text-ink-muted">At {profile.weeklyHours} hrs/week</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                <Target size={16} className="text-good" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{roadmap.phases.length} phases</p>
                <p className="text-xs text-ink-muted">Foundation → Capstone</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

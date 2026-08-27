import React from "react";
import { useLearner } from "../context/LearnerContext.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import ProgressRing from "../components/ui/ProgressRing.jsx";
import SkillRadar from "../components/dashboard/SkillRadar.jsx";
import ProgressChart from "../components/dashboard/ProgressChart.jsx";
import NextActions from "../components/dashboard/NextActions.jsx";
import CareerReadiness from "../components/dashboard/CareerReadiness.jsx";
import SkillGapPanel from "../components/dashboard/SkillGapPanel.jsx";
import BadgeShelf from "../components/dashboard/BadgeShelf.jsx";
import Card from "../components/ui/Card.jsx";

export default function DashboardPage() {
  const { profile, roadmap, completedMilestones, progress, gamification, resetAll } = useLearner();

  if (!profile.goal || !roadmap) {
    return (
      <EmptyState
        title="No dashboard data yet"
        body="Complete the chat setup to generate a roadmap — your progress dashboard will populate as you go."
      />
    );
  }

  const doneHours = roadmap.phases
    .flatMap((p) => p.milestones)
    .filter((m) => completedMilestones.includes(m.id))
    .reduce((s, m) => s + m.hours, 0);

  return (
    <section className="section-pad py-14">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-10">
          <div>
            <span className="eyebrow">Step 4 · Progress Dashboard</span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">
              {profile.name ? `${profile.name}'s` : "Your"} progress
            </h1>
            <p className="text-ink-muted mt-2">Goal: {profile.goal}</p>
          </div>
          <button
            onClick={resetAll}
            className="text-xs font-semibold text-ink-muted hover:text-brand-600 border border-line rounded-full px-4 py-2"
          >
            Reset profile
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mb-8">
          <Card className="p-6 flex flex-col items-center justify-center">
            <ProgressRing pct={progress.pct} size={96} sub="overall" />
          </Card>
          <Card className="p-6 flex flex-col justify-center">
            <p className="font-display font-bold text-3xl text-ink">{progress.done}/{progress.total}</p>
            <p className="text-xs text-ink-muted mt-1">Milestones complete</p>
          </Card>
          <Card className="p-6 flex flex-col justify-center">
            <p className="font-display font-bold text-3xl text-ink">{doneHours}h</p>
            <p className="text-xs text-ink-muted mt-1">of {roadmap.totalHours}h logged</p>
          </Card>
          <Card className="p-6 flex flex-col justify-center">
            <p className="font-display font-bold text-3xl text-ink">{roadmap.estimatedWeeks}w</p>
            <p className="text-xs text-ink-muted mt-1">Estimated remaining pace</p>
          </Card>
        </div>

        <div className="mb-8">
          <CareerReadiness profile={profile} completedMilestones={completedMilestones} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="font-display font-semibold text-ink mb-2">Skill development by phase</h3>
            <p className="text-xs text-ink-muted mb-2">How complete each phase of your roadmap is.</p>
            <SkillRadar roadmap={roadmap} completedMilestones={completedMilestones} />
          </Card>
          <Card className="p-6">
            <h3 className="font-display font-semibold text-ink mb-2">Hours logged vs remaining</h3>
            <p className="text-xs text-ink-muted mb-2">Effort completed against total estimated hours.</p>
            <ProgressChart roadmap={roadmap} completedMilestones={completedMilestones} />
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <SkillGapPanel profile={profile} completedMilestones={completedMilestones} />
          <BadgeShelf badges={gamification.badges} />
        </div>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-ink mb-1">Next recommended actions</h3>
          <p className="text-xs text-ink-muted mb-4">
            Milestones with every prerequisite already met — ready to start now.
          </p>
          <NextActions roadmap={roadmap} completedMilestones={completedMilestones} />
        </Card>
      </div>
    </section>
  );
}

import React from "react";
import { useLearner } from "../context/LearnerContext.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import AssistantChat from "../components/assistant/AssistantChat.jsx";

export default function AssistantPage() {
  const { profile } = useLearner();

  if (!profile.goal) {
    return (
      <EmptyState
        title="Assistant needs a profile first"
        body="Once you've set a goal, I can explain every recommendation and answer questions about your roadmap."
      />
    );
  }

  return (
    <section className="section-pad py-14">
      <div className="max-w-2xl mx-auto mb-8 text-center">
        <span className="eyebrow">Step 5 · Explainable AI Assistant</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">Ask PathForge anything</h1>
        <p className="text-ink-muted mt-3">
          Grounded in your actual profile and roadmap — not generic advice.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <AssistantChat />
      </div>
    </section>
  );
}

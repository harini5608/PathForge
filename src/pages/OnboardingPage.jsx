import React from "react";
import ChatWindow from "../components/onboarding/ChatWindow.jsx";

export default function OnboardingPage() {
  return (
    <section className="section-pad py-14">
      <div className="max-w-2xl mx-auto mb-8 text-center">
        <span className="eyebrow">Step 1 · Learner Profiling</span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">Let's build your profile</h1>
        <p className="text-ink-muted mt-3">
          Answer a few questions conversationally — I'll turn this into a skill-gap analysis and a full roadmap.
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <ChatWindow />
      </div>
    </section>
  );
}

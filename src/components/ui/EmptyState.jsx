import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";

export default function EmptyState({ title, body }) {
  return (
    <div className="section-pad py-24">
      <div className="max-w-md mx-auto text-center">
        <div className="w-14 h-14 rounded-2xl bg-amp-gradient mx-auto flex items-center justify-center mb-5 shadow-brandGlow">
          <Compass size={24} className="text-white" />
        </div>
        <h1 className="font-display font-bold text-2xl text-ink mb-2">{title}</h1>
        <p className="text-ink-muted mb-6">{body}</p>
        <Link
          to="/onboarding"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-amp-gradient shadow-brandGlow hover:opacity-90 transition"
        >
          Start the chat setup <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

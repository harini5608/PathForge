import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden section-pad pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div
        className="absolute inset-0 -z-10 bg-amp-gradient-soft"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 0 100%)" }}
      />
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amp-200 bg-white/70 mb-6">
          <Zap size={13} className="text-brand-500" />
          <span className="eyebrow">HCLTech AMPlified · Season 1 · Personalized Learning Recommender</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-ink">
          Describe your goal.
          <br />
          Get a <span className="bg-amp-gradient bg-clip-text text-transparent">skill-gap roadmap.</span>
          <br />
          Rise, one milestone at a time.
        </h1>

        <p className="mt-6 text-lg text-ink-muted max-w-2xl mx-auto">
          PathForge is an AI-powered learning path recommender. Tell it your goal in plain language —
          it profiles you, finds exactly which skills you're missing, and sequences courses, projects
          and assessments into a roadmap it can explain, milestone by milestone.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/onboarding"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-semibold bg-amp-gradient shadow-brandGlow hover:opacity-90 transition"
          >
            Build my learning path
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#how-it-works"
            className="px-6 py-3.5 rounded-full font-semibold text-ink border border-line bg-white hover:bg-canvas transition"
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}

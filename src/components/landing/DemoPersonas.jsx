import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";
import { PERSONAS } from "../../data/personas.js";
import { useLearner } from "../../context/LearnerContext.jsx";

export default function DemoPersonas() {
  const { applyPersona } = useLearner();
  const navigate = useNavigate();

  function load(persona) {
    applyPersona(persona.profile);
    navigate("/dashboard");
  }

  return (
    <section className="section-pad py-20 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <PlayCircle size={16} className="text-amp-500" />
          <span className="eyebrow">Demo mode</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-ink">
          See it working <span className="text-amp-500">right now</span>
        </h2>
        <p className="text-ink-muted max-w-xl mb-10">
          Skip the chat setup — load a preset learner and jump straight to a populated dashboard,
          roadmap and readiness score.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              onClick={() => load(p)}
              className="group text-left bg-surface border border-line rounded-xl2 shadow-card p-6 hover:shadow-pop hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-full bg-amp-gradient flex items-center justify-center text-white font-display font-semibold">
                  {p.name[0]}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wide text-amp-600 bg-amp-50 px-2 py-1 rounded-full">
                  {p.tag}
                </span>
              </div>
              <h3 className="font-display font-semibold text-ink mb-1">{p.name}</h3>
              <p className="text-xs text-ink-muted mb-1">Goal: {p.profile.goal}</p>
              <p className="text-sm text-ink-soft leading-relaxed mb-4">{p.blurb}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amp-600 group-hover:text-amp-700">
                Load this persona <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

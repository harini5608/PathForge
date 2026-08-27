import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const QA = [
  {
    q: "Do I need an API key to run this?",
    a: "No. PathForge ships with a built-in rule-based reasoning engine for recommendations and the AI assistant, so it runs fully offline. Add an OpenAI-compatible key in .env if you want the assistant routed through a real LLM instead.",
  },
  {
    q: "How does the recommendation engine actually work?",
    a: "It compares the skills you've already completed against the target skill set for your stated goal, topologically sorts the missing skills against a prerequisite graph, and maps each one to a course, project or assessment from the catalog.",
  },
  {
    q: "Can the roadmap change if I update my goal?",
    a: "Yes — the roadmap regenerates instantly from your current profile any time you change your goal, weekly hours or learning style in the chat setup.",
  },
  {
    q: "Where is my data stored?",
    a: "Everything lives in your browser's local storage. Nothing is sent to a server unless you configure a real LLM key for the assistant.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section-pad py-24">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <span className="eyebrow">Help · FAQ</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink">Questions? We've got answers.</h2>
        </div>
        <div className="space-y-3">
          {QA.map((item, i) => (
            <div key={item.q} className="bg-surface border border-line rounded-xl2 shadow-card overflow-hidden">
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                aria-expanded={openIdx === i}
              >
                <span className="font-medium text-ink">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-ink-muted transition-transform ${openIdx === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIdx === i && (
                <div className="px-6 pb-5 text-sm text-ink-muted leading-relaxed">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

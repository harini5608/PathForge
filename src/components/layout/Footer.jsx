import React from "react";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-20">
      <div className="section-pad py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-ink-muted text-sm">
          <span className="w-6 h-6 rounded-md bg-amp-gradient flex items-center justify-center">
            <Zap size={12} className="text-white" fill="white" />
          </span>
          <span>
            <span className="font-display font-semibold text-ink">PathForge</span> — built for HCLTech
            AMPlified · Season 1 · Personalized Learning Recommender
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-ink-muted">
          <span>Runs fully offline — no API key required</span>
          <span className="font-mono text-xs px-2 py-1 rounded-full bg-amp-50 text-amp-600">v1.0</span>
        </div>
      </div>
    </footer>
  );
}

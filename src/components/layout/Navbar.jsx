import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Zap, Menu, X, Sun, Moon, Flame } from "lucide-react";
import { useLearner } from "../../context/LearnerContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import TokenPill from "../ui/TokenPill.jsx";

const LINKS = [
  { to: "/onboarding", label: "Chat Setup" },
  { to: "/recommendations", label: "Recommendations" },
  { to: "/roadmap", label: "Roadmap" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/assistant", label: "Assistant" },
];

export default function Navbar() {
  const { progress, gamification } = useLearner();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-line">
      <div className="section-pad flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-lg bg-amp-gradient flex items-center justify-center shadow-brandGlow">
            <Zap size={16} className="text-white" fill="white" />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight">
            Path<span className="text-brand-500">Forge</span>
          </span>
          <span className="hidden sm:inline eyebrow ml-1">AMPlified Edition</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "bg-amp-50 text-amp-600" : "text-ink-muted hover:text-ink hover:bg-canvas"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {gamification.streak > 0 && (
            <span className="flex items-center gap-1 text-xs font-mono font-semibold text-brand-600 bg-brand-50 px-2.5 py-1.5 rounded-full">
              <Flame size={13} /> {gamification.streak}d
            </span>
          )}
          {progress.total > 0 && (
            <span className="text-xs font-mono font-semibold text-xp-500 bg-amber-50 px-2.5 py-1.5 rounded-full">
              {gamification.xp} XP
            </span>
          )}
          <TokenPill pct={progress.pct} />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-muted hover:text-amp-600 hover:border-amp-300 transition-colors"
          >
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <Link
            to="/onboarding"
            className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-amp-gradient shadow-brandGlow hover:opacity-90 transition-opacity"
          >
            {progress.total ? "Continue" : "Get started"}
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink-muted"
          >
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button
            className="p-2 rounded-lg hover:bg-canvas"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden section-pad pb-4 flex flex-col gap-1 border-t border-line bg-surface">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? "bg-amp-50 text-amp-600" : "text-ink-muted"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <TokenPill pct={progress.pct} />
          </div>
        </nav>
      )}
    </header>
  );
}

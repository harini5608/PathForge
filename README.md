# PathForge — AI-Powered Personalized Learning Path Recommender

Built for **HCLTech AMPlified · Season 1 · "Personalized Learning Recommender"**.

PathForge is a React + Vite web app that turns a learner's goal, described in
plain language, into an explainable, prerequisite-aware roadmap of courses,
projects and assessments — with a dashboard to track progress and an AI
assistant to answer "why?" and "what's next?" at any point.

It runs **fully offline out of the box** — no API key, backend or database
required — which makes it trivial to clone, run and demo.

---

## 1. Quick start (VS Code / local)

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Unzip / clone the project, then from its root:
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (defaults to http://localhost:5173)
```

To open it in VS Code: `code .` from the project root, then use the built-in
terminal for the commands above. No environment variables are required to
run the full app.

### Production build

```bash
npm run build      # outputs static files to /dist
npm run preview    # serves the production build locally
```

---

## 2. What's implemented (mapped to the brief)

| Brief requirement | Where it lives |
|---|---|
| Conversational interface, natural language goals | `src/components/onboarding/ChatWindow.jsx` — free-text goal entry is matched against known tracks via keyword heuristics, alongside quick-reply chips |
| Learner profiling engine | `src/context/LearnerContext.jsx` — captures name, goal, experience level, interests, completed skills, weekly hours, learning style; persisted to `localStorage` |
| Recommendation engine | `src/engine/recommendationEngine.js` — skill-gap analysis + topological sort over a prerequisite graph, mapped to catalog resources |
| Learning path generator (prerequisites + milestones) | `src/engine/pathGenerator.js` — groups the sorted skill gap into four phases: Foundation → Core Skills → Applied Practice → Capstone |
| AI assistant that explains recommendations & answers queries | `src/services/aiService.js` + `src/pages/AssistantPage.jsx` — offline reasoning engine by default; optionally routes through a real LLM (see below) |
| Progress dashboard | `src/pages/DashboardPage.jsx` — radar chart per phase, hours-logged bar chart, next-actions list, all via Recharts |

## 3. Architecture

```
src/
  data/            Static domain data: skill graph + prerequisite edges, course/project/assessment catalog
  engine/          Pure functions: skill-gap analysis, resource picking, phase/roadmap generation
  services/        aiService.js — the pluggable "AI" layer (local engine or real LLM)
  context/         LearnerContext — single source of truth for profile + progress, persisted locally
  components/      UI building blocks, grouped by feature (onboarding, recommendations, roadmap, dashboard, assistant, landing, layout, ui)
  pages/           One page per route, composed from the components above
```

**Why a rule-based engine instead of only calling an LLM?** It makes every
recommendation *deterministic and explainable* — the same profile always
produces the same roadmap, and every "why" answer traces back to an actual
prerequisite edge in `skillGraph.js` rather than an LLM guess. This also
means the whole app is fully demoable with zero external dependencies or
API cost, which matters for a hackathon judging pass.

### Optional: route the AI Assistant through a real LLM

Copy `.env.example` to `.env` and fill in a key:

```
VITE_LLM_API_KEY=sk-...
VITE_LLM_BASE_URL=https://api.openai.com/v1
VITE_LLM_MODEL=gpt-4o-mini
```

Works with any OpenAI-compatible chat completions endpoint. If the request
fails for any reason (no key, network, rate limit), the app automatically
falls back to the local reasoning engine — the assistant never breaks mid-demo.

## 4. Design notes

The UI takes its visual language — the magenta/indigo gradient, the
numbered "01/02/03" journey steps, the token-style progress pill, the card
grid — from HCLTech AMPlified's own site, converted to a light theme.
Typography pairs Space Grotesk (display) with Inter (body) and JetBrains
Mono for data/labels.

## 5. Extending it

- Add more tracks: append entries to `SKILLS`, `GOAL_TARGETS` and `CATALOG`
  in `src/data/`.
- Swap the storage layer: `LearnerContext.jsx` is the only place that talks
  to `localStorage` — point it at a real backend/database without touching
  any UI code.
- The recommendation/path-generation logic in `src/engine/` is framework-free
  and unit-testable in isolation.

## 6. Changelog

### Iteration 2 — Premium polish, dark mode, gamification, career readiness
- **Dark mode**: full app-wide light/dark theming via CSS variables (`src/context/ThemeContext.jsx`, `src/index.css`). Toggle lives in the navbar, preference persists in `localStorage`. Light stays the default, polished experience.
- **Gamification**: XP, streaks and 7 achievement badges computed from real completion timestamps (`src/engine/gamification.js`). Badge unlocks and milestone completions surface as toast notifications (`src/context/ToastContext.jsx`, `src/components/ui/ToastStack.jsx`).
- **Career Readiness Score**: a live, recomputing percentage of required skills acquired for the learner's goal, with strong-areas / recommended-focus breakdowns (`src/engine/careerReadiness.js`, dashboard).
- **Skill Gap Analysis panel**: visual ✓ / ⚠ / ○ checklist against the goal's full target skill list, dashboard.
- **Demo personas**: three preset learners (`src/data/personas.js`) loadable from the landing page for instant judge demos, bypassing onboarding.

All existing pages, routes, the recommendation/roadmap engine and the AI assistant are unchanged and fully backward compatible with saved `localStorage` profiles (new fields default safely).

### Planned for future iterations (not yet built)
Per the full platform spec, still outstanding: authentication/sign-in flow, adaptive learning behavior engine, "what-if" career explorer, learning path simulator, burnout detection, smart study planner, weekly AI reflection, study groups/social learning, multi-goal management, resource-discovery filters. These are large, separable features — flag which one you want next and it'll be built as the next increment on this same codebase.

## 7. Known limitations

- Progress and profile data live in the browser's `localStorage` only —
  there's no multi-device sync or login in this build.
- The catalog is illustrative sample data, not a live course marketplace
  integration.

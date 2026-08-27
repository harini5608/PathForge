import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { generateRoadmap, flattenMilestoneIds } from "../engine/pathGenerator.js";
import { computeGamification } from "../engine/gamification.js";
import { useToast } from "./ToastContext.jsx";

const STORAGE_KEY = "pathforge.learner.v1";

const DEFAULT_PROFILE = {
  name: "",
  goal: "",
  experienceLevel: "",
  interests: [],
  completedSkills: [],
  weeklyHours: 6,
  learningStyle: "",
  onboarded: false,
};

const LearnerContext = createContext(null);

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { profile: DEFAULT_PROFILE, completedMilestones: [], milestoneLog: [] };
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PROFILE, ...parsed.profile },
      completedMilestones: parsed.completedMilestones || [],
      milestoneLog: parsed.milestoneLog || [],
    };
  } catch {
    return { profile: DEFAULT_PROFILE, completedMilestones: [], milestoneLog: [] };
  }
}

export function LearnerProvider({ children }) {
  const initial = loadInitial();
  const [profile, setProfileState] = useState(initial.profile);
  const [completedMilestones, setCompletedMilestones] = useState(initial.completedMilestones);
  const [milestoneLog, setMilestoneLog] = useState(initial.milestoneLog);
  const { show } = useToast();
  const prevBadgesRef = useRef(null);

  const roadmap = useMemo(() => (profile.goal ? generateRoadmap(profile) : null), [profile]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profile, completedMilestones, milestoneLog })
    );
  }, [profile, completedMilestones, milestoneLog]);

  function updateProfile(patch) {
    setProfileState((prev) => ({ ...prev, ...patch }));
  }

  function applyPersona(persona) {
    setProfileState({ ...DEFAULT_PROFILE, ...persona, onboarded: true });
    setCompletedMilestones([]);
    setMilestoneLog([]);
  }

  function toggleMilestone(id) {
    const nowDone = !completedMilestones.includes(id);
    setCompletedMilestones((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
    setMilestoneLog((prev) =>
      nowDone ? [...prev, { id, completedAt: new Date().toISOString() }] : prev.filter((l) => l.id !== id)
    );
    if (nowDone) show("Milestone marked complete — nice work!", { tone: "good" });
  }

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    setProfileState(DEFAULT_PROFILE);
    setCompletedMilestones([]);
    setMilestoneLog([]);
  }

  const progress = useMemo(() => {
    if (!roadmap) return { done: 0, total: 0, pct: 0 };
    const total = flattenMilestoneIds(roadmap).length;
    const done = completedMilestones.length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }, [roadmap, completedMilestones]);

  const gamification = useMemo(
    () => computeGamification({ roadmap, completedMilestones, milestoneLog }),
    [roadmap, completedMilestones, milestoneLog]
  );

  // Fire a toast the moment a new badge unlocks, without re-notifying on reload.
  useEffect(() => {
    if (!prevBadgesRef.current) {
      prevBadgesRef.current = gamification.badges;
      return;
    }
    const prevUnlocked = new Set(prevBadgesRef.current.filter((b) => b.unlocked).map((b) => b.id));
    gamification.badges.forEach((b) => {
      if (b.unlocked && !prevUnlocked.has(b.id)) {
        show(`Badge unlocked: ${b.icon} ${b.name}`, { tone: "xp" });
      }
    });
    prevBadgesRef.current = gamification.badges;
  }, [gamification.badges, show]);

  const value = {
    profile,
    updateProfile,
    applyPersona,
    roadmap,
    completedMilestones,
    milestoneLog,
    toggleMilestone,
    progress,
    gamification,
    resetAll,
  };

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error("useLearner must be used within LearnerProvider");
  return ctx;
}

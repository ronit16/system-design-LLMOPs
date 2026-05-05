import { useState, useEffect, useRef } from "react";
import { PHASES } from "../data/phases";

const LS = {
  completed: "rm_completed",
  notes: "rm_notes",
  streak: "rm_streak",
  milestones: "rm_milestones",
  theme: "rm_theme",
  history: "rm_history",
  reviewSchedule: "rm_review",
};

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function computeStreak(streak) {
  const today = new Date().toDateString();
  if (streak.lastActivity === today) return streak;
  const yesterday = new Date(Date.now() - 86_400_000).toDateString();
  if (streak.lastActivity === yesterday)
    return { count: streak.count + 1, lastActivity: today };
  return { count: 1, lastActivity: today };
}

export function useRoadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedSections, setExpandedSections] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState(() => load(LS.theme, "dark"));

  const [completedTopics, setCompletedTopics] = useState(() => load(LS.completed, {}));
  const [notes, setNotes] = useState(() => load(LS.notes, {}));
  const [streak, setStreak] = useState(() => load(LS.streak, { count: 0, lastActivity: null }));
  const [projectMilestones, setProjectMilestones] = useState(() => load(LS.milestones, {}));
  const [completionHistory, setCompletionHistory] = useState(() => load(LS.history, []));
  const [reviewSchedule, setReviewSchedule] = useState(() => load(LS.reviewSchedule, {}));

  // Persist all state slices
  useEffect(() => { localStorage.setItem(LS.completed, JSON.stringify(completedTopics)); }, [completedTopics]);
  useEffect(() => { localStorage.setItem(LS.notes, JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem(LS.streak, JSON.stringify(streak)); }, [streak]);
  useEffect(() => { localStorage.setItem(LS.milestones, JSON.stringify(projectMilestones)); }, [projectMilestones]);
  useEffect(() => { localStorage.setItem(LS.theme, JSON.stringify(theme)); }, [theme]);
  useEffect(() => { localStorage.setItem(LS.history, JSON.stringify(completionHistory)); }, [completionHistory]);
  useEffect(() => { localStorage.setItem(LS.reviewSchedule, JSON.stringify(reviewSchedule)); }, [reviewSchedule]);

  const totalTopics = PHASES.flatMap((p) => p.sections.flatMap((s) => s.topics)).length;
  const doneTopics = Object.values(completedTopics).filter(Boolean).length;
  const progressPct = totalTopics > 0 ? (doneTopics / totalTopics) * 100 : 0;

  // Velocity: topics completed in last 7 days
  const sevenDaysAgo = Date.now() - 7 * 86_400_000;
  const topicsThisWeek = completionHistory.filter((ts) => ts > sevenDaysAgo).length;
  const dailyRate = topicsThisWeek / 7;
  const recommendedDailyRate = totalTopics / (22 * 7);
  const isOnTrack = dailyRate >= recommendedDailyRate * 0.8;
  const remainingTopics = totalTopics - doneTopics;
  const daysToFinish = dailyRate > 0 ? Math.ceil(remainingTopics / dailyRate) : null;
  const projectedFinish = daysToFinish
    ? new Date(Date.now() + daysToFinish * 86_400_000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;

  // How many topics are due for spaced-repetition review
  const now = Date.now();
  const reviewDueCount = Object.values(reviewSchedule).filter(
    (entry) => entry && entry.dueAt <= now
  ).length;

  const toggleSection = (key) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleTopic = (key) => {
    setCompletedTopics((prev) => {
      const nowDone = !prev[key];
      if (nowDone) {
        setCompletionHistory((h) => [...h, Date.now()]);
        setStreak((s) => computeStreak(s));
        // Schedule first review in 3 days
        setReviewSchedule((rs) => ({
          ...rs,
          [key]: { dueAt: Date.now() + 3 * 86_400_000, interval: 3 },
        }));
      }
      return { ...prev, [key]: nowDone };
    });
  };

  const markReviewed = (key) => {
    setReviewSchedule((rs) => {
      const entry = rs[key] || { interval: 3 };
      const newInterval = Math.min(entry.interval * 2, 30);
      return { ...rs, [key]: { dueAt: Date.now() + newInterval * 86_400_000, interval: newInterval } };
    });
  };

  const setNote = (key, text) =>
    setNotes((prev) => ({ ...prev, [key]: text }));

  const toggleMilestone = (milestoneKey) =>
    setProjectMilestones((prev) => ({ ...prev, [milestoneKey]: !prev[milestoneKey] }));

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // Returns true only when every topic in the phase is checked
  const isPhaseComplete = (phaseIndex) => {
    const phase = PHASES[phaseIndex];
    const phaseTopics = phase.sections.flatMap((s) => s.topics);
    return phaseTopics.length > 0 && phaseTopics.every((_, ti) => completedTopics[`${phase.id}-${ti}`]);
  };

  const exportReport = () => {
    const lines = [
      "# System Design × LLMOps — Progress Report",
      `**Generated:** ${new Date().toLocaleDateString()}`,
      `**Streak:** ${streak.count} day${streak.count !== 1 ? "s" : ""}`,
      `**Progress:** ${doneTopics}/${totalTopics} topics (${progressPct.toFixed(0)}%)`,
      "",
    ];
    for (const phase of PHASES) {
      lines.push(`## ${phase.icon} ${phase.title} (${phase.subtitle})`);
      let offset = 0;
      for (const section of phase.sections) {
        lines.push(`\n### ${section.heading}`);
        for (let ti = 0; ti < section.topics.length; ti++) {
          const tKey = `${phase.id}-${offset + ti}`;
          const topic = section.topics[ti];
          const done = completedTopics[tKey];
          lines.push(`- [${done ? "x" : " "}] ${topic.name}`);
          if (notes[tKey]) lines.push(`  > ${notes[tKey]}`);
        }
        offset += section.topics.length;
      }
      lines.push("");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roadmap-progress-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    activePhase, setActivePhase,
    expandedSections,
    completedTopics,
    notes,
    streak,
    projectMilestones,
    reviewSchedule,
    reviewDueCount,
    searchQuery, setSearchQuery,
    theme, toggleTheme,
    totalTopics, doneTopics, progressPct,
    topicsThisWeek, projectedFinish, isOnTrack, dailyRate, recommendedDailyRate,
    toggleSection, toggleTopic, markReviewed,
    setNote, toggleMilestone,
    isPhaseComplete,
    exportReport,
  };
}

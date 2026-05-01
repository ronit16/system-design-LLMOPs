import { useState, useEffect, useRef } from "react";
import { PHASES } from "./data/phases";
import { useRoadmap } from "./hooks/useRoadmap";
import Header from "./components/Header";
import PhaseContent from "./components/PhaseContent";
import CelebrationModal from "./components/CelebrationModal";

export default function App() {
  const roadmap = useRoadmap();
  const {
    activePhase, setActivePhase,
    expandedSections, completedTopics,
    notes, streak, projectMilestones, reviewSchedule,
    searchQuery, setSearchQuery,
    theme, toggleTheme,
    totalTopics, doneTopics, progressPct,
    topicsThisWeek, projectedFinish, isOnTrack, dailyRate, reviewDueCount,
    toggleSection, toggleTopic, markReviewed,
    setNote, toggleMilestone,
    isPhaseComplete, exportReport,
  } = roadmap;

  const [celebration, setCelebration] = useState(null);
  const prevComplete = useRef({});

  const isDark = theme === "dark";
  const bg = isDark ? "#0a0a0f" : "#f0f0f8";
  const fg = isDark ? "#e2e2e8" : "#1a1a2e";

  // Detect phase completion
  useEffect(() => {
    for (let i = 0; i < PHASES.length; i++) {
      if (!prevComplete.current[i] && isPhaseComplete(i)) {
        setCelebration(i);
        break;
      }
    }
    const next = {};
    for (let i = 0; i < PHASES.length; i++) next[i] = isPhaseComplete(i);
    prevComplete.current = next;
  }, [completedTopics]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key >= "1" && e.key <= "4") {
        setActivePhase(parseInt(e.key, 10) - 1);
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        document.getElementById("search-input")?.focus();
      }
      if (e.key === "Escape") {
        setCelebration(null);
        document.getElementById("search-input")?.blur();
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setActivePhase, setSearchQuery]);

  const phase = PHASES[activePhase];

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      color: fg,
      fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
      padding: "24px 16px",
      boxSizing: "border-box",
      transition: "background 0.3s, color 0.3s",
    }}>
      <Header
        activePhase={activePhase}
        setActivePhase={setActivePhase}
        totalTopics={totalTopics}
        doneTopics={doneTopics}
        progressPct={progressPct}
        completedTopics={completedTopics}
        streak={streak}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        topicsThisWeek={topicsThisWeek}
        projectedFinish={projectedFinish}
        isOnTrack={isOnTrack}
        dailyRate={dailyRate}
        reviewDueCount={reviewDueCount}
        exportReport={exportReport}
      />
      <PhaseContent
        phase={phase}
        activePhase={activePhase}
        expandedSections={expandedSections}
        completedTopics={completedTopics}
        notes={notes}
        projectMilestones={projectMilestones}
        reviewSchedule={reviewSchedule}
        searchQuery={searchQuery}
        theme={theme}
        onToggleSection={toggleSection}
        onToggleTopic={toggleTopic}
        onMarkReviewed={markReviewed}
        onSetNote={setNote}
        onToggleMilestone={toggleMilestone}
      />
      {celebration !== null && (
        <CelebrationModal
          phase={PHASES[celebration]}
          doneTopics={doneTopics}
          totalTopics={totalTopics}
          theme={theme}
          onClose={() => setCelebration(null)}
        />
      )}
    </div>
  );
}

import { PHASES } from "./data/phases";
import { useRoadmap } from "./hooks/useRoadmap";
import Header from "./components/Header";
import PhaseContent from "./components/PhaseContent";

export default function App() {
  const {
    activePhase,
    setActivePhase,
    expandedSections,
    completedTopics,
    totalTopics,
    doneTopics,
    progressPct,
    toggleSection,
    toggleTopic,
  } = useRoadmap();

  const phase = PHASES[activePhase];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e2e2e8",
      fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
      padding: "24px 16px",
      boxSizing: "border-box",
    }}>
      <Header
        activePhase={activePhase}
        setActivePhase={setActivePhase}
        totalTopics={totalTopics}
        doneTopics={doneTopics}
        progressPct={progressPct}
        completedTopics={completedTopics}
      />
      <PhaseContent
        phase={phase}
        activePhase={activePhase}
        expandedSections={expandedSections}
        completedTopics={completedTopics}
        onToggleSection={toggleSection}
        onToggleTopic={toggleTopic}
      />
    </div>
  );
}

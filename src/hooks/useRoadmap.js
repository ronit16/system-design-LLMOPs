import { useState } from "react";
import { PHASES } from "../data/phases";

export function useRoadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedSections, setExpandedSections] = useState({});
  const [completedTopics, setCompletedTopics] = useState({});

  const totalTopics = PHASES.flatMap((p) =>
    p.sections.flatMap((s) => s.topics)
  ).length;

  const doneTopics = Object.values(completedTopics).filter(Boolean).length;
  const progressPct = totalTopics > 0 ? (doneTopics / totalTopics) * 100 : 0;

  const toggleSection = (key) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleTopic = (key) =>
    setCompletedTopics((prev) => ({ ...prev, [key]: !prev[key] }));

  return {
    activePhase,
    setActivePhase,
    expandedSections,
    completedTopics,
    totalTopics,
    doneTopics,
    progressPct,
    toggleSection,
    toggleTopic,
  };
}

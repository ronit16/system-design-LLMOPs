import { PHASES } from "../data/phases";
import SectionCard from "./SectionCard";
import ProjectCard from "./ProjectCard";
import Tip from "./Tip";

export default function PhaseContent({ phase, activePhase, expandedSections, completedTopics, onToggleSection, onToggleTopic }) {
  return (
    <div key={phase.id} style={{ maxWidth: 860, margin: "0 auto", animation: "fadeIn 0.35s ease" }}>
      {phase.sections.map((section, si) => {
        const sectionKey = `sec-${phase.id}-${si}`;
        const isOpen = expandedSections[sectionKey] !== false;

        let topicOffset = 0;
        for (let pi = 0; pi < activePhase; pi++) {
          topicOffset += PHASES[pi].sections.flatMap((s) => s.topics).length;
        }
        for (let sj = 0; sj < si; sj++) {
          topicOffset += phase.sections[sj].topics.length;
        }

        return (
          <SectionCard
            key={sectionKey}
            section={section}
            sectionKey={sectionKey}
            phase={phase}
            isOpen={isOpen}
            topicOffset={topicOffset}
            completedTopics={completedTopics}
            onToggleSection={onToggleSection}
            onToggleTopic={onToggleTopic}
          />
        );
      })}

      <div style={{ marginTop: 20, borderTop: `1px solid ${phase.color}20`, paddingTop: 20 }}>
        <div style={{
          fontSize: 10,
          color: phase.color,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 14,
          fontWeight: 600,
        }}>
          ⚡ Hands-On Projects
        </div>
        {phase.projects.map((project, pi) => (
          <ProjectCard key={pi} project={project} color={phase.color} accent={phase.accent} />
        ))}
      </div>

      <Tip color={phase.color} text={phase.tip} />
    </div>
  );
}

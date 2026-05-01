import SectionCard from "./SectionCard";
import ProjectCard from "./ProjectCard";
import Tip from "./Tip";

export default function PhaseContent({
  phase, activePhase,
  expandedSections, completedTopics,
  notes, projectMilestones, reviewSchedule,
  searchQuery, theme,
  onToggleSection, onToggleTopic, onMarkReviewed,
  onSetNote, onToggleMilestone,
}) {
  const isDark = theme === "dark";

  return (
    <div key={phase.id} style={{ maxWidth: 860, margin: "0 auto", animation: "fadeIn 0.35s ease" }}>
      {phase.sections.map((section, si) => {
        const sectionKey = `sec-${phase.id}-${si}`;
        const isOpen = expandedSections[sectionKey] !== false;

        // Topic offset within the phase only (NOT counting previous phases)
        // Keys are ${phase.id}-${localOffset} which are globally unique
        let topicOffset = 0;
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
            notes={notes}
            reviewSchedule={reviewSchedule}
            searchQuery={searchQuery}
            theme={theme}
            onToggleSection={onToggleSection}
            onToggleTopic={onToggleTopic}
            onMarkReviewed={onMarkReviewed}
            onSetNote={onSetNote}
          />
        );
      })}

      <div style={{
        marginTop: 20,
        borderTop: `1px solid ${phase.color}20`,
        paddingTop: 20,
      }}>
        <div style={{
          fontSize: 10,
          color: phase.color,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 14,
          fontWeight: 600,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          ⚡ Hands-On Projects
        </div>
        {phase.projects.map((project, pi) => (
          <ProjectCard
            key={pi}
            project={project}
            color={phase.color}
            accent={phase.accent}
            projectKey={`${phase.id}-${pi}`}
            projectMilestones={projectMilestones}
            onToggleMilestone={onToggleMilestone}
            theme={theme}
          />
        ))}
      </div>

      <Tip color={phase.color} text={phase.tip} theme={theme} />
    </div>
  );
}

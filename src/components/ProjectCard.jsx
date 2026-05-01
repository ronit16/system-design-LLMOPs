export default function ProjectCard({ project, color, accent, projectKey, projectMilestones, onToggleMilestone, theme }) {
  const isDark = theme === "dark";
  const borderColor = isDark ? `${color}18` : `${color}30`;
  const textMuted = isDark ? "#777" : "#999";

  const milestones = project.milestones || [];
  const doneMilestones = milestones.filter((_, mi) => projectMilestones[`${projectKey}-${mi}`]).length;
  const milestonePct = milestones.length > 0 ? (doneMilestones / milestones.length) * 100 : 0;

  return (
    <div style={{
      background: isDark
        ? `linear-gradient(135deg, ${color}08, ${accent}05)`
        : `linear-gradient(135deg, ${color}10, ${accent}08)`,
      border: `1px solid ${borderColor}`,
      borderRadius: 10,
      padding: 18,
      marginBottom: 12,
    }}>
      {/* Project name + milestone progress */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{
          fontSize: 14,
          fontWeight: 600,
          fontFamily: "'Space Grotesk', sans-serif",
          color,
        }}>
          {project.name}
        </div>
        {milestones.length > 0 && (
          <span style={{
            fontSize: 10,
            color: doneMilestones === milestones.length ? color : textMuted,
            fontFamily: "'Space Grotesk', sans-serif",
            whiteSpace: "nowrap",
          }}>
            {doneMilestones}/{milestones.length} milestones
          </span>
        )}
      </div>

      <p style={{ fontSize: 12.5, color: isDark ? "#999" : "#666", lineHeight: 1.65, margin: "0 0 12px" }}>
        {project.desc}
      </p>

      {/* Milestone progress bar */}
      {milestones.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{
            height: 3,
            background: isDark ? "#1a1a24" : "#e0e0ea",
            borderRadius: 2,
            overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${milestonePct}%`,
              background: color,
              borderRadius: 2,
              transition: "width 0.4s ease",
            }} />
          </div>
        </div>
      )}

      {/* Milestone checklist */}
      {milestones.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          {milestones.map((milestone, mi) => {
            const mKey = `${projectKey}-${mi}`;
            const done = projectMilestones[mKey];
            return (
              <div
                key={mi}
                onClick={() => onToggleMilestone(mKey)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  padding: "5px 0",
                  cursor: "pointer",
                  borderBottom: mi < milestones.length - 1 ? `1px solid ${isDark ? "#1a1a24" : "#ebebf5"}` : "none",
                }}
              >
                <span style={{
                  width: 15,
                  height: 15,
                  borderRadius: 3,
                  flexShrink: 0,
                  marginTop: 1,
                  border: `1.5px solid ${done ? color : (isDark ? "#333" : "#ccc")}`,
                  background: done ? `${color}25` : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  color,
                  transition: "all 0.2s",
                }}>
                  {done ? "✓" : ""}
                </span>
                <span style={{
                  fontSize: 11.5,
                  color: done ? (isDark ? "#555" : "#bbb") : (isDark ? "#999" : "#555"),
                  textDecoration: done ? "line-through" : "none",
                  lineHeight: 1.5,
                  fontFamily: "'Space Grotesk', sans-serif",
                }}>
                  {milestone}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Skill tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {project.skills.map((skill, i) => (
          <span key={i} style={{
            fontSize: 10,
            color,
            letterSpacing: 0.5,
            background: `${color}12`,
            border: `1px solid ${color}25`,
            borderRadius: 4,
            padding: "3px 8px",
          }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

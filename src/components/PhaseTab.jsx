export default function PhaseTab({ phase, index, isActive, completedTopics, onClick }) {
  const phaseTopics = phase.sections.flatMap((s) => s.topics);
  const phaseDone = phaseTopics.filter((_, ti) =>
    completedTopics[`${phase.id}-${ti}`]
  ).length;

  return (
    <button
      onClick={() => onClick(index)}
      style={{
        padding: "12px 8px",
        background: isActive ? `${phase.color}10` : "#12121a",
        border: `1px solid ${isActive ? `${phase.color}40` : "#1e1e2a"}`,
        borderRadius: 8,
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {isActive && (
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: phase.color,
        }} />
      )}
      <div style={{ fontSize: 16, marginBottom: 4 }}>{phase.icon}</div>
      <div style={{
        fontSize: 12,
        fontWeight: 600,
        color: isActive ? phase.color : "#888",
        fontFamily: "'Space Grotesk', sans-serif",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}>
        {phase.title}
      </div>
      <div style={{ fontSize: 10, color: "#555", marginTop: 2 }}>{phase.subtitle}</div>
      {phaseTopics.length > 0 && (
        <div style={{
          fontSize: 9,
          color: "#444",
          marginTop: 6,
          fontVariantNumeric: "tabular-nums",
        }}>
          {phaseDone}/{phaseTopics.length} done
        </div>
      )}
    </button>
  );
}

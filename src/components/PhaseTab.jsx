export default function PhaseTab({ phase, index, isActive, completedTopics, onClick, theme }) {
  const isDark = theme === "dark";
  const bg = isActive
    ? `${phase.color}10`
    : (isDark ? "#12121a" : "#ffffff");
  const border = isActive ? `${phase.color}40` : (isDark ? "#1e1e2a" : "#e0e0ea");
  const titleColor = isActive ? phase.color : (isDark ? "#888" : "#999");
  const subtitleColor = isDark ? "#555" : "#aaa";
  const doneColor = isDark ? "#444" : "#ccc";

  const phaseTopics = phase.sections.flatMap((s) => s.topics);
  const phaseDone = phaseTopics.filter((_, ti) => completedTopics[`${phase.id}-${ti}`]).length;

  return (
    <button
      onClick={() => onClick(index)}
      className="phase-tab"
      style={{
        padding: "12px 8px",
        background: bg,
        border: `1px solid ${border}`,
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
        color: titleColor,
        fontFamily: "'Space Grotesk', sans-serif",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}>
        {phase.title}
      </div>
      <div style={{ fontSize: 10, color: subtitleColor, marginTop: 2, fontFamily: "'Space Grotesk', sans-serif" }}>
        {phase.subtitle}
      </div>
      {phaseTopics.length > 0 && (
        <div style={{ fontSize: 9, color: doneColor, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>
          {phaseDone}/{phaseTopics.length} done
        </div>
      )}
    </button>
  );
}

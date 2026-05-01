import { TYPE_ICONS } from "../data/constants";

export default function SectionCard({
  section,
  sectionKey,
  phase,
  isOpen,
  topicOffset,
  completedTopics,
  onToggleSection,
  onToggleTopic,
}) {
  return (
    <div style={{
      background: "#12121a",
      border: "1px solid #1e1e2a",
      borderRadius: 10,
      marginBottom: 12,
      overflow: "hidden",
    }}>
      <button
        onClick={() => onToggleSection(sectionKey)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "16px 18px",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#e2e2e8",
          textAlign: "left",
        }}
      >
        <span style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: phase.color,
          boxShadow: `0 0 8px ${phase.color}50`,
          flexShrink: 0,
        }} />
        <span style={{
          flex: 1,
          fontSize: 14,
          fontWeight: 600,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          {section.heading}
        </span>
        <span style={{
          fontSize: 10,
          color: "#555",
          transform: isOpen ? "rotate(90deg)" : "rotate(0)",
          transition: "transform 0.2s",
        }}>▶</span>
      </button>

      {isOpen && (
        <div style={{ padding: "0 18px 18px" }}>
          <div style={{ marginBottom: 16 }}>
            {section.topics.map((topic, ti) => {
              const tKey = `${phase.id}-${topicOffset + ti}`;
              const done = completedTopics[tKey];
              return (
                <div
                  key={ti}
                  onClick={() => onToggleTopic(tKey)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    padding: "8px 0",
                    borderBottom: ti < section.topics.length - 1 ? "1px solid #1a1a24" : "none",
                    cursor: "pointer",
                    transition: "opacity 0.2s",
                    opacity: done ? 0.45 : 1,
                  }}
                >
                  <span style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    flexShrink: 0,
                    marginTop: 1,
                    border: `1.5px solid ${done ? phase.color : "#333"}`,
                    background: done ? `${phase.color}20` : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    color: phase.color,
                    transition: "all 0.2s",
                  }}>
                    {done ? "✓" : ""}
                  </span>
                  <span style={{
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    color: done ? "#555" : "#bbb",
                    textDecoration: done ? "line-through" : "none",
                  }}>
                    {topic}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ background: "#0d0d14", borderRadius: 8, padding: 14 }}>
            <div style={{
              fontSize: 10,
              color: "#555",
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
            }}>
              Resources
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {section.resources.map((r, ri) => (
                <div key={ri} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 12,
                  color: "#999",
                }}>
                  <span>{TYPE_ICONS[r.type] || "📎"}</span>
                  <span>{r.name}</span>
                  <span style={{
                    fontSize: 9,
                    color: "#444",
                    marginLeft: "auto",
                    border: "1px solid #222",
                    borderRadius: 4,
                    padding: "2px 6px",
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}>{r.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

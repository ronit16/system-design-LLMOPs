export default function CelebrationModal({ phase, doneTopics, totalTopics, theme, onClose }) {
  const isDark = theme === "dark";
  const overlayBg = isDark ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.6)";
  const cardBg = isDark ? "#12121a" : "#ffffff";
  const textMuted = isDark ? "#777" : "#999";

  const shareText = `🎉 Just completed the "${phase.title}" phase of the System Design × LLMOps roadmap! (${doneTopics}/${totalTopics} topics total)`;

  const copyShare = () => {
    navigator.clipboard?.writeText(shareText);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: overlayBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: cardBg,
          border: `1px solid ${phase.color}40`,
          borderRadius: 16,
          padding: "40px 32px",
          maxWidth: 420,
          width: "100%",
          textAlign: "center",
          boxShadow: `0 0 60px ${phase.color}20`,
          animation: "fadeIn 0.3s ease",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
        <div style={{
          fontSize: 11,
          color: phase.color,
          letterSpacing: 3,
          textTransform: "uppercase",
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: 8,
        }}>
          Phase Complete
        </div>
        <h2 style={{
          fontSize: 24,
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          color: phase.color,
          margin: "0 0 8px",
        }}>
          {phase.icon} {phase.title}
        </h2>
        <p style={{
          fontSize: 13,
          color: textMuted,
          fontFamily: "'Space Grotesk', sans-serif",
          margin: "0 0 24px",
          lineHeight: 1.6,
        }}>
          You've completed all topics in the <strong style={{ color: isDark ? "#ccc" : "#333" }}>{phase.title}</strong> phase!
          {" "}Keep the momentum going — you're at {doneTopics}/{totalTopics} topics overall.
        </p>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={copyShare}
            style={{
              background: `${phase.color}15`,
              border: `1px solid ${phase.color}40`,
              borderRadius: 8,
              padding: "10px 20px",
              fontSize: 13,
              color: phase.color,
              cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              transition: "all 0.2s",
            }}
          >
            📋 Copy Progress
          </button>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: `1px solid ${isDark ? "#2a2a3a" : "#d0d0e0"}`,
              borderRadius: 8,
              padding: "10px 20px",
              fontSize: 13,
              color: textMuted,
              cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
              transition: "all 0.2s",
            }}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}

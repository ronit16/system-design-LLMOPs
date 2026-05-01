import { PHASES } from "../data/phases";
import PhaseTab from "./PhaseTab";

export default function Header({ activePhase, setActivePhase, totalTopics, doneTopics, progressPct, completedTopics }) {
  return (
    <div style={{ maxWidth: 860, margin: "0 auto 28px" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 4,
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <span style={{ fontSize: 11, color: "#555", letterSpacing: 3, textTransform: "uppercase" }}>roadmap</span>
        <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #333, transparent)" }} />
      </div>

      <h1 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "clamp(22px, 4vw, 32px)",
        fontWeight: 700,
        margin: "0 0 6px",
        background: `linear-gradient(135deg, ${PHASES[0].color}, ${PHASES[2].color}, ${PHASES[3].color})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        lineHeight: 1.2,
      }}>
        System Design × LLMOps
      </h1>

      <p style={{
        fontSize: 13,
        color: "#777",
        margin: "0 0 20px",
        lineHeight: 1.5,
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        Beginner → Advanced · 22 Weeks · {totalTopics} Topics · 8 Projects
      </p>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#555", marginBottom: 6 }}>
          <span>PROGRESS</span>
          <span>{doneTopics}/{totalTopics} topics · {progressPct.toFixed(0)}%</span>
        </div>
        <div style={{ height: 4, background: "#1a1a24", borderRadius: 2, overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${PHASES[0].color}, ${PHASES[activePhase].color})`,
            borderRadius: 2,
            transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {PHASES.map((phase, i) => (
          <PhaseTab
            key={phase.id}
            phase={phase}
            index={i}
            isActive={i === activePhase}
            completedTopics={completedTopics}
            onClick={setActivePhase}
          />
        ))}
      </div>
    </div>
  );
}

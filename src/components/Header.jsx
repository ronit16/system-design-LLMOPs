import { PHASES } from "../data/phases";
import PhaseTab from "./PhaseTab";

export default function Header({
  activePhase, setActivePhase, totalTopics, doneTopics, progressPct,
  completedTopics, streak, searchQuery, setSearchQuery, theme, toggleTheme,
  topicsThisWeek, projectedFinish, isOnTrack, reviewDueCount, exportReport,
}) {
  const isDark = theme === "dark";
  const borderColor = isDark ? "#1e1e2a" : "#d0d0e0";
  const textMuted = isDark ? "#666" : "#888";
  const inputBg = isDark ? "#0d0d14" : "#ffffff";
  const inputColor = isDark ? "#e2e2e8" : "#1a1a2e";
  const cardBg = isDark ? "#12121a" : "#ffffff";

  return (
    <div style={{ maxWidth: 860, margin: "0 auto 28px" }}>

      {/* Top bar: label + streak + controls */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
        flexWrap: "wrap",
        gap: 8,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            fontSize: 11,
            color: textMuted,
            letterSpacing: 3,
            textTransform: "uppercase",
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            roadmap
          </span>
          <span style={{ height: 1, width: 50, background: "linear-gradient(90deg, #333, transparent)" }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {streak.count > 0 && (
            <span style={{
              fontSize: 12,
              color: "#fb923c",
              fontFamily: "'Space Grotesk', sans-serif",
              background: "#fb923c10",
              border: "1px solid #fb923c30",
              borderRadius: 20,
              padding: "3px 10px",
            }}>
              🔥 {streak.count}-day streak
            </span>
          )}
          {reviewDueCount > 0 && (
            <span style={{
              fontSize: 11,
              color: "#a78bfa",
              background: "#a78bfa10",
              border: "1px solid #a78bfa30",
              borderRadius: 20,
              padding: "3px 10px",
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              📅 {reviewDueCount} due for review
            </span>
          )}
          {/* Export button */}
          <button
            onClick={exportReport}
            title="Export progress as Markdown"
            style={{
              background: "none",
              border: `1px solid ${borderColor}`,
              borderRadius: 6,
              cursor: "pointer",
              padding: "4px 10px",
              fontSize: 11,
              color: textMuted,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: 0.5,
              transition: "all 0.2s",
            }}
          >
            ↓ Export
          </button>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            style={{
              background: "none",
              border: `1px solid ${borderColor}`,
              borderRadius: 6,
              cursor: "pointer",
              padding: "4px 10px",
              fontSize: 13,
              transition: "all 0.2s",
            }}
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {/* Title */}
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

      {/* Subtitle + velocity badge */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
        margin: "0 0 16px",
      }}>
        <p style={{
          fontSize: 13,
          color: textMuted,
          margin: 0,
          lineHeight: 1.5,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          Beginner → Advanced · 22 Weeks · {totalTopics} Topics · 8 Projects
        </p>
        {topicsThisWeek > 0 && (
          <div style={{
            fontSize: 11,
            color: isOnTrack ? "#2dd4bf" : "#f472b6",
            background: isOnTrack ? "#2dd4bf10" : "#f472b610",
            border: `1px solid ${isOnTrack ? "#2dd4bf30" : "#f472b630"}`,
            borderRadius: 20,
            padding: "3px 10px",
            fontFamily: "'Space Grotesk', sans-serif",
            whiteSpace: "nowrap",
          }}>
            {isOnTrack ? "✓ On track" : "⚠ Behind pace"}
            {" · "}{topicsThisWeek} topics this week
            {projectedFinish && ` · Done ~${projectedFinish}`}
          </div>
        )}
      </div>

      {/* Search bar */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <span style={{
          position: "absolute",
          left: 12,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 14,
          color: textMuted,
          pointerEvents: "none",
          userSelect: "none",
        }}>
          🔍
        </span>
        <input
          id="search-input"
          type="text"
          placeholder="Search topics… (press / to focus)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: "100%",
            background: inputBg,
            border: `1px solid ${borderColor}`,
            borderRadius: 8,
            padding: "10px 36px",
            fontSize: 13,
            color: inputColor,
            outline: "none",
            boxSizing: "border-box",
            fontFamily: "'JetBrains Mono', monospace",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => { e.target.style.borderColor = PHASES[activePhase].color; }}
          onBlur={(e) => { e.target.style.borderColor = borderColor; }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              color: textMuted,
              padding: 4,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 20 }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: textMuted,
          marginBottom: 6,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: 1,
        }}>
          <span>PROGRESS</span>
          <span>{doneTopics}/{totalTopics} topics · {progressPct.toFixed(0)}%</span>
        </div>
        <div style={{
          height: 4,
          background: isDark ? "#1a1a24" : "#e0e0ea",
          borderRadius: 2,
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${PHASES[0].color}, ${PHASES[activePhase].color})`,
            borderRadius: 2,
            transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      {/* Keyboard hint */}
      <div style={{
        fontSize: 10,
        color: textMuted,
        marginBottom: 12,
        fontFamily: "'Space Grotesk', sans-serif",
        opacity: 0.6,
      }}>
        Shortcuts: <kbd style={{ background: isDark ? "#1e1e2a" : "#e8e8f0", borderRadius: 3, padding: "1px 5px" }}>1–4</kbd> switch phase &nbsp;
        <kbd style={{ background: isDark ? "#1e1e2a" : "#e8e8f0", borderRadius: 3, padding: "1px 5px" }}>/</kbd> search &nbsp;
        <kbd style={{ background: isDark ? "#1e1e2a" : "#e8e8f0", borderRadius: 3, padding: "1px 5px" }}>Esc</kbd> clear
      </div>

      {/* Phase tabs */}
      <div className="phase-tabs-grid">
        {PHASES.map((phase, i) => (
          <PhaseTab
            key={phase.id}
            phase={phase}
            index={i}
            isActive={i === activePhase}
            completedTopics={completedTopics}
            onClick={setActivePhase}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
}

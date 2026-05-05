import { useState } from "react";
import { TYPE_ICONS } from "../data/constants";

const DIFFICULTY_COLOR = {
  beginner: "#2dd4bf",
  intermediate: "#fb923c",
  advanced: "#f472b6",
};

export default function SectionCard({
  section,
  sectionKey,
  phase,
  isOpen,
  topicOffset,
  completedTopics,
  notes,
  reviewSchedule,
  searchQuery,
  theme,
  onToggleSection,
  onToggleTopic,
  onMarkReviewed,
  onSetNote,
}) {
  const [expandedNotes, setExpandedNotes] = useState({});
  const [expandedCode, setExpandedCode] = useState({});

  const isDark = theme === "dark";
  const cardBg = isDark ? "#12121a" : "#ffffff";
  const sectionBorder = isDark ? "#1e1e2a" : "#e0e0ea";
  const topicBorder = isDark ? "#1a1a24" : "#ebebf5";
  const resourceBg = isDark ? "#0d0d14" : "#f5f5fc";
  const textMuted = isDark ? "#666" : "#999";
  const textBody = isDark ? "#bbb" : "#444";
  const codeBlockBg = isDark ? "#090910" : "#f0f0f8";
  const codeBlockColor = isDark ? "#a8e6cf" : "#1a5c3a";

  const q = searchQuery.toLowerCase();
  const sectionHoursTotal = section.topics.reduce((sum, t) => sum + (t.estimatedHours || 0), 0);
  const sectionDone = section.topics.filter((_, ti) => completedTopics[`${phase.id}-${topicOffset + ti}`]).length;

  const now = Date.now();

  const toggleNote = (key) =>
    setExpandedNotes((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCode = (key) =>
    setExpandedCode((prev) => ({ ...prev, [key]: !prev[key] }));

  // Highlight matching text in search
  const highlight = (text) => {
    if (!q || !text.toLowerCase().includes(q)) return text;
    const idx = text.toLowerCase().indexOf(q);
    return (
      <>
        {text.slice(0, idx)}
        <mark style={{ background: `${phase.color}50`, color: "inherit", borderRadius: 2 }}>
          {text.slice(idx, idx + q.length)}
        </mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div style={{
      background: cardBg,
      border: `1px solid ${sectionBorder}`,
      borderRadius: 10,
      marginBottom: 12,
      overflow: "hidden",
    }}>
      {/* Section header */}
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
          color: isDark ? "#e2e2e8" : "#1a1a2e",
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
        {/* Hours + done count */}
        <span style={{ fontSize: 10, color: textMuted, fontFamily: "'Space Grotesk', sans-serif", whiteSpace: "nowrap" }}>
          {sectionDone}/{section.topics.length}
          {sectionHoursTotal > 0 && ` · ~${sectionHoursTotal}h`}
        </span>
        <span style={{
          fontSize: 10,
          color: textMuted,
          transform: isOpen ? "rotate(90deg)" : "rotate(0)",
          transition: "transform 0.2s",
          marginLeft: 4,
        }}>
          ▶
        </span>
      </button>

      {isOpen && (
        <div style={{ padding: "0 18px 18px" }}>
          {/* Topics */}
          <div style={{ marginBottom: 16 }}>
            {section.topics.map((topic, ti) => {
              const tKey = `${phase.id}-${topicOffset + ti}`;
              const done = completedTopics[tKey];
              const noteText = notes[tKey] || "";
              const isNoteOpen = expandedNotes[tKey];
              const isCodeOpen = expandedCode[tKey];
              const reviewEntry = reviewSchedule[tKey];
              const isDueForReview = done && reviewEntry && reviewEntry.dueAt <= now;
              const hasCode = !!topic.codeSnippet;

              // Search filter: hide if query doesn't match
              if (q && !topic.name.toLowerCase().includes(q) && !topic.description?.toLowerCase().includes(q)) {
                return null;
              }

              return (
                <div key={ti} style={{
                  borderBottom: ti < section.topics.length - 1 ? `1px solid ${topicBorder}` : "none",
                  paddingBottom: 10,
                  marginBottom: 10,
                }}>
                  {/* Topic row */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    {/* Checkbox */}
                    <span
                      onClick={() => onToggleTopic(tKey)}
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 4,
                        flexShrink: 0,
                        marginTop: 2,
                        border: `1.5px solid ${done ? phase.color : (isDark ? "#333" : "#ccc")}`,
                        background: done ? `${phase.color}20` : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        color: phase.color,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {done ? "✓" : ""}
                    </span>

                    {/* Topic name + description */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 12.5,
                        lineHeight: 1.5,
                        color: done ? (isDark ? "#555" : "#aaa") : (isDark ? "#bbb" : "#333"),
                        textDecoration: done ? "line-through" : "none",
                        cursor: "pointer",
                        opacity: done ? 0.6 : 1,
                      }}
                        onClick={() => onToggleTopic(tKey)}
                      >
                        {highlight(topic.name)}
                      </div>
                      {topic.description && (
                        <div style={{
                          fontSize: 11,
                          color: textMuted,
                          lineHeight: 1.55,
                          marginTop: 3,
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}>
                          {highlight(topic.description)}
                        </div>
                      )}
                      {topic.estimatedHours && (
                        <div style={{
                          fontSize: 10,
                          color: `${phase.color}99`,
                          marginTop: 3,
                          fontFamily: "'Space Grotesk', sans-serif",
                        }}>
                          ~{topic.estimatedHours}h
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: "flex", gap: 4, flexShrink: 0, marginTop: 1 }}>
                      {isDueForReview && (
                        <button
                          onClick={() => onMarkReviewed(tKey)}
                          title="Mark as reviewed (spaced repetition)"
                          style={{
                            background: "#a78bfa15",
                            border: "1px solid #a78bfa40",
                            borderRadius: 4,
                            padding: "2px 7px",
                            fontSize: 10,
                            color: "#a78bfa",
                            cursor: "pointer",
                            fontFamily: "'Space Grotesk', sans-serif",
                            whiteSpace: "nowrap",
                          }}
                        >
                          📅 Review
                        </button>
                      )}
                      {hasCode && (
                        <button
                          onClick={() => toggleCode(tKey)}
                          title="Toggle code snippet"
                          style={{
                            background: isCodeOpen ? `${phase.color}15` : "none",
                            border: `1px solid ${isCodeOpen ? phase.color + "40" : (isDark ? "#2a2a3a" : "#d0d0e0")}`,
                            borderRadius: 4,
                            padding: "2px 7px",
                            fontSize: 10,
                            color: isCodeOpen ? phase.color : textMuted,
                            cursor: "pointer",
                          }}
                        >
                          {"</>"}
                        </button>
                      )}
                      <button
                        onClick={() => toggleNote(tKey)}
                        title="Toggle notes"
                        style={{
                          background: (isNoteOpen || noteText) ? `${phase.color}15` : "none",
                          border: `1px solid ${(isNoteOpen || noteText) ? phase.color + "40" : (isDark ? "#2a2a3a" : "#d0d0e0")}`,
                          borderRadius: 4,
                          padding: "2px 7px",
                          fontSize: 10,
                          color: (isNoteOpen || noteText) ? phase.color : textMuted,
                          cursor: "pointer",
                        }}
                      >
                        ✏
                      </button>
                    </div>
                  </div>

                  {/* Code snippet */}
                  {isCodeOpen && topic.codeSnippet && (
                    <div style={{ marginTop: 10, marginLeft: 28 }}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        background: isDark ? "#111118" : "#e8e8f0",
                        borderRadius: "6px 6px 0 0",
                        padding: "5px 12px",
                      }}>
                        <span style={{ fontSize: 10, color: textMuted, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: 1 }}>
                          {topic.codeSnippet.language.toUpperCase()}
                        </span>
                        <button
                          onClick={() => navigator.clipboard?.writeText(topic.codeSnippet.code)}
                          style={{ background: "none", border: "none", cursor: "pointer", fontSize: 10, color: textMuted, padding: 0 }}
                          title="Copy to clipboard"
                        >
                          copy
                        </button>
                      </div>
                      <pre style={{
                        background: codeBlockBg,
                        borderRadius: "0 0 6px 6px",
                        padding: "12px 14px",
                        fontSize: 11,
                        lineHeight: 1.6,
                        color: codeBlockColor,
                        margin: 0,
                        overflowX: "auto",
                        fontFamily: "'JetBrains Mono', monospace",
                        border: `1px solid ${isDark ? "#1a1a28" : "#d8d8e8"}`,
                        borderTop: "none",
                      }}>
                        <code>{topic.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Notes textarea */}
                  {isNoteOpen && (
                    <div style={{ marginTop: 8, marginLeft: 28 }}>
                      <textarea
                        placeholder="Add your notes here..."
                        value={noteText}
                        onChange={(e) => onSetNote(tKey, e.target.value)}
                        rows={3}
                        style={{
                          width: "100%",
                          background: isDark ? "#0d0d14" : "#f8f8ff",
                          border: `1px solid ${phase.color}30`,
                          borderRadius: 6,
                          padding: "8px 10px",
                          fontSize: 11.5,
                          color: isDark ? "#ccc" : "#333",
                          fontFamily: "'JetBrains Mono', monospace",
                          resize: "vertical",
                          outline: "none",
                          boxSizing: "border-box",
                          lineHeight: 1.55,
                        }}
                        onFocus={(e) => { e.target.style.borderColor = phase.color + "80"; }}
                        onBlur={(e) => { e.target.style.borderColor = phase.color + "30"; }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Resources */}
          <div style={{ background: resourceBg, borderRadius: 8, padding: 14 }}>
            <div style={{
              fontSize: 10,
              color: textMuted,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 10,
              fontFamily: "'Space Grotesk', sans-serif",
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
                }}>
                  <span style={{ flexShrink: 0 }}>{TYPE_ICONS[r.type] || "📎"}</span>
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: isDark ? "#aaa" : "#555",
                        textDecoration: "none",
                        flex: 1,
                        minWidth: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        transition: "color 0.15s",
                      }}
                      onMouseOver={(e) => { e.target.style.color = phase.color; }}
                      onMouseOut={(e) => { e.target.style.color = isDark ? "#aaa" : "#555"; }}
                    >
                      {r.name}
                    </a>
                  ) : (
                    <span style={{ color: isDark ? "#999" : "#666", flex: 1 }}>{r.name}</span>
                  )}
                  <div style={{ display: "flex", gap: 4, flexShrink: 0, marginLeft: "auto" }}>
                    {r.difficulty && (
                      <span style={{
                        fontSize: 9,
                        color: DIFFICULTY_COLOR[r.difficulty] || "#888",
                        background: `${DIFFICULTY_COLOR[r.difficulty]}15`,
                        border: `1px solid ${DIFFICULTY_COLOR[r.difficulty]}30`,
                        borderRadius: 4,
                        padding: "2px 6px",
                        textTransform: "uppercase",
                        letterSpacing: 0.5,
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}>
                        {r.difficulty}
                      </span>
                    )}
                    <span style={{
                      fontSize: 9,
                      color: "#444",
                      border: `1px solid ${isDark ? "#222" : "#ddd"}`,
                      borderRadius: 4,
                      padding: "2px 6px",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>
                      {r.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

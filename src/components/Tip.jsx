export default function Tip({ color, text, theme }) {
  const isDark = theme === "dark";
  return (
    <div style={{
      margin: "20px 0 0",
      padding: "14px 16px",
      background: `${color}08`,
      borderLeft: `3px solid ${color}40`,
      borderRadius: "0 8px 8px 0",
      fontSize: 12,
      color: isDark ? "#888" : "#666",
      lineHeight: 1.6,
      fontStyle: "italic",
    }}>
      💡 {text}
    </div>
  );
}

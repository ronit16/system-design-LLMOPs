export default function ProjectCard({ project, color, accent }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}08, ${accent}05)`,
      border: `1px solid ${color}18`,
      borderRadius: 10,
      padding: 18,
      marginBottom: 12,
    }}>
      <div style={{
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 8,
        fontFamily: "'Space Grotesk', sans-serif",
        color,
      }}>
        {project.name}
      </div>
      <p style={{ fontSize: 12.5, color: "#999", lineHeight: 1.65, margin: "0 0 12px" }}>
        {project.desc}
      </p>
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

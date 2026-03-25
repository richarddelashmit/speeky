import './_group.css';

const BUBBLES = [
  { img: "water.png", label: "Water", hasBranch: true },
  { img: "snack.png", label: "Snack", hasBranch: true },
  { img: "hug.png", label: "Hug", hasBranch: false },
];

export function PlusBadge() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f1923 0%, #1a2744 50%, #0f1923 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      fontFamily: "'Nunito', sans-serif",
      color: "#fff",
    }}>
      <div style={{
        fontSize: 14,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: 2,
        opacity: 0.5,
        marginBottom: 8,
      }}>
        2. "More" Badge
      </div>
      <div style={{
        fontSize: 11,
        opacity: 0.4,
        marginBottom: 16,
        textAlign: "center",
        maxWidth: 300,
      }}>
        Colorful badge on bubble corner says "more"
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        {BUBBLES.map((b, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "relative" }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                overflow: "hidden",
                background: "rgba(255,255,255,0.08)",
                border: "2px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <img src={`/__mockup/images/${b.img}`} alt={b.label} style={{ width: "80%", height: "80%", objectFit: "contain" }} />
              </div>
              {b.hasBranch && (
                <div style={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6c5ce7, #a29bfe)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#fff",
                  boxShadow: "0 2px 8px rgba(108,92,231,0.5)",
                  animation: "bounce-badge 2s ease-in-out infinite",
                  border: "2px solid rgba(15,25,35,0.8)",
                }}>
                  +
                </div>
              )}
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.85 }}>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

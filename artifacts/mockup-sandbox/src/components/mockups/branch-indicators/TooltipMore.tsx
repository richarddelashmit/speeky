import './_group.css';

const BUBBLES = [
  { img: "water.png", label: "Water", hasBranch: true },
  { img: "snack.png", label: "Snack", hasBranch: true },
  { img: "hug.png", label: "Hug", hasBranch: false },
];

export function TooltipMore() {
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
        6. "Tap for More" Tooltip
      </div>
      <div style={{
        fontSize: 11,
        opacity: 0.4,
        marginBottom: 16,
        textAlign: "center",
        maxWidth: 300,
      }}>
        Small floating pill below bubble with text hint
      </div>
      <div style={{ display: "flex", gap: 36, alignItems: "flex-start" }}>
        {BUBBLES.map((b, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "relative" }}>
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
            <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.85 }}>{b.label}</span>
            {b.hasBranch && (
              <div style={{ position: "relative", marginTop: 2 }}>
                <div style={{
                  position: "absolute",
                  left: "50%",
                  bottom: "100%",
                  transform: "translateX(-50%)",
                  width: 0,
                  height: 0,
                  borderLeft: "5px solid transparent",
                  borderRight: "5px solid transparent",
                  borderBottom: "5px solid rgba(108,92,231,0.7)",
                  marginBottom: -1,
                }} />
                <div style={{
                  background: "rgba(108,92,231,0.7)",
                  borderRadius: 10,
                  padding: "3px 10px",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                  color: "#fff",
                  whiteSpace: "nowrap",
                  animation: "tooltip-bob 2.5s ease-in-out infinite",
                }}>
                  tap for more
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

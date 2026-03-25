import './_group.css';

const BUBBLES = [
  { img: "water.png", label: "Water", hasBranch: true },
  { img: "snack.png", label: "Snack", hasBranch: true },
  { img: "hug.png", label: "Hug", hasBranch: false },
];

export function RingIndicator() {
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
        3. Dashed Ring + Dots
      </div>
      <div style={{
        fontSize: 11,
        opacity: 0.4,
        marginBottom: 16,
        textAlign: "center",
        maxWidth: 300,
      }}>
        Decorative dashed outer ring with 3 dots below
      </div>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        {BUBBLES.map((b, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {b.hasBranch && (
                <div style={{
                  position: "absolute",
                  width: 102,
                  height: 102,
                  borderRadius: "50%",
                  border: "2px dashed rgba(162,155,254,0.5)",
                  animation: "gentle-glow 2.5s ease-in-out infinite",
                }} />
              )}
              <div style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                overflow: "hidden",
                background: "rgba(255,255,255,0.08)",
                border: `2px solid ${b.hasBranch ? "rgba(162,155,254,0.4)" : "rgba(255,255,255,0.15)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <img src={`/__mockup/images/${b.img}`} alt={b.label} style={{ width: "80%", height: "80%", objectFit: "contain" }} />
              </div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.85 }}>{b.label}</span>
            {b.hasBranch && (
              <div style={{ display: "flex", gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#a29bfe", opacity: 0.7 }} />
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#a29bfe", opacity: 0.5 }} />
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#a29bfe", opacity: 0.3 }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

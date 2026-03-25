import './_group.css';

const BUBBLES = [
  { img: "water.png", label: "Water", hasBranch: true },
  { img: "snack.png", label: "Snack", hasBranch: true },
  { img: "hug.png", label: "Hug", hasBranch: false },
];

export function StackedShadow() {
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
        4. Stacked / Layered Effect
      </div>
      <div style={{
        fontSize: 11,
        opacity: 0.4,
        marginBottom: 16,
        textAlign: "center",
        maxWidth: 300,
      }}>
        Cards peek out behind bubble — implies "more inside"
      </div>
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        {BUBBLES.map((b, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ position: "relative", width: 94, height: 94 }}>
              {b.hasBranch && (
                <>
                  <div style={{
                    position: "absolute",
                    width: 82,
                    height: 82,
                    borderRadius: "50%",
                    background: "rgba(162,155,254,0.12)",
                    border: "1.5px solid rgba(162,155,254,0.2)",
                    top: 6,
                    left: 12,
                  }} />
                  <div style={{
                    position: "absolute",
                    width: 84,
                    height: 84,
                    borderRadius: "50%",
                    background: "rgba(162,155,254,0.08)",
                    border: "1.5px solid rgba(162,155,254,0.15)",
                    top: 3,
                    left: 8,
                  }} />
                </>
              )}
              <div style={{
                position: "absolute",
                width: 90,
                height: 90,
                borderRadius: "50%",
                overflow: "hidden",
                background: "rgba(255,255,255,0.08)",
                border: "2px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                top: 0,
                left: 0,
                zIndex: 2,
              }}>
                <img src={`/__mockup/images/${b.img}`} alt={b.label} style={{ width: "80%", height: "80%", objectFit: "contain" }} />
              </div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.85 }}>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

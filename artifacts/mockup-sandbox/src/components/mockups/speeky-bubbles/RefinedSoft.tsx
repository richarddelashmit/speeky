export function RefinedSoft() {
  const phrases = [
    { text: "Bathroom", img: "bathroom.png" },
    { text: "Hungry", img: "hungry.png" },
    { text: "Tired", img: "tired.png" },
    { text: "Water", img: "water.png" },
    { text: "Outside", img: "outside.png" },
    { text: "Play", img: "play.png" },
    { text: "Music", img: "music.png" },
    { text: "TV", img: "tv.png" },
    { text: "Snack", img: "snack.png" },
    { text: "Hug", img: "hug.png" },
    { text: "Book", img: "book.png" },
    { text: "Home", img: "home.png" },
  ];

  const positions = generateCircularPositions(phrases.length);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 80,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            zIndex: 5,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 40 }}>😐</span>
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "#fff",
              opacity: 0.7,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            Everyday
          </span>
        </div>
        {phrases.map((p, i) => {
          const { x, y } = positions[i];
          const isHighlighted = i === 3;
          const bubbleSize = isHighlighted ? 100 : 78;

          return (
            <div
              key={p.text}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) scale(${isHighlighted ? 1.2 : 1})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
                transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                zIndex: isHighlighted ? 20 : 10,
              }}
            >
              <div
                style={{
                  width: bubbleSize,
                  height: bubbleSize,
                  borderRadius: "50%",
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: isHighlighted
                      ? "rgba(108,92,231,0.25)"
                      : "rgba(255,255,255,0.08)",
                    border: isHighlighted
                      ? "2.5px solid rgba(255,255,255,0.6)"
                      : "2px solid rgba(255,255,255,0.18)",
                    boxShadow: isHighlighted
                      ? "0 0 20px rgba(108,92,231,0.3), 0 8px 24px rgba(0,0,0,0.25)"
                      : "0 3px 10px rgba(0,0,0,0.15)",
                    zIndex: 0,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: isHighlighted ? 5 : 4,
                    borderRadius: "50%",
                    overflow: "hidden",
                    zIndex: 1,
                    background: "#fff",
                  }}
                >
                  <img
                    src={`/__mockup/images/${p.img}`}
                    alt={p.text}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  background: isHighlighted
                    ? "rgba(108,92,231,0.5)"
                    : "rgba(0,0,0,0.35)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 10,
                  padding: isHighlighted ? "3px 10px" : "2px 8px",
                  border: isHighlighted
                    ? "1px solid rgba(255,255,255,0.25)"
                    : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontSize: isHighlighted ? 12 : 10,
                    fontWeight: 700,
                    textAlign: "center",
                    whiteSpace: "nowrap",
                    letterSpacing: 0.2,
                    lineHeight: 1.3,
                  }}
                >
                  {p.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: 20,
          right: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            opacity: 0.4,
            color: "#fff",
            marginBottom: 8,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          Slide to browse
        </div>
        <div
          style={{
            width: "75%",
            maxWidth: 380,
            height: 5,
            borderRadius: 3,
            background: "rgba(255,255,255,0.12)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "25%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)",
              border: "3px solid rgba(255,255,255,0.5)",
              boxShadow: "0 2px 12px rgba(108,92,231,0.4), 0 1px 4px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function generateCircularPositions(count: number) {
  const cx = 50;
  const cy = 46;
  const rx = 28;
  const ry = 32;
  const positions = [];
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * i) / count - Math.PI / 2;
    positions.push({
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle) + 4,
    });
  }
  return positions;
}

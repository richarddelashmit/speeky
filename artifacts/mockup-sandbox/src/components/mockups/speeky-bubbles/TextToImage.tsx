import { useState } from "react";

export function TextToImage() {
  const phrases = [
    { text: "Bathroom 🚻", img: "bathroom.png" },
    { text: "Hungry 🍕", img: "hungry.png" },
    { text: "Tired 😴", img: "tired.png" },
    { text: "Water 💧", img: "water.png" },
    { text: "Outside 🌳", img: "outside.png" },
    { text: "Play 🎮", img: "play.png" },
    { text: "Music 🎵", img: "music.png" },
    { text: "TV 📺", img: "tv.png" },
    { text: "Snack 🍪", img: "snack.png" },
    { text: "Hug 🤗", img: "hug.png" },
    { text: "Book 📖", img: "book.png" },
    { text: "Home 🏠", img: "home.png" },
  ];

  const [highlightedIdx, setHighlightedIdx] = useState(3);
  const positions = generateCircularPositions(phrases.length, 42, 42);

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
          height: 48,
          background: "rgba(0,0,0,0.4)",
          backdropFilter: "blur(20px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 100,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          color: "#fff",
        }}
      >
        <span style={{ fontSize: 22, marginRight: 10 }}>😐</span>
        <span style={{ fontSize: 17, fontWeight: 600, opacity: 0.9 }}>Everyday</span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 48,
          left: 0,
          right: 0,
          bottom: 80,
        }}
      >
        {phrases.map((p, i) => {
          const { x, y } = positions[i];
          const isHighlighted = i === highlightedIdx;

          return (
            <div
              key={p.text}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) scale(${isHighlighted ? 1.35 : 1})`,
                cursor: "pointer",
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                zIndex: isHighlighted ? 20 : 10,
              }}
              onClick={() => setHighlightedIdx(i)}
            >
              {isHighlighted ? (
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "3px solid rgba(255,255,255,0.7)",
                    background: "rgba(255,255,255,0.15)",
                    boxShadow: "0 0 30px rgba(255,255,255,0.3), 0 8px 25px rgba(0,0,0,0.25)",
                    position: "relative",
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
              ) : (
                <div
                  style={{
                    background: "rgba(255,255,255,0.22)",
                    border: "2px solid rgba(255,255,255,0.3)",
                    color: "#fff",
                    borderRadius: 50,
                    padding: "10px 18px",
                    fontSize: 14,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                  }}
                >
                  {p.text}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 16,
          left: 20,
          right: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            opacity: 0.5,
            color: "#fff",
            marginBottom: 6,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Tap any bubble to see its image
        </div>
        <input
          type="range"
          min={0}
          max={phrases.length - 1}
          value={highlightedIdx}
          onChange={(e) => setHighlightedIdx(parseInt(e.target.value))}
          style={{
            WebkitAppearance: "none",
            appearance: "none",
            width: "80%",
            maxWidth: 400,
            height: 6,
            borderRadius: 3,
            background: "rgba(255,255,255,0.15)",
            outline: "none",
            cursor: "pointer",
            accentColor: "#6c5ce7",
          }}
        />
      </div>
    </div>
  );
}

function generateCircularPositions(count: number, padX: number, padY: number) {
  const cx = 50;
  const cy = 48;
  const rx = cx - padX / 2 - 2;
  const ry = cy - padY / 2 + 2;
  const positions = [];
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * i) / count - Math.PI / 2;
    positions.push({
      x: cx + rx * Math.cos(angle) * 0.7,
      y: cy + ry * Math.sin(angle) * 0.75 + 4,
    });
  }
  return positions;
}

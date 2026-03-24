export function ImageOnly() {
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
          const isHighlighted = i === 3;
          const size = isHighlighted ? 110 : 88;
          return (
            <div
              key={p.text}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) scale(${isHighlighted ? 1.25 : 1})`,
                width: size,
                height: size,
                borderRadius: "50%",
                overflow: "hidden",
                border: isHighlighted
                  ? "3px solid rgba(255,255,255,0.7)"
                  : "2px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.15)",
                boxShadow: isHighlighted
                  ? "0 0 30px rgba(255,255,255,0.3), 0 8px 25px rgba(0,0,0,0.25)"
                  : "0 4px 15px rgba(0,0,0,0.15)",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                zIndex: isHighlighted ? 20 : 10,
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
          Slide to browse
        </div>
        <div
          style={{
            width: "80%",
            maxWidth: 400,
            height: 6,
            borderRadius: 3,
            background: "rgba(255,255,255,0.15)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "25%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#6c5ce7",
              border: "3px solid rgba(255,255,255,0.5)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
            }}
          />
        </div>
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

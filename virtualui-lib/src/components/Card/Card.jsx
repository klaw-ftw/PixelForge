import React, { useRef, useState } from "react";

export const Card = ({
  title = "Spotlight Card",
  description = "Move your cursor over this card to see the glow follow you.",
  eyebrow = "",
  tags = [],
  theme = "dark", 
  spotlightColor = "rgba(99, 102, 241, 0.35)",
  width = "320px",
  footer = null,
  bordered = true,
  interactive = true,
  onClick = null,
}) => {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const palette =
    theme === "light"
      ? { bg: "#ffffff", text: "#111827", subtext: "#4b5563", border: "rgba(0,0,0,0.08)", tagBg: "rgba(0,0,0,0.05)" }
      : { bg: "#0f0f14", text: "#f4f4f5", subtext: "#a1a1aa", border: "rgba(255,255,255,0.08)", tagBg: "rgba(255,255,255,0.06)" };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      ref={cardRef}
      type={onClick ? "button" : undefined}
      onClick={onClick || undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        display: "block",
        textAlign: "left",
        width,
        padding: "28px",
        borderRadius: "18px",
        backgroundColor: palette.bg,
        color: palette.text,
        border: `1px solid ${isHovered && bordered ? spotlightColor.replace(/[\d.]+\)$/, "0.9)") : palette.border}`,
        overflow: "hidden",
        fontFamily: "inherit",
        cursor: onClick ? "pointer" : "default",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        transform: interactive && isHovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow:
          interactive && isHovered
            ? "0 20px 40px rgba(0,0,0,0.35)"
            : "0 8px 20px rgba(0,0,0,0.18)",
        outline: "none",
      }}
    >
      {/* Spotlight layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          background: `radial-gradient(circle 220px at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {eyebrow && (
          <div
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: palette.subtext,
              marginBottom: "8px",
            }}
          >
            {eyebrow}
          </div>
        )}

        <h3 style={{ margin: "0 0 10px 0", fontSize: "19px", fontWeight: 700, lineHeight: 1.3 }}>
          {title}
        </h3>

        <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: palette.subtext }}>
          {description}
        </p>

        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "16px" }}>
            {tags.map((tag, i) => (
              <span
                key={i}
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "9999px",
                  backgroundColor: palette.tagBg,
                  color: palette.subtext,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {footer && (
          <div
            style={{
              marginTop: "20px",
              paddingTop: "16px",
              borderTop: `1px solid ${palette.border}`,
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </Wrapper>
  );
};

export default Card;
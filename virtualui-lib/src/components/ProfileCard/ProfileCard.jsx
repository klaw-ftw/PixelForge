import React, { useState } from "react";

export const ProfileCard = ({
  name = "Aditi Sharma",
  role = "Full-Stack Developer",
  bio = "Building clean, accessible interfaces and scalable backends.",
  avatarUrl = "",
  theme = "dark", // "dark" | "light"
  accentColor = "#6366f1",
  stats = [
    { label: "Projects", value: 24 },
    { label: "Followers", value: "1.2k" },
    { label: "Following", value: 180 },
  ],
  socials = [],
  actionText = "Follow",
  onAction = () => {},
  secondaryText = "Message",
  onSecondary = null,
  maxWidth = "340px",
}) => {
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [primaryHover, setPrimaryHover] = useState(false);
  const [secondaryHover, setSecondaryHover] = useState(false);

  const palette =
    theme === "light"
      ? { bg: "#ffffff", text: "#111827", subtext: "#6b7280", border: "rgba(0,0,0,0.08)", statBg: "rgba(0,0,0,0.03)" }
      : { bg: "#131318", text: "#f4f4f5", subtext: "#a1a1aa", border: "rgba(255,255,255,0.08)", statBg: "rgba(255,255,255,0.04)" };

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handlePrimaryClick = () => {
    setIsFollowing((prev) => !prev);
    onAction();
  };

  return (
    <div
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      style={{
        width: "100%",
        maxWidth,
        boxSizing: "border-box",
        margin: "0 auto",
        padding: "clamp(18px, 4vw, 28px)",
        borderRadius: "18px",
        backgroundColor: palette.bg,
        color: palette.text,
        border: `1px solid ${isCardHovered ? accentColor + "66" : palette.border}`,
        fontFamily: "inherit",
        textAlign: "center",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        transform: isCardHovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: isCardHovered ? "0 20px 40px rgba(0,0,0,0.25)" : "0 6px 16px rgba(0,0,0,0.12)",
      }}
    >
      {/* Avatar */}
      <div
        onMouseEnter={() => setIsAvatarHovered(true)}
        onMouseLeave={() => setIsAvatarHovered(false)}
        style={{
          width: "clamp(64px, 22vw, 84px)",
          height: "clamp(64px, 22vw, 84px)",
          margin: "0 auto 14px",
          borderRadius: "50%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: "clamp(18px, 5vw, 24px)",
          color: "#ffffff",
          backgroundImage: `linear-gradient(135deg, ${accentColor}, ${accentColor}99)`,
          border: `3px solid ${palette.bg}`,
          boxShadow: isAvatarHovered ? `0 0 0 3px ${accentColor}55` : "0 0 0 0 transparent",
          transform: isAvatarHovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
        }}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          initials
        )}
      </div>

      {/* Name & role */}
      <h3 style={{ margin: "0 0 2px 0", fontSize: "clamp(16px, 4vw, 19px)", fontWeight: 700 }}>
        {name}
      </h3>
      <p style={{ margin: "0 0 10px 0", fontSize: "13px", fontWeight: 500, color: accentColor }}>
        {role}
      </p>

      {/* Bio */}
      <p
        style={{
          margin: "0 0 18px 0",
          fontSize: "13.5px",
          lineHeight: 1.6,
          color: palette.subtext,
        }}
      >
        {bio}
      </p>

      {/* Stats */}
      {stats.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "18px",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                flex: "1 1 80px",
                minWidth: "72px",
                padding: "8px 6px",
                borderRadius: "12px",
                backgroundColor: palette.statBg,
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: palette.subtext, marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <button
          onClick={handlePrimaryClick}
          onMouseEnter={() => setPrimaryHover(true)}
          onMouseLeave={() => setPrimaryHover(false)}
          style={{
            flex: "1 1 auto",
            minWidth: "100px",
            padding: "10px 16px",
            fontSize: "13.5px",
            fontWeight: 600,
            borderRadius: "9999px",
            border: isFollowing ? `1.5px solid ${accentColor}` : "1.5px solid transparent",
            backgroundColor: isFollowing ? "transparent" : accentColor,
            color: isFollowing ? accentColor : "#ffffff",
            cursor: "pointer",
            transition: "all 0.2s ease",
            transform: primaryHover ? "scale(1.03)" : "scale(1)",
          }}
        >
          {isFollowing ? "Following" : actionText}
        </button>

        {secondaryText && (
          <button
            onClick={onSecondary || (() => {})}
            onMouseEnter={() => setSecondaryHover(true)}
            onMouseLeave={() => setSecondaryHover(false)}
            style={{
              flex: "1 1 auto",
              minWidth: "100px",
              padding: "10px 16px",
              fontSize: "13.5px",
              fontWeight: 600,
              borderRadius: "9999px",
              border: `1.5px solid ${palette.border}`,
              backgroundColor: secondaryHover ? palette.statBg : "transparent",
              color: palette.text,
              cursor: "pointer",
              transition: "all 0.2s ease",
              transform: secondaryHover ? "scale(1.03)" : "scale(1)",
            }}
          >
            {secondaryText}
          </button>
        )}
      </div>

      {/* Socials */}
      {socials.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "14px",
            marginTop: "16px",
            flexWrap: "wrap",
          }}
        >
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: palette.subtext,
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
              onMouseLeave={(e) => (e.currentTarget.style.color = palette.subtext)}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
import React, { useRef, useState } from "react";

export const Button = ({
  text = "Hover Me",
  onClick = () => {},
  variant = "solid", 
  theme = "dark", 
  accentColor = "#22d3ee",
  size = "medium", 
  strength = 26,
  icon = null,
  loading = false,
  disabled = false,
  fullWidth = false,
}) => {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isInactive = disabled || loading;

  const sizeStyles = {
    small: { padding: "8px 18px", fontSize: "13px", gap: "6px" },
    medium: { padding: "12px 26px", fontSize: "15px", gap: "8px" },
    large: { padding: "16px 34px", fontSize: "17px", gap: "10px" },
  };

  const palette =
    theme === "light"
      ? { base: "#ffffff", text: "#111827", border: "rgba(0,0,0,0.12)" }
      : { base: "#111827", text: "#f9fafb", border: "rgba(255,255,255,0.14)" };

  const variantStyles = {
    solid: {
      backgroundColor: palette.base,
      color: palette.text,
      border: `1px solid ${isHovered ? accentColor : palette.border}`,
    },
    outline: {
      backgroundColor: "transparent",
      color: theme === "light" ? "#111827" : "#f9fafb",
      border: `1.5px solid ${isHovered ? accentColor : palette.border}`,
    },
    ghost: {
      backgroundColor: isHovered
        ? theme === "light"
          ? "rgba(0,0,0,0.05)"
          : "rgba(255,255,255,0.08)"
        : "transparent",
      color: theme === "light" ? "#111827" : "#f9fafb",
      border: "1px solid transparent",
    },
    gradient: {
      backgroundImage: `linear-gradient(135deg, ${accentColor}, ${palette.base})`,
      color: "#ffffff",
      border: "1px solid transparent",
    },
  };

  const handleMouseMove = (e) => {
    if (isInactive || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: (relX / rect.width) * strength, y: (relY / rect.height) * strength });
  };

  const resetOffset = () => {
    setIsHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      aria-disabled={isInactive}
      aria-busy={loading}
      disabled={isInactive}
      onClick={isInactive ? undefined : onClick}
      onMouseEnter={() => !isInactive && setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: fullWidth ? "100%" : "auto",
        borderRadius: "9999px",
        fontWeight: 600,
        fontFamily: "inherit",
        cursor: isInactive ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        overflow: "hidden",
        transform: `translate(${offset.x}px, ${offset.y}px) scale(${isHovered && !isInactive ? 1.05 : 1})`,
        transition: isHovered
          ? "transform 0.12s ease-out, border-color 0.2s ease, box-shadow 0.2s ease"
          : "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: isFocused
          ? `0 0 0 3px ${accentColor}55`
          : isHovered && !isInactive
          ? `0 0 24px ${accentColor}55`
          : "0 4px 10px rgba(0,0,0,0.15)",
        outline: "none",
        ...sizeStyles[size],
        ...variantStyles[variant],
      }}
    >
      {loading ? (
        <span
          aria-hidden="true"
          style={{
            width: "15px",
            height: "15px",
            borderRadius: "50%",
            border: `2px solid ${theme === "light" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.3)"}`,
            borderTopColor: accentColor,
            animation: "mb-spin 0.7s linear infinite",
          }}
        />
      ) : (
        <>
          {icon && <span style={{ display: "inline-flex", alignItems: "center" }}>{icon}</span>}
          <span
            style={{
              position: "relative",
              zIndex: 1,
              background:
                isHovered && !isInactive && variant !== "gradient"
                  ? `linear-gradient(90deg, currentColor, ${accentColor})`
                  : "none",
              WebkitBackgroundClip: isHovered && !isInactive && variant !== "gradient" ? "text" : "unset",
              WebkitTextFillColor: isHovered && !isInactive && variant !== "gradient" ? "transparent" : "currentColor",
              transition: "all 0.3s ease",
            }}
          >
            {text}
          </span>
        </>
      )}
      <style>{`@keyframes mb-spin { to { transform: rotate(360deg); } }`}</style>
    </button>
  );
};

export default Button;
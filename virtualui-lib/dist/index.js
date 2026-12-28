var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  Button: () => Button,
  Card: () => Card,
  ProfileCard: () => ProfileCard
});
module.exports = __toCommonJS(index_exports);

// src/components/Button/Button.jsx
var import_react = __toESM(require("react"));
var Button = ({
  text = "Hover Me",
  onClick = () => {
  },
  variant = "solid",
  theme = "dark",
  accentColor = "#22d3ee",
  size = "medium",
  strength = 26,
  icon = null,
  loading = false,
  disabled = false,
  fullWidth = false
}) => {
  const btnRef = (0, import_react.useRef)(null);
  const [offset, setOffset] = (0, import_react.useState)({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = (0, import_react.useState)(false);
  const [isFocused, setIsFocused] = (0, import_react.useState)(false);
  const isInactive = disabled || loading;
  const sizeStyles = {
    small: { padding: "8px 18px", fontSize: "13px", gap: "6px" },
    medium: { padding: "12px 26px", fontSize: "15px", gap: "8px" },
    large: { padding: "16px 34px", fontSize: "17px", gap: "10px" }
  };
  const palette = theme === "light" ? { base: "#ffffff", text: "#111827", border: "rgba(0,0,0,0.12)" } : { base: "#111827", text: "#f9fafb", border: "rgba(255,255,255,0.14)" };
  const variantStyles = {
    solid: {
      backgroundColor: palette.base,
      color: palette.text,
      border: `1px solid ${isHovered ? accentColor : palette.border}`
    },
    outline: {
      backgroundColor: "transparent",
      color: theme === "light" ? "#111827" : "#f9fafb",
      border: `1.5px solid ${isHovered ? accentColor : palette.border}`
    },
    ghost: {
      backgroundColor: isHovered ? theme === "light" ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.08)" : "transparent",
      color: theme === "light" ? "#111827" : "#f9fafb",
      border: "1px solid transparent"
    },
    gradient: {
      backgroundImage: `linear-gradient(135deg, ${accentColor}, ${palette.base})`,
      color: "#ffffff",
      border: "1px solid transparent"
    }
  };
  const handleMouseMove = (e) => {
    if (isInactive || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: relX / rect.width * strength, y: relY / rect.height * strength });
  };
  const resetOffset = () => {
    setIsHovered(false);
    setOffset({ x: 0, y: 0 });
  };
  return /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      ref: btnRef,
      type: "button",
      "aria-disabled": isInactive,
      "aria-busy": loading,
      disabled: isInactive,
      onClick: isInactive ? void 0 : onClick,
      onMouseEnter: () => !isInactive && setIsHovered(true),
      onMouseMove: handleMouseMove,
      onMouseLeave: resetOffset,
      onFocus: () => setIsFocused(true),
      onBlur: () => setIsFocused(false),
      style: {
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
        transition: isHovered ? "transform 0.12s ease-out, border-color 0.2s ease, box-shadow 0.2s ease" : "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: isFocused ? `0 0 0 3px ${accentColor}55` : isHovered && !isInactive ? `0 0 24px ${accentColor}55` : "0 4px 10px rgba(0,0,0,0.15)",
        outline: "none",
        ...sizeStyles[size],
        ...variantStyles[variant]
      }
    },
    loading ? /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        "aria-hidden": "true",
        style: {
          width: "15px",
          height: "15px",
          borderRadius: "50%",
          border: `2px solid ${theme === "light" ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.3)"}`,
          borderTopColor: accentColor,
          animation: "mb-spin 0.7s linear infinite"
        }
      }
    ) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, icon && /* @__PURE__ */ import_react.default.createElement("span", { style: { display: "inline-flex", alignItems: "center" } }, icon), /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        style: {
          position: "relative",
          zIndex: 1,
          background: isHovered && !isInactive && variant !== "gradient" ? `linear-gradient(90deg, currentColor, ${accentColor})` : "none",
          WebkitBackgroundClip: isHovered && !isInactive && variant !== "gradient" ? "text" : "unset",
          WebkitTextFillColor: isHovered && !isInactive && variant !== "gradient" ? "transparent" : "currentColor",
          transition: "all 0.3s ease"
        }
      },
      text
    )),
    /* @__PURE__ */ import_react.default.createElement("style", null, `@keyframes mb-spin { to { transform: rotate(360deg); } }`)
  );
};

// src/components/Card/Card.jsx
var import_react2 = __toESM(require("react"));
var Card = ({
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
  onClick = null
}) => {
  const cardRef = (0, import_react2.useRef)(null);
  const [pos, setPos] = (0, import_react2.useState)({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = (0, import_react2.useState)(false);
  const palette = theme === "light" ? { bg: "#ffffff", text: "#111827", subtext: "#4b5563", border: "rgba(0,0,0,0.08)", tagBg: "rgba(0,0,0,0.05)" } : { bg: "#0f0f14", text: "#f4f4f5", subtext: "#a1a1aa", border: "rgba(255,255,255,0.08)", tagBg: "rgba(255,255,255,0.06)" };
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left) / rect.width * 100,
      y: (e.clientY - rect.top) / rect.height * 100
    });
  };
  const Wrapper = onClick ? "button" : "div";
  return /* @__PURE__ */ import_react2.default.createElement(
    Wrapper,
    {
      ref: cardRef,
      type: onClick ? "button" : void 0,
      onClick: onClick || void 0,
      onMouseEnter: () => setIsHovered(true),
      onMouseMove: handleMouseMove,
      onMouseLeave: () => setIsHovered(false),
      style: {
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
        boxShadow: interactive && isHovered ? "0 20px 40px rgba(0,0,0,0.35)" : "0 8px 20px rgba(0,0,0,0.18)",
        outline: "none"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          inset: 0,
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          background: `radial-gradient(circle 220px at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 70%)`,
          pointerEvents: "none"
        }
      }
    ),
    /* @__PURE__ */ import_react2.default.createElement("div", { style: { position: "relative", zIndex: 1 } }, eyebrow && /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        style: {
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: palette.subtext,
          marginBottom: "8px"
        }
      },
      eyebrow
    ), /* @__PURE__ */ import_react2.default.createElement("h3", { style: { margin: "0 0 10px 0", fontSize: "19px", fontWeight: 700, lineHeight: 1.3 } }, title), /* @__PURE__ */ import_react2.default.createElement("p", { style: { margin: 0, fontSize: "14px", lineHeight: 1.6, color: palette.subtext } }, description), tags.length > 0 && /* @__PURE__ */ import_react2.default.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "16px" } }, tags.map((tag, i) => /* @__PURE__ */ import_react2.default.createElement(
      "span",
      {
        key: i,
        style: {
          fontSize: "11px",
          fontWeight: 600,
          padding: "4px 10px",
          borderRadius: "9999px",
          backgroundColor: palette.tagBg,
          color: palette.subtext
        }
      },
      tag
    ))), footer && /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        style: {
          marginTop: "20px",
          paddingTop: "16px",
          borderTop: `1px solid ${palette.border}`
        }
      },
      footer
    ))
  );
};

// src/components/ProfileCard/ProfileCard.jsx
var import_react3 = __toESM(require("react"));
var ProfileCard = ({
  name = "Aditi Sharma",
  role = "Full-Stack Developer",
  bio = "Building clean, accessible interfaces and scalable backends.",
  avatarUrl = "",
  theme = "dark",
  // "dark" | "light"
  accentColor = "#6366f1",
  stats = [
    { label: "Projects", value: 24 },
    { label: "Followers", value: "1.2k" },
    { label: "Following", value: 180 }
  ],
  socials = [],
  actionText = "Follow",
  onAction = () => {
  },
  secondaryText = "Message",
  onSecondary = null,
  maxWidth = "340px"
}) => {
  const [isCardHovered, setIsCardHovered] = (0, import_react3.useState)(false);
  const [isAvatarHovered, setIsAvatarHovered] = (0, import_react3.useState)(false);
  const [isFollowing, setIsFollowing] = (0, import_react3.useState)(false);
  const [primaryHover, setPrimaryHover] = (0, import_react3.useState)(false);
  const [secondaryHover, setSecondaryHover] = (0, import_react3.useState)(false);
  const palette = theme === "light" ? { bg: "#ffffff", text: "#111827", subtext: "#6b7280", border: "rgba(0,0,0,0.08)", statBg: "rgba(0,0,0,0.03)" } : { bg: "#131318", text: "#f4f4f5", subtext: "#a1a1aa", border: "rgba(255,255,255,0.08)", statBg: "rgba(255,255,255,0.04)" };
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const handlePrimaryClick = () => {
    setIsFollowing((prev) => !prev);
    onAction();
  };
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      onMouseEnter: () => setIsCardHovered(true),
      onMouseLeave: () => setIsCardHovered(false),
      style: {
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
        boxShadow: isCardHovered ? "0 20px 40px rgba(0,0,0,0.25)" : "0 6px 16px rgba(0,0,0,0.12)"
      }
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        onMouseEnter: () => setIsAvatarHovered(true),
        onMouseLeave: () => setIsAvatarHovered(false),
        style: {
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
          transition: "transform 0.25s ease, box-shadow 0.25s ease"
        }
      },
      avatarUrl ? /* @__PURE__ */ import_react3.default.createElement(
        "img",
        {
          src: avatarUrl,
          alt: name,
          style: { width: "100%", height: "100%", objectFit: "cover", display: "block" }
        }
      ) : initials
    ),
    /* @__PURE__ */ import_react3.default.createElement("h3", { style: { margin: "0 0 2px 0", fontSize: "clamp(16px, 4vw, 19px)", fontWeight: 700 } }, name),
    /* @__PURE__ */ import_react3.default.createElement("p", { style: { margin: "0 0 10px 0", fontSize: "13px", fontWeight: 500, color: accentColor } }, role),
    /* @__PURE__ */ import_react3.default.createElement(
      "p",
      {
        style: {
          margin: "0 0 18px 0",
          fontSize: "13.5px",
          lineHeight: 1.6,
          color: palette.subtext
        }
      },
      bio
    ),
    stats.length > 0 && /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "18px"
        }
      },
      stats.map((s, i) => /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: i,
          style: {
            flex: "1 1 80px",
            minWidth: "72px",
            padding: "8px 6px",
            borderRadius: "12px",
            backgroundColor: palette.statBg
          }
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontSize: "15px", fontWeight: 700 } }, s.value),
        /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontSize: "11px", color: palette.subtext, marginTop: "2px" } }, s.label)
      ))
    ),
    /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: handlePrimaryClick,
        onMouseEnter: () => setPrimaryHover(true),
        onMouseLeave: () => setPrimaryHover(false),
        style: {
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
          transform: primaryHover ? "scale(1.03)" : "scale(1)"
        }
      },
      isFollowing ? "Following" : actionText
    ), secondaryText && /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: onSecondary || (() => {
        }),
        onMouseEnter: () => setSecondaryHover(true),
        onMouseLeave: () => setSecondaryHover(false),
        style: {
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
          transform: secondaryHover ? "scale(1.03)" : "scale(1)"
        }
      },
      secondaryText
    )),
    socials.length > 0 && /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "center",
          gap: "14px",
          marginTop: "16px",
          flexWrap: "wrap"
        }
      },
      socials.map((s, i) => /* @__PURE__ */ import_react3.default.createElement(
        "a",
        {
          key: i,
          href: s.href,
          target: "_blank",
          rel: "noopener noreferrer",
          style: {
            fontSize: "12px",
            fontWeight: 600,
            color: palette.subtext,
            textDecoration: "none",
            transition: "color 0.2s ease"
          },
          onMouseEnter: (e) => e.currentTarget.style.color = accentColor,
          onMouseLeave: (e) => e.currentTarget.style.color = palette.subtext
        },
        s.label
      ))
    )
  );
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  Card,
  ProfileCard
});

// src/components/ui/Button.jsx
import React from "react";
import { styles } from "../../styles/styles";

function cnButton(variant) {
  const base = {
    borderRadius: 10,
    padding: "12px 16px",
    fontWeight: 800,
    cursor: "pointer",
    userSelect: "none",
    transition: "transform .08s ease, filter .15s ease, opacity .15s ease",
    border: "1px solid rgba(0,0,0,0.12)",
    boxShadow: "0 10px 22px rgba(0,0,0,0.18)",
    letterSpacing: 0.2,
  };

  if (variant === "primary") {
    return {
      ...base,
      border: "1px solid rgba(255,255,255,0.22)",
      color: "#0b1f35",
      background:
        "linear-gradient(180deg, #ffb04a 0%, #ff8b1f 55%, #f86d00 100%)",
      textShadow: "0 1px 0 rgba(255,255,255,0.35)",
    };
  }

  if (variant === "ghost") {
    return {
      ...base,
      background: "rgba(255,255,255,0.22)",
      border: "1px solid rgba(255,255,255,0.66)",
      color: "#ffffff",
      backdropFilter: "blur(6px)",
      boxShadow: "0 12px 26px rgba(0,0,0,0.25)",
    };
  }

  return base;
}

export default function Button({ href, onClick, children, variant = "primary", disabled }) {
  const style = cnButton(variant);

  const common = {
    onClick,
    disabled,
    style: {
      ...style,
      opacity: disabled ? 0.6 : 1,
      pointerEvents: disabled ? "none" : "auto",
    },
    onMouseDown: (e) => {
      e.currentTarget.style.transform = "translateY(1px)";
      setTimeout(() => (e.currentTarget.style.transform = "translateY(0px)"), 80);
    },
    onMouseEnter: (e) => (e.currentTarget.style.filter = "brightness(1.04)"),
    onMouseLeave: (e) => (e.currentTarget.style.filter = "none"),
  };

  if (href) {
    return (
      <a href={href} {...common} style={{ ...common.style, textDecoration: "none", display: "inline-block" }}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" {...common}>
      {children}
    </button>
  );
}
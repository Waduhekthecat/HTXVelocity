// src/components/ui/Card.jsx
import React from "react";
import { styles } from "../../styles/styles";

export default function Card({ children, style, variant = "default" }) {
  const base =
    variant === "glass"
      ? styles.cardGlass
      : variant === "white"
        ? styles.cardWhite
        : styles.cardDefault;

  return <div style={{ ...base, ...style }}>{children}</div>;
}
// src/components/ui/Section.jsx
import React from "react";
import { styles } from "../../styles/styles";

export default function Section({ id, eyebrow, title, subtitle, children, tone = "light" }) {
  const toneStyle = tone === "dark" ? styles.sectionDark : styles.sectionLight;
  return (
    <section id={id} style={{ ...styles.section, ...toneStyle }}>
      <div style={styles.container}>
        {eyebrow ? <div style={styles.eyebrow}>{eyebrow}</div> : null}
        {title ? <h2 style={styles.h2}>{title}</h2> : null}
        {subtitle ? <p style={styles.lead}>{subtitle}</p> : null}
        <div style={{ marginTop: 18 }}>{children}</div>
      </div>
    </section>
  );
}
import React from "react";
import { styles } from "../../styles/styles";

export default function Feature({ icon, title, body }) {
  return (
    <div style={styles.feature}>
      <div style={styles.featureIconWrap}>
        <div style={styles.featureIcon}>{icon}</div>
      </div>
      <div>
        <div style={styles.featureTitle}>{title}</div>
        <div style={styles.featureBody}>{body}</div>
      </div>
    </div>
  );
}
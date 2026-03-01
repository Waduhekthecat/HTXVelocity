import React from "react";
import { styles } from "../../styles/styles";

export default function Stat({ label, value, note }) {
  return (
    <div style={styles.stat}>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
      {note ? <div style={styles.statNote}>{note}</div> : null}
    </div>
  );
}
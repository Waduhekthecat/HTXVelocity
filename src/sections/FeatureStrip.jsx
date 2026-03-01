import React from "react";
import { styles } from "../styles/styles";
import Card from "../components/ui/Card";

export default function FeatureStrip() {
  return (
    <section style={styles.stripSection}>
      <div style={styles.container}>
        <div style={styles.stripGrid}>
          <Card variant="white" style={styles.stripCard}>
            <div style={styles.stripIcon}>⏱️</div>
            <div style={styles.stripTitle}>Speed & Performance</div>
            <div style={styles.stripBody}>Faster mobile load times so visitors stay and call.</div>
          </Card>

          <Card variant="white" style={styles.stripCard}>
            <div style={styles.stripIcon}>🧭</div>
            <div style={styles.stripTitle}>Local SEO Boost</div>
            <div style={styles.stripBody}>Improve relevance for Houston services & suburbs.</div>
          </Card>

          <Card variant="white" style={styles.stripCard}>
            <div style={styles.stripIcon}>🧩</div>
            <div style={styles.stripTitle}>Schema Integration</div>
            <div style={styles.stripBody}>Structured data so search engines “get it.”</div>
          </Card>
        </div>
      </div>
    </section>
  );
}
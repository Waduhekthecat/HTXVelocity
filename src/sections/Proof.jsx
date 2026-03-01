import React from "react";
import { styles } from "../styles/styles";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Stat from "../components/blocks/Stat";

export default function Proof() {
  return (
    <Section
      id="proof"
      eyebrow="Results"
      title="You’ll see the improvements in the numbers"
      subtitle="I deliver a before/after report so you can verify what changed."
      tone="light"
    >
      <div style={styles.statsGrid}>
        <Card variant="white"><Stat label="Mobile PageSpeed" value="40 → 85+" note="Typical range after optimization" /></Card>
        <Card variant="white"><Stat label="Load time" value="5s → ~2s" note="Depends on platform + hosting" /></Card>
        <Card variant="white"><Stat label="Schema validity" value="✅ Valid" note="Tested with a schema validator" /></Card>
      </div>

      <div style={{ marginTop: 16, color: "rgba(8,23,40,0.80)" }}>
        Want a quick example report format? Request the free audit and I’ll include a screenshot-style breakdown.
      </div>
    </Section>
  );
}
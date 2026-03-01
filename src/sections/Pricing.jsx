import React from "react";
import { styles } from "../styles/styles";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { formatPhoneHref } from "../lib/formatPhoneHref";

export default function Pricing({ packageItems, CALL_PHONE, BUSINESS_NAME }) {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Flat-rate optimization package"
      subtitle="Simple pricing. Clear deliverables. Quick turnaround."
      tone="light"
    >
      <div style={styles.pricingGrid}>
        <Card variant="white" style={styles.pricingCard}>
          <div style={styles.priceName}>Local Growth Optimization</div>
          <div style={styles.price}>
            $750–$1,000 <span style={styles.priceSmall}>one-time</span>
          </div>
          <div style={styles.priceNote}>
            Final quote depends on site platform + complexity (WordPress is usually fastest).
          </div>

          <div style={styles.bullets}>
            {packageItems.map((x) => (
              <div key={x} style={styles.bullet}>
                <span style={styles.check}>✓</span>
                <span>{x}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Button href="#audit" variant="primary">Request free audit</Button>
            <Button href={formatPhoneHref(CALL_PHONE)} variant="ghost">Call/text</Button>
          </div>

          <div style={styles.billingLine}>
            Need an invoice from a business? I can bill through <strong>{BUSINESS_NAME}</strong> if needed.
          </div>

          <div style={{ marginTop: 10, fontSize: 13, color: "rgba(8,23,40,0.70)" }}>
            If you want ongoing help after the sprint: monthly retainer options start at $500/mo.
          </div>
        </Card>

        <Card variant="white">
          <div style={styles.smallTitle}>Optional add-ons</div>
          <div style={styles.addonList}>
            <div style={styles.addonItem}>
              <div style={styles.addonName}>Service area pages</div>
              <div style={styles.addonDesc}>Add/expand targeting for key Houston suburbs.</div>
            </div>
            <div style={styles.addonItem}>
              <div style={styles.addonName}>Google Business Profile tune-up</div>
              <div style={styles.addonDesc}>Categories, services, photos, and conversion-focused updates.</div>
            </div>
            <div style={styles.addonItem}>
              <div style={styles.addonName}>Review capture system</div>
              <div style={styles.addonDesc}>Simple process to consistently earn fresh reviews.</div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
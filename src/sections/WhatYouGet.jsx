import React from "react";
import { styles } from "../styles/styles";
import Section from "../components/ui/Section";
import Feature from "../components/blocks/Feature";

export default function WhatYouGet() {
  return (
    <Section
      id="what-you-get"
      eyebrow="Services"
      title="A focused optimization sprint (no redesign required)"
      subtitle="The fastest path to better performance + clearer conversions for local contractors."
      tone="light"
    >
      <div style={styles.featuresGrid}>
        <Feature icon="⚡" title="1) Mobile speed (Core Web Vitals)" body="Image compression, render-blocking fixes, script cleanup, caching guidance, and mobile-first tuning." />
        <Feature icon="📍" title="2) Local SEO structure" body="Better titles/meta, clean headings, internal links, and service targeting so Google understands your services + locations." />
        <Feature icon="🏷️" title="3) Schema markup" body="LocalBusiness + Service + FAQ (when appropriate) to improve clarity and unlock richer results." />
        <Feature icon="📞" title="4) Conversion improvements" body="Above-the-fold CTA clarity, click-to-call UX, optional sticky call bar, and a frictionless lead form." />
      </div>
    </Section>
  );
}
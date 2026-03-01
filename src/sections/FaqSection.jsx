import React from "react";
import Section from "../components/ui/Section";
import FAQ from "../components/blocks/FAQ";

export default function FaqSection({ items }) {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions contractors usually ask" subtitle="" tone="light">
      <FAQ items={items} />
    </Section>
  );
}
import React from "react";
import { styles } from "../styles/styles";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import AuditForm from "../components/blocks/AuditForm";

export default function Audit({ submitted, setSubmitted, mailto, BUSINESS_NAME }) {
  return (
    <Section
      id="audit"
      eyebrow="Contact"
      title="Ready to grow your business?"
      subtitle="Get your free website audit & start getting more leads."
      tone="dark"
    >
      <Card variant="glass" style={{ padding: 18 }}>
        {!submitted ? (
          <AuditForm
            onSubmit={(data) => {
              setSubmitted(data);
              window.scrollTo({ top: window.scrollY + 120, behavior: "smooth" });
            }}
          />
        ) : (
          <div>
            <div style={styles.successTitle}>Got it — your request is ready to send.</div>
            <div style={styles.successBody}>
              Click below to email me your details (or copy/paste if your mail client is weird).
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
              <Button href={mailto} variant="primary">Email Josh now</Button>
              <Button
                variant="ghost"
                onClick={async () => {
                  const text = [
                    `Industry: ${submitted.industry}`,
                    `Name: ${submitted.name || "(not provided)"}`,
                    `Company: ${submitted.company}`,
                    `Website: ${submitted.website || "(not provided)"}`,
                    `Phone: ${submitted.phone || "(not provided)"}`,
                    `Email: ${submitted.email || "(not provided)"}`,
                  ].join("\n");
                  try {
                    await navigator.clipboard.writeText(text);
                    alert("Copied details to clipboard.");
                  } catch {
                    alert("Could not copy automatically. You can still email using the button.");
                  }
                }}
              >
                Copy details
              </Button>
            </div>

            <div style={{ marginTop: 14, fontSize: 13, opacity: 0.85 }}>
              Tip: after you email, I’ll respond with a short audit + next steps.
            </div>

            <div style={{ marginTop: 14, fontSize: 12.8, opacity: 0.92 }}>
              Need an invoice from a business? I can bill through <strong>{BUSINESS_NAME}</strong> if needed.
            </div>
          </div>
        )}
      </Card>
    </Section>
  );
}
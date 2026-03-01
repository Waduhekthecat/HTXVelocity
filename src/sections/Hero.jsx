// src/sections/Hero.jsx
import React from "react";
import { styles } from "../styles/styles";
import Pill from "../components/ui/Pill";
import Button from "../components/ui/Button";
// import { formatPhoneHref } from "../lib/formatPhoneHref";

export default function Hero({ CALL_PHONE, BUSINESS_NAME, stackHero = false }) {
  return (
    <section style={styles.heroSection}>
      <div style={styles.heroSkyline} aria-hidden />
      <div style={styles.container}>
        <div
          style={{
            ...styles.heroGrid,
            ...(stackHero
              ? {
                  gridTemplateColumns: "1fr",
                  justifyItems: "center",
                  textAlign: "center",
                }
              : null),
          }}
        >
          {/* LEFT */}
          <div>
            {/* Pills */}
            <div
              style={{
                ...styles.heroKicker,
                ...(stackHero ? { justifyContent: "center", width: "100%" } : null),
              }}
            >
              <Pill>HVAC</Pill> <Pill>Roofing</Pill> <Pill>Houston</Pill>
            </div>

            <h1 style={styles.h1}>
              Boost your <span style={styles.h1Accent}>HVAC & Roofing</span>{" "}
              business in Houston
            </h1>

            {/* Orange rule */}
            <div
              style={{
                ...styles.heroRule,
                ...(stackHero ? { marginLeft: "auto", marginRight: "auto" } : null),
              }}
            />

            <p style={styles.heroLead}>
              Get more calls and leads with faster load times, better local SEO
              structure, and clean schema markup — without a full redesign.
            </p>

            {/* CTA row */}
            <div
              style={{
                ...styles.heroCtas,
                ...(stackHero ? { justifyContent: "center", width: "100%" } : null),
              }}
            >
              <Button href="#audit" variant="primary">
                Get a free 3-minute audit
              </Button>

              {/* If you re-enable later */}
              {/* <Button href={formatPhoneHref(CALL_PHONE)} variant="ghost">
                Call/Text
              </Button> */}
            </div>
          </div>

          {/* RIGHT (Results card) */}
          <div
            style={{
              ...styles.heroRight,
              ...(stackHero
                ? {
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                  }
                : null),
            }}
          >
            <div
              style={{
                ...styles.offerCardWrap,
                ...(stackHero ? { width: "100%", maxWidth: 700 } : null),
              }}
            >
              <div style={styles.offerCardGlow} aria-hidden />
              <div style={styles.offerCard}>
                <div style={styles.offerCardBg} aria-hidden />
                <div style={styles.offerCardContent}>
                  <div style={styles.offerTitle}>Results That You Can Measure</div>

                  <div style={styles.heroTrust}>
                    {[
                      "7–10 day turnaround",
                      "Flat-rate package",
                      "Before/after report + validated schema",
                    ].map((t) => (
                      <div key={t} style={styles.trustRow}>
                        <span style={styles.trustDot}>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#579aff"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span style={styles.trustText}>{t}</span>
                      </div>
                    ))}
                  </div>

                  <div style={styles.heroRightNote}>
                    Need an invoice from a business? I can bill through{" "}
                    <strong>{BUSINESS_NAME}</strong> if needed.
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /RIGHT */}
        </div>
      </div>
    </section>
  );
}
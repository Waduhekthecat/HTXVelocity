import React from "react";
import { styles } from "../../styles/styles";

export default function LogoMark({ businessName = "HTX Velocity" }) {
  return (
    <div style={styles.logoWrap} aria-label={businessName} title={businessName}>
      <svg width="26" height="22" viewBox="0 0 26 26" fill="none">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="26" y2="26">
            <stop stopColor="#FFB04A" />
            <stop offset="1" stopColor="#F86D00" />
          </linearGradient>
        </defs>
        <rect
          x="1.2"
          y="1.2"
          width="23.6"
          height="23.6"
          rx="7"
          fill="rgba(255,255,255,0.10)"
          stroke="rgba(255,255,255,0.30)"
        />
        <path
          d="M6.5 16.5c2.5-3.2 4.8-4.8 7-4.8 2.6 0 4.4 2.3 6 6.8"
          stroke="url(#g1)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M6.5 10.2h13"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <div style={{ display: "grid", lineHeight: 1.05 }}>
        <div style={styles.logoTop}>HTX Velocity</div>
        <div style={styles.logoBottom}>Web Optimization</div>
      </div>
    </div>
  );
}
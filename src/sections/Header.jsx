// src/sections/Header.jsx
import React from "react";
import { styles } from "../styles/styles";
import Button from "../components/ui/Button";
import { formatPhoneHref } from "../lib/formatPhoneHref";

export default function Header({ navItems, YOUR_NAME, YOUR_CITY, CALL_PHONE }) {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.navRow}>
          {/* LEFT SIDE */}
          <div style={styles.brand}>
            <Button href={formatPhoneHref(CALL_PHONE)} variant="ghost">
              Call/Text
            </Button>

            <div style={{ display: "grid" }}>
              <div style={styles.brandName}>
                {YOUR_NAME}
                <span style={styles.brandSuffix}> • Web Optimization</span>
              </div>

              <div style={styles.brandSub}>
                Speed • Traffic • Conversion • {YOUR_CITY}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <nav style={styles.nav}>
            {navItems.map((it) => (
              <a key={it.href} href={it.href} style={styles.navLink}>
                {it.label}
              </a>
            ))}

            <Button href="#audit" variant="primary">
              Free Audit
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
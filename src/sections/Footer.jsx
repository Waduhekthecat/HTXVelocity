import React from "react";
import { styles } from "../styles/styles";
import { formatPhoneHref } from "../lib/formatPhoneHref";

export default function Footer({ YOUR_NAME, YOUR_CITY, CALL_PHONE, EMAIL_TO, BUSINESS_NAME }) {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerGrid}>
          <div>
            <div style={styles.footerBrand}>{YOUR_NAME}</div>
            <div style={styles.footerSub}>
              {BUSINESS_NAME} • {YOUR_CITY}
            </div>
            <div style={styles.footerTiny}>
              Need an invoice from a business? I can bill through <strong>{BUSINESS_NAME}</strong> if needed.
            </div>
          </div>
          <div style={styles.footerLinks}>
            <a href={formatPhoneHref(CALL_PHONE)} style={styles.footerLink}>
              {CALL_PHONE}
            </a>
            <a href={`mailto:${EMAIL_TO}`} style={styles.footerLink}>
              {EMAIL_TO}
            </a>
          </div>
        </div>

        <div style={styles.footerFine}>© {new Date().getFullYear()} {YOUR_NAME}. All rights reserved.</div>
      </div>
    </footer>
  );
}
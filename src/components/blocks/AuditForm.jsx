import React, { useState } from "react";
import { styles } from "../../styles/styles";
import Button from "../ui/Button";

export default function AuditForm({ onSubmit, defaultIndustry = "HVAC" }) {
  const [industry, setIndustry] = useState(defaultIndustry);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const canSubmit =
    company.trim() &&
    (website.trim() || phone.trim() || email.trim()) &&
    (email.trim() ? email.includes("@") : true);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSubmit) return;
        onSubmit({ industry, name, company, website, phone, email });
      }}
      style={styles.form}
    >
      <div style={styles.formGrid}>
        <label style={styles.label}>
          Industry
          <select value={industry} onChange={(e) => setIndustry(e.target.value)} style={styles.input}>
            <option value="HVAC">HVAC</option>
            <option value="Roofing">Roofing</option>
            <option value="Other (Contractor)">Other (Contractor)</option>
          </select>
        </label>

        <label style={styles.label}>
          Your name (optional)
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John" style={styles.input} />
        </label>

        <label style={styles.label}>
          Company name *
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="ABC Air & Heat"
            style={styles.input}
            required
          />
        </label>

        <label style={styles.label}>
          Website (preferred)
          <input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourcompany.com"
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="713-614-6183" style={styles.input} />
        </label>

        <label style={styles.label}>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            style={styles.input}
            type="email"
          />
        </label>
      </div>

      <div style={styles.formRow}>
        <Button variant="primary" disabled={!canSubmit}>
          Get my free 3-minute audit
        </Button>
        <div style={styles.formFineprint}>
          No spam. I’ll send 2–3 actionable fixes + a quote if you want me to do it.
        </div>
      </div>
    </form>
  );
}
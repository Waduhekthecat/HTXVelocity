import React, { useState } from "react";
import { styles } from "../../styles/styles";

export default function FAQ({ items }) {
  const [open, setOpen] = useState(() => new Set([0]));
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {items.map((it, idx) => {
        const isOpen = open.has(idx);
        return (
          <div key={idx} style={styles.faqItem}>
            <button
              type="button"
              onClick={() => {
                setOpen((prev) => {
                  const next = new Set(prev);
                  next.has(idx) ? next.delete(idx) : next.add(idx);
                  return next;
                });
              }}
              style={styles.faqButton}
            >
              <span style={{ fontWeight: 750 }}>{it.q}</span>
              <span style={{ opacity: 0.9, fontWeight: 900 }}>{isOpen ? "–" : "+"}</span>
            </button>
            {isOpen ? <div style={styles.faqBody}>{it.a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
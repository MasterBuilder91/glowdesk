"use client";

import { useState } from "react";

const EMAIL = "hello@glowdesk.io";
const SUBJECT = "Masjid request: Arabic reading lessons";

const filled = {
  background: "var(--accent)",
  color: "#fff",
  padding: "13px 24px",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: 15,
  display: "inline-block",
  border: "none",
  cursor: "pointer",
} as const;

const ghost = {
  border: "1px solid var(--border)",
  background: "transparent",
  color: "var(--ink)",
  padding: "12px 22px",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: 15,
  display: "inline-block",
  cursor: "pointer",
} as const;

export default function EmailActions() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const t = document.createElement("textarea");
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const gmail =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(EMAIL) +
    "&su=" +
    encodeURIComponent(SUBJECT);

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <a href={gmail} target="_blank" rel="noopener noreferrer" style={filled}>
          Write to us in Gmail
        </a>
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}
          style={ghost}
        >
          Open my email app
        </a>
        <button type="button" onClick={copy} style={ghost}>
          {copied ? "Copied" : "Copy address"}
        </button>
      </div>
      <p style={{ fontSize: 14, color: "var(--ink-2)" }}>
        Or email{" "}
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>{EMAIL}</span>{" "}
        from any email account.
      </p>
    </div>
  );
}

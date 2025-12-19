import React from "react";

export default function DashboardScreen() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div>
          <h1 style={styles.big}>$4,850</h1>
          <p style={styles.sub}>Revenue this month</p>
        </div>

        <div style={styles.stats}>
          <Stat label="Active Quotes" value="12" />
          <Stat label="Pending Invoices" value="3" />
          <Stat label="AI Detections" value="27" />
        </div>
      </div>

      <div style={styles.actions}>
        <button style={styles.primary}>+ Create New Quote</button>
        <button style={styles.secondary}>View Quotes</button>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={styles.stat}>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  );
}

const styles = {
  page: {
    padding: "32px",
  },

  hero: {
    background: "linear-gradient(135deg, var(--accent), var(--accent-soft))",
    borderRadius: "26px",
    padding: "32px",
    color: "white",
    boxShadow: "var(--shadow)",
  },

  big: {
    fontSize: "46px",
    fontWeight: "900",
    margin: 0,
    letterSpacing: "-0.02em",
  },

  sub: {
    marginTop: "6px",
    fontSize: "15px",
    opacity: 0.9,
  },

  stats: {
    display: "flex",
    gap: "20px",
    marginTop: "28px",
    flexWrap: "wrap",
  },

  stat: {
    background: "rgba(255,255,255,0.18)",
    borderRadius: "16px",
    padding: "14px 18px",
    minWidth: "140px",
    backdropFilter: "blur(4px)",
  },

  statValue: {
    fontSize: "22px",
    fontWeight: "800",
  },

  statLabel: {
    fontSize: "13px",
    opacity: 0.85,
  },

  actions: {
    marginTop: "24px",
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },

  primary: {
    padding: "14px 20px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, var(--accent), var(--accent-soft))",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "var(--shadow)",
  },

  secondary: {
    padding: "14px 20px",
    borderRadius: "14px",
    border: "1px solid var(--border)",
    background: "var(--card)",
    color: "var(--text)",
    fontWeight: "700",
    cursor: "pointer",
  },
};

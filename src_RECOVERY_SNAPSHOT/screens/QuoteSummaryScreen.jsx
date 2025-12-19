import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function QuoteSummaryScreen() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return (
      <div style={styles.page}>
        <h2>No quote data found</h2>
        <button style={styles.btn} onClick={() => navigate("/quote")}>
          Start New Quote
        </button>
      </div>
    );
  }

  const { address, service, windows, floors, access, price } = state;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Quote Summary</h1>

      <div style={styles.card}>
        <Row label="Address" value={address || "—"} />
        <Row label="Service" value={service} />
        <Row label="Windows" value={windows} />
        <Row label="Floors" value={floors} />
        <Row label="Access" value={access} />

        <div style={styles.total}>
          <span>Total Estimate</span>
          <strong>${price}</strong>
        </div>

        <button style={styles.primaryBtn}>
          Accept & Continue
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={() => navigate("/quote")}
        >
          ← Edit Quote
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={styles.row}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #020617, #0f172a)",
    padding: 20,
    fontFamily: "system-ui",
    color: "#e5e7eb",
  },
  title: {
    fontSize: 34,
    fontWeight: 900,
    marginBottom: 16,
  },
  card: {
    maxWidth: 420,
    background: "#020617",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #1f2937",
    fontSize: 16,
  },
  total: {
    marginTop: 18,
    padding: 16,
    borderRadius: 14,
    background: "linear-gradient(90deg, #22c55e, #16a34a)",
    color: "white",
    fontSize: 22,
    fontWeight: 900,
    display: "flex",
    justifyContent: "space-between",
  },
  primaryBtn: {
    width: "100%",
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    border: "none",
    fontSize: 18,
    fontWeight: 900,
    background: "linear-gradient(90deg, #38bdf8, #0ea5e9)",
    color: "#020617",
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    marginTop: 10,
    padding: 14,
    borderRadius: 14,
    background: "transparent",
    border: "1px solid #1f2937",
    color: "#9ca3af",
    fontSize: 15,
    cursor: "pointer",
  },
  btn: {
    padding: 14,
    borderRadius: 14,
    background: "#38bdf8",
    border: "none",
    fontWeight: 800,
  },
};

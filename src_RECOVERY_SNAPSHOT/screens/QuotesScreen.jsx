import React from "react";
import { useNavigate } from "react-router-dom";

export default function QuotesScreen() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Quotes</h1>

      <div style={styles.emptyCard}>
        <div style={styles.icon}>🧾</div>

        <h2 style={styles.emptyTitle}>No quotes yet</h2>

        <p style={styles.emptyText}>
          Quotes you create will appear here.  
          Start by creating your first quote.
        </p>

        <button
          style={styles.button}
          onClick={() => navigate("/new-quote")}
        >
          + Create First Quote
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "32px",
    minHeight: "100vh",
  },

  title: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "24px",
  },

  emptyCard: {
    maxWidth: "420px",
    margin: "80px auto",
    background: "var(--card)",
    borderRadius: "18px",
    padding: "32px",
    textAlign: "center",
    boxShadow: "var(--shadow)",
    border: "1px solid var(--border)",
  },

  icon: {
    fontSize: "48px",
    marginBottom: "16px",
  },

  emptyTitle: {
    fontSize: "20px",
    fontWeight: "700",
    marginBottom: "8px",
  },

  emptyText: {
    fontSize: "15px",
    color: "var(--text-soft)",
    marginBottom: "20px",
  },

  button: {
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, var(--accent), var(--accent-soft))",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "var(--shadow)",
  },
};

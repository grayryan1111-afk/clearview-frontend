import { useNavigate } from "react-router-dom";

export default function AIToolsScreen() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>AI Tools</h1>
      <p style={styles.subtitle}>Advanced analysis & automation</p>

      <div style={styles.card}>
        <strong>Multi-angle Street View</strong>
        <p>Uses 4 angles to improve floor & window accuracy.</p>
      </div>

      <div style={styles.card}>
        <strong>Floor Consensus Engine</strong>
        <p>Median-based detection to prevent undercounting.</p>
      </div>

      <div style={styles.card}>
        <strong>Confidence Scoring</strong>
        <p>Flags low-confidence estimates for review.</p>
      </div>

      <button style={styles.primary} onClick={() => navigate("/quote")}>
        Use AI on New Quote
      </button>

      <button style={styles.secondary} onClick={() => navigate("/")}>
        Back to Dashboard
      </button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#fef3c7,#e0f2fe)",
    padding: 24
  },
  title: {
    fontSize: 30,
    fontWeight: 900,
    marginBottom: 6
  },
  subtitle: {
    color: "#475569",
    marginBottom: 24
  },
  card: {
    background: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16
  },
  primary: {
    width: "100%",
    padding: 18,
    borderRadius: 16,
    border: "none",
    fontSize: 18,
    fontWeight: 800,
    background: "linear-gradient(135deg,#22c55e,#38bdf8)",
    color: "#022c22",
    marginBottom: 12
  },
  secondary: {
    width: "100%",
    padding: 16,
    borderRadius: 16,
    border: "none",
    background: "#e0e7ff",
    fontSize: 16
  }
};

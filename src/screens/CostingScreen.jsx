import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

const API = "http://localhost:5000";

export default function CostingScreen() {
  const [result, setResult] = useState(null);

  async function run() {
    const r = await fetch(API + "/cost/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        totalHours: 38,
        drops: 11
      })
    });
    const data = await r.json();
    setResult(data);
  }

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <h1 style={styles.title}>Cost & Pricing</h1>
          <button style={styles.btn} onClick={run}>Calculate</button>

          {result && (
            <div style={styles.card}>
              <div>Labor: ${result.labor}</div>
              <div>Setup: ${result.setup}</div>
              <div>Risk: ${result.risk}</div>
              <div>Overhead: ${result.overhead}</div>
              <div>Profit: ${result.profit}</div>
              <div style={styles.total}>Total: ${result.total}</div>
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(180deg,#4facfe,#00c6ff,#e0f7ff)"
  },
  main: { flex: 1, padding: 36 },
  title: { fontSize: 34, fontWeight: 900, color: "#003c4d", marginBottom: 16 },
  btn: {
    padding: "14px 20px",
    borderRadius: 20,
    border: "none",
    fontWeight: 900,
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)"
  },
  card: {
    marginTop: 18,
    padding: 20,
    borderRadius: 24,
    background: "rgba(255,255,255,0.3)",
    fontWeight: 800,
    color: "#003c4d"
  },
  total: { marginTop: 10, fontSize: 20, fontWeight: 950 }
};

import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

const API = "http://localhost:5000";

export default function RopeIntelligenceScreen() {
  const [result, setResult] = useState(null);

  async function run() {
    const r = await fetch(API + "/rope-intel/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        drops: 11,
        facadeWidth: 42,
        windowsPerDrop: 28,
        balconies: true,
        setbacks: false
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
          <h1 style={styles.title}>Rope Intelligence</h1>
          <button style={styles.btn} onClick={run}>Analyze Rope Setup</button>

          {result && result.perDrop.map(d => (
            <div key={d.drop} style={styles.card}>
              <div>Drop {d.drop}</div>
              <div>Section Width: {d.sectionWidth} m</div>
              <div>Rope: {d.rope} m</div>
              <div>Backup Rope: {d.backupRope ? "Yes" : "No"}</div>
              <div>Status: {d.status}</div>
              {d.riskFlags.length > 0 && (
                <div>Flags: {d.riskFlags.join(", ")}</div>
              )}
            </div>
          ))}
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
    marginTop: 12,
    padding: 18,
    borderRadius: 22,
    background: "rgba(255,255,255,0.3)",
    fontWeight: 800,
    color: "#003c4d"
  }
};

import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

const API = "http://localhost:5000";

export default function TimeRealityScreen() {
  const [result, setResult] = useState(null);

  async function run() {
    const r = await fetch(API + "/time-reality/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        drops: 11,
        windowsPerDrop: 28,
        balconiesPct: 0.25,
        setbacksPct: 0.15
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
          <h1 style={styles.title}>Time Reality</h1>
          <button style={styles.btn} onClick={run}>Analyze</button>

          {result && (
            <div style={styles.card}>
              <div>Effective WPH: {result.effectiveWindowsPerHour}</div>
              <div>Hours / Drop: {result.hoursPerDrop}</div>
              <div>Total Hours: {result.totalHours}</div>
              <div>Total Days: {result.totalDays}</div>
              <div>Overtime Risk: {result.overtimeRisk}</div>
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
  }
};

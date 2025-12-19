import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

const API = "http://localhost:5000";

export default function CrewTimeScreen() {
  const [result, setResult] = useState(null);

  async function run() {
    const r = await fetch(API + "/crew-time/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        drops: 11,
        windowsPerDrop: 28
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
          <h1 style={styles.title}>Crew & Time Planner</h1>
          <button style={styles.btn} onClick={run}>Calculate</button>

          {result && (
            <div style={styles.card}>
              <div>Total Techs: {result.techsPerCrew}</div>
              <div>Hours / Drop: {result.timePerDrop}</div>
              <div>Total Hours: {result.totalHours}</div>
              <div>Total Days: {result.totalDays}</div>

              <div style={styles.table}>
                {result.dailyPlan.map(d => (
                  <div key={d.day}>
                    Day {d.day}: {d.drops} drops — {d.hours} hrs
                  </div>
                ))}
              </div>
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
  title: {
    fontSize: 34,
    fontWeight: 900,
    color: "#003c4d",
    marginBottom: 16
  },
  btn: {
    padding: "14px 20px",
    borderRadius: 20,
    border: "none",
    fontWeight: 900,
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)",
    cursor: "pointer"
  },
  card: {
    marginTop: 18,
    padding: 20,
    borderRadius: 24,
    background: "rgba(255,255,255,0.3)",
    fontWeight: 800,
    color: "#003c4d"
  },
  table: {
    marginTop: 12
  }
};

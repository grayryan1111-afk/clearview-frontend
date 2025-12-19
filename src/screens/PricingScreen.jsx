import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

export default function PricingScreen() {
  const [windows, setWindows] = useState(120);
  const [floors, setFloors] = useState(6);
  const [rope, setRope] = useState(true);

  const basePerWindow = 5;
  const highRiseMultiplier = floors > 3 ? 1.4 : 1;
  const ropeMultiplier = rope ? 1.35 : 1;

  const subtotal =
    windows * basePerWindow * highRiseMultiplier * ropeMultiplier;

  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />

        <div style={styles.main}>
          <h1 style={styles.title}>Pricing</h1>
          <p style={styles.sub}>Automatic quote pricing engine</p>

          <div style={styles.card}>
            <label style={styles.label}>Windows</label>
            <input
              type="number"
              value={windows}
              onChange={e => setWindows(Number(e.target.value))}
              style={styles.input}
            />

            <label style={styles.label}>Floors</label>
            <input
              type="number"
              value={floors}
              onChange={e => setFloors(Number(e.target.value))}
              style={styles.input}
            />

            <label style={styles.toggle}>
              <input
                type="checkbox"
                checked={rope}
                onChange={e => setRope(e.target.checked)}
              />
              Rope Access Required
            </label>
          </div>

          <div style={styles.grid}>
            <Stat label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Stat label="Tax (12%)" value={`$${tax.toFixed(2)}`} />
            <Stat label="Total Price" value={`$${total.toFixed(2)}`} />
          </div>
        </div>
      </div>
    </Page>
  );
}

function Stat({ label, value }) {
  return (
    <div style={styles.stat}>
      <div style={styles.statLabel}>{label}</div>
      <div style={styles.statValue}>{value}</div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(180deg,#4facfe,#00c6ff,#e0f7ff)",
    fontFamily: "system-ui"
  },
  main: {
    flex: 1,
    padding: 36
  },
  title: {
    fontSize: 36,
    fontWeight: 900,
    color: "#003c4d"
  },
  sub: {
    marginBottom: 24,
    color: "#0b2545"
  },
  card: {
    maxWidth: 420,
    padding: 26,
    borderRadius: 26,
    background: "rgba(255,255,255,0.28)",
    backdropFilter: "blur(18px)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.18)",
    marginBottom: 26
  },
  label: {
    display: "block",
    marginBottom: 6,
    fontWeight: 600,
    color: "#003c4d"
  },
  toggle: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 600,
    color: "#003c4d"
  },
  input: {
    width: "100%",
    padding: 14,
    borderRadius: 16,
    border: "none",
    marginBottom: 16
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: 22
  },
  stat: {
    padding: 24,
    borderRadius: 24,
    background: "rgba(255,255,255,0.25)",
    backdropFilter: "blur(16px)",
    textAlign: "center",
    boxShadow: "0 18px 40px rgba(0,0,0,0.16)"
  },
  statLabel: {
    fontWeight: 600,
    color: "#003c4d",
    marginBottom: 6
  },
  statValue: {
    fontSize: 28,
    fontWeight: 900,
    color: "#0b2545"
  }
};

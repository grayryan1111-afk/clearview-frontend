import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PressureWashCalculator() {
  const navigate = useNavigate();

  const [floors, setFloors] = useState(1);
  const [surface, setSurface] = useState("concrete");

  const hoseLength = floors <= 1 ? 50 : floors <= 3 ? 100 : 150;
  const psi =
    surface === "wood" ? 1500 :
    surface === "vinyl" ? 1800 :
    2500;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Pressure Washing Calculator</h1>

      <label style={styles.label}>Floors</label>
      <input
        type="number"
        value={floors}
        onChange={e => setFloors(+e.target.value)}
        style={styles.input}
      />

      <label style={styles.label}>Surface Type</label>
      <select
        value={surface}
        onChange={e => setSurface(e.target.value)}
        style={styles.input}
      >
        <option value="concrete">Concrete</option>
        <option value="vinyl">Vinyl</option>
        <option value="wood">Wood</option>
      </select>

      <div style={styles.card}>
        <div>Recommended PSI: <strong>{psi}</strong></div>
        <div>Hose Length Needed: <strong>{hoseLength} ft</strong></div>
      </div>

      <button style={styles.primary} onClick={() => navigate("/")}>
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
    fontSize: 28,
    fontWeight: 800,
    marginBottom: 20
  },
  label: {
    fontWeight: 700,
    marginBottom: 6
  },
  input: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "1px solid #cbd5f5",
    marginBottom: 14
  },
  card: {
    background: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    fontSize: 18
  },
  primary: {
    width: "100%",
    padding: 18,
    borderRadius: 16,
    border: "none",
    fontSize: 18,
    fontWeight: 700,
    background: "linear-gradient(135deg,#22c55e,#38bdf8)",
    color: "#022c22"
  }
};

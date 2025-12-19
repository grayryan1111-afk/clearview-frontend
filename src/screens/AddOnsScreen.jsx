import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function AddOnsScreen() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};

  const [pressureWash, setPressureWash] = useState(false);
  const [gutters, setGutters] = useState(false);

  if (!state) {
    return <div style={{ padding: 24 }}>No quote data</div>;
  }

  const { address, windows, floors } = state;

  const addonsTotal =
    (pressureWash ? 120 : 0) +
    (gutters ? Math.max(150, windows * 4) : 0);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Add-On Services</h1>

      <div style={styles.card}>
        <label style={styles.row}>
          <input
            type="checkbox"
            checked={pressureWash}
            onChange={() => setPressureWash(!pressureWash)}
          />
          <span>Pressure Washing (+$120)</span>
        </label>

        <label style={styles.row}>
          <input
            type="checkbox"
            checked={gutters}
            onChange={() => setGutters(!gutters)}
          />
          <span>Gutter Cleaning</span>
        </label>
      </div>

      <div style={styles.total}>
        Add-ons Total: ${addonsTotal}
      </div>

      <button
        style={styles.primary}
        onClick={() =>
          navigate("/summary", {
            state: {
              address,
              windows,
              floors,
              addons: { pressureWash, gutters },
              addonsTotal,
            },
          })
        }
      >
        Continue to Summary
      </button>

      <button style={styles.secondary} onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#fef3c7,#e0f2fe)",
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 800,
    marginBottom: 20,
  },
  card: {
    background: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
    fontSize: 16,
    fontWeight: 600,
  },
  total: {
    fontSize: 22,
    fontWeight: 800,
    marginBottom: 16,
  },
  primary: {
    width: "100%",
    padding: 18,
    borderRadius: 16,
    border: "none",
    fontSize: 18,
    fontWeight: 700,
    background: "linear-gradient(135deg,#22c55e,#38bdf8)",
    color: "#022c22",
    marginBottom: 12,
  },
  secondary: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "none",
    background: "#e0e7ff",
    fontSize: 16,
  },
};

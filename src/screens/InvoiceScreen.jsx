import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InvoiceScreen() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};

  if (!state) {
    return <div style={{ padding: 24 }}>No invoice data</div>;
  }

  const { address, cleaning, caulking, type } = state;

  const [includeCaulking, setIncludeCaulking] = useState(false);

  const caulkingMid =
    Math.round((caulking.estimatedRange[0] + caulking.estimatedRange[1]) / 2);

  const total =
    cleaning.total + (includeCaulking ? caulkingMid : 0);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Invoice</h1>

      <div style={styles.card}>
        <strong>Address</strong>
        <div>{address}</div>
        <div style={styles.type}>{type}</div>
      </div>

      <div style={styles.line}>
        <span>Window Cleaning</span>
        <strong>${cleaning.total}</strong>
      </div>

      <div style={styles.card}>
        <label style={styles.toggle}>
          <input
            type="checkbox"
            checked={includeCaulking}
            onChange={() => setIncludeCaulking(!includeCaulking)}
          />
          <span>
            Include Exterior Caulking
            <div style={styles.sub}>
              Est. ${caulkingMid} ({caulking.level} risk)
            </div>
          </span>
        </label>
      </div>

      <div style={styles.total}>
        Total Due: ${total}
      </div>

      <button
        style={styles.primary}
        onClick={() =>
          navigate("/portal", {
            state: {
              ...state,
              finalTotal: total,
              caulkingIncluded: includeCaulking
            }
          })
        }
      >
        Confirm & Save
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
    marginBottom: 20
  },
  type: {
    fontSize: 12,
    fontWeight: 700,
    marginTop: 4
  },
  card: {
    background: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16
  },
  line: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 14
  },
  toggle: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    fontWeight: 700
  },
  sub: {
    fontSize: 13,
    color: "#475569",
    marginTop: 4
  },
  total: {
    fontSize: 28,
    fontWeight: 900,
    marginBottom: 20
  },
  primary: {
    width: "100%",
    padding: 18,
    borderRadius: 18,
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
    borderRadius: 18,
    border: "none",
    background: "#e0e7ff",
    fontSize: 16
  }
};

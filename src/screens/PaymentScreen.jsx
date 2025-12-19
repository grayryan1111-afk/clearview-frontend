import { useLocation, useNavigate } from "react-router-dom";

export default function PaymentScreen() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};

  if (!state) {
    return <div style={{ padding: 24 }}>No payment data</div>;
  }

  const { address, total } = state;

  const stripeLink =
    "https://buy.stripe.com/test_28o9Csb5m6F8a4E9AA";

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Payment</h1>

      <div style={styles.card}>
        <strong>Property</strong>
        <div>{address}</div>
      </div>

      <div style={styles.total}>Amount Due: ${total}</div>

      <a href={stripeLink} style={styles.primary}>
        Pay with Card
      </a>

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
    fontSize: 28,
    fontWeight: 800,
    marginBottom: 20
  },
  card: {
    background: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16
  },
  total: {
    fontSize: 26,
    fontWeight: 800,
    marginBottom: 20
  },
  primary: {
    display: "block",
    width: "100%",
    padding: 18,
    borderRadius: 16,
    border: "none",
    fontSize: 18,
    fontWeight: 700,
    background: "linear-gradient(135deg,#22c55e,#38bdf8)",
    color: "#022c22",
    textAlign: "center",
    textDecoration: "none",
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

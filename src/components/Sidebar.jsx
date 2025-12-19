import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSubscription } from "../context/SubscriptionContext.jsx";

export default function Sidebar() {
  const nav = useNavigate();
  const [open, setOpen] = useState(true);
  const { plan, trialActive } = useSubscription();

  return (
    <div style={{ ...styles.sidebar, width: open ? 250 : 84 }}>
      <div style={styles.top}>
        <div style={styles.logo}>{open ? "Clearview" : "CV"}</div>
        <div style={styles.toggle} onClick={() => setOpen(!open)}>
          {open ? "◀" : "▶"}
        </div>
      </div>

      <div style={styles.planPill}>
        <div style={styles.planTop}>{open ? "Plan" : "P"}</div>
        <div style={styles.planBottom}>
          <b style={{ textTransform: "capitalize" }}>{open ? plan : plan[0].toUpperCase()}</b>
          {trialActive && open ? <span style={styles.trial}>Trial</span> : null}
        </div>
      </div>

      <Item icon="🏠" label="Dashboard" open={open} onClick={() => nav("/")} />
      <Item icon="➕" label="New Quote" open={open} onClick={() => nav("/new")} />
      <Item icon="🧠" label="AI Detect" open={open} onClick={() => nav("/ai")} />
      <Item icon="🧗" label="Rope Planner" open={open} onClick={() => nav("/rope")} />
      <Item icon="🌦️" label="Weather" open={open} onClick={() => nav("/weather")} />
      <Item icon="💸" label="Pricing" open={open} onClick={() => nav("/pricing")} />
      <Item icon="📄" label="Summary / PDF" open={open} onClick={() => nav("/summary")} />
      <Item icon="💳" label="Subscribe" open={open} onClick={() => nav("/subscribe")} />
      <Item icon="📂" label="Saved Quotes" open={open} onClick={() => nav("/quotes")} />
    </div>
  );
}

function Item({ icon, label, open, onClick }) {
  return (
    <div style={styles.item} onClick={onClick}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      {open && <span>{label}</span>}
    </div>
  );
}

const styles = {
  sidebar: {
    height: "100vh",
    padding: 18,
    background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.18))",
    backdropFilter: "blur(22px)",
    boxShadow: "20px 0 40px rgba(0,0,0,0.15)",
    transition: "width .25s ease",
    display: "flex",
    flexDirection: "column",
    gap: 10
  },
  top: { display: "flex", justifyContent: "space-between", marginBottom: 10, alignItems: "center" },
  logo: { fontWeight: 950, color: "#003c4d", letterSpacing: 0.5 },
  toggle: { cursor: "pointer", fontWeight: 950, color: "#003c4d" },
  planPill: {
    padding: 12,
    borderRadius: 18,
    background: "rgba(0,229,255,0.18)",
    border: "1px solid rgba(255,255,255,0.35)",
    color: "#003c4d",
    marginBottom: 8
  },
  planTop: { fontSize: 12, fontWeight: 900, opacity: 0.85 },
  planBottom: { display: "flex", alignItems: "center", gap: 10, marginTop: 4, fontSize: 15 },
  trial: {
    padding: "3px 10px",
    borderRadius: 999,
    background: "linear-gradient(135deg,#22c55e,#00e5ff)",
    fontWeight: 950,
    fontSize: 12
  },
  item: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    padding: "12px 14px",
    borderRadius: 16,
    cursor: "pointer",
    fontWeight: 750,
    color: "#003c4d",
    background: "linear-gradient(90deg, rgba(0,229,255,0.28), transparent)"
  }
};

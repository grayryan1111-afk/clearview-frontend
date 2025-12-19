import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";
import { useSubscription } from "../context/SubscriptionContext.jsx";

const API = "http://localhost:5000";

export default function SubscriptionScreen() {
  const { plan, trialActive, startTrial, setPlanLocal, cancelTrial } = useSubscription();

  async function checkout(planKey) {
    const r = await fetch(API + "/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planKey })
    });
    const data = await r.json();
    if (data?.url) window.location.href = data.url;
  }

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>Subscriptions</h1>
              <p style={styles.sub}>Unlock AI, Rope, Weather + PDF quotes</p>
            </div>

            <div style={styles.statusPill}>
              <div style={styles.statusTop}>Current</div>
              <div style={styles.statusBottom}>
                <b style={{ textTransform: "capitalize" }}>{plan}</b>
                {trialActive ? <span style={styles.trialTag}>Trial</span> : null}
              </div>
            </div>
          </div>

          {trialActive ? (
            <div style={styles.bannerOk}>
              🎉 Trial is active. All features are unlocked.
              <button style={styles.bannerBtn} onClick={cancelTrial}>End Trial</button>
            </div>
          ) : (
            <div style={styles.banner}>
              Start a 7-day free trial of <b>Pro</b> to unlock everything.
              <button style={styles.bannerBtn} onClick={() => startTrial("pro")}>Start Trial</button>
            </div>
          )}

          <div style={styles.grid}>
            <PlanCard
              badge="Starter"
              price="$29 / month"
              desc="Basic quoting + pricing"
              bullets={[
                "Pricing engine",
                "Saved quotes",
                "Manual inputs",
                "No AI / Rope / Weather / PDF"
              ]}
              glow="rgba(34,197,94,0.35)"
              active={plan === "starter"}
              onPrimary={() => setPlanLocal("starter")}
              primaryText={plan === "starter" ? "Current Plan" : "Use Starter (demo)"}
            />

            <PlanCard
              badge="Pro"
              price="$79 / month"
              desc="Everything most crews need"
              bullets={[
                "AI windows & floors",
                "Multi-angle Street View",
                "Rope planner",
                "7-day weather forecast",
                "PDF quotes"
              ]}
              glow="rgba(0,229,255,0.40)"
              popular
              active={plan === "pro"}
              onPrimary={() => checkout("pro")}
              primaryText="Upgrade to Pro"
              onSecondary={() => setPlanLocal("pro")}
              secondaryText="Set Pro (demo)"
            />

            <PlanCard
              badge="Commercial"
              price="$149 / month"
              desc="Strata / high-rise focused"
              bullets={[
                "Everything in Pro",
                "Commercial mode",
                "Priority support",
                "Team-ready foundations"
              ]}
              glow="rgba(168,85,247,0.40)"
              active={plan === "commercial"}
              onPrimary={() => checkout("commercial")}
              primaryText="Upgrade to Commercial"
              onSecondary={() => setPlanLocal("commercial")}
              secondaryText="Set Commercial (demo)"
            />
          </div>
        </div>
      </div>
    </Page>
  );
}

function PlanCard({
  badge,
  price,
  desc,
  bullets,
  glow,
  popular,
  active,
  onPrimary,
  primaryText,
  onSecondary,
  secondaryText
}) {
  return (
    <div style={{ ...styles.card, boxShadow: `0 30px 70px ${glow}` }}>
      <div style={styles.cardTop}>
        <div style={styles.badgeRow}>
          <span style={styles.badge}>{badge}</span>
          {popular ? <span style={styles.popular}>Most Popular</span> : null}
        </div>

        <div style={styles.price}>{price}</div>
        <div style={styles.desc}>{desc}</div>
      </div>

      <div style={styles.list}>
        {bullets.map((b, i) => (
          <div key={i} style={styles.bullet}>
            <span style={styles.check}>✓</span>
            <span>{b}</span>
          </div>
        ))}
      </div>

      <div style={styles.actions}>
        <button
          onClick={onPrimary}
          style={{
            ...styles.primary,
            opacity: active ? 0.65 : 1,
            cursor: active ? "default" : "pointer"
          }}
          disabled={active}
        >
          {primaryText}
        </button>

        {onSecondary ? (
          <button onClick={onSecondary} style={styles.secondary}>
            {secondaryText}
          </button>
        ) : null}
      </div>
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
  main: { flex: 1, padding: 36 },
  header: {
    display: "flex",
    gap: 16,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },
  title: { fontSize: 40, fontWeight: 950, color: "#003c4d", margin: 0 },
  sub: { color: "#0b2545", fontWeight: 650, marginTop: 6 },
  statusPill: {
    minWidth: 190,
    padding: "12px 14px",
    borderRadius: 22,
    background: "rgba(255,255,255,0.35)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
    color: "#003c4d"
  },
  statusTop: { fontSize: 12, fontWeight: 800, opacity: 0.85 },
  statusBottom: { display: "flex", alignItems: "center", gap: 10, marginTop: 4, fontSize: 16 },
  trialTag: {
    padding: "3px 10px",
    borderRadius: 999,
    background: "linear-gradient(135deg,#22c55e,#00e5ff)",
    color: "#003c4d",
    fontWeight: 900,
    fontSize: 12
  },
  banner: {
    padding: 18,
    borderRadius: 24,
    background: "rgba(255,255,255,0.30)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
    color: "#003c4d",
    fontWeight: 700,
    display: "flex",
    justifyContent: "space-between",
    gap: 14,
    alignItems: "center",
    marginBottom: 22
  },
  bannerOk: {
    padding: 18,
    borderRadius: 24,
    background: "linear-gradient(135deg, rgba(34,197,94,0.35), rgba(0,229,255,0.25))",
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
    color: "#003c4d",
    fontWeight: 800,
    display: "flex",
    justifyContent: "space-between",
    gap: 14,
    alignItems: "center",
    marginBottom: 22
  },
  bannerBtn: {
    border: "none",
    borderRadius: 18,
    padding: "12px 14px",
    fontWeight: 900,
    cursor: "pointer",
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: 22
  },
  card: {
    borderRadius: 30,
    background: "rgba(255,255,255,0.30)",
    backdropFilter: "blur(18px)",
    padding: 22,
    border: "1px solid rgba(255,255,255,0.35)"
  },
  cardTop: { marginBottom: 14 },
  badgeRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  badge: {
    padding: "6px 12px",
    borderRadius: 999,
    fontWeight: 900,
    color: "#003c4d",
    background: "rgba(255,255,255,0.55)"
  },
  popular: {
    padding: "6px 12px",
    borderRadius: 999,
    fontWeight: 950,
    color: "#003c4d",
    background: "linear-gradient(135deg,#00e5ff,#ffffff)"
  },
  price: { fontSize: 28, fontWeight: 950, color: "#003c4d", marginTop: 12 },
  desc: { color: "#0b2545", fontWeight: 700, marginTop: 6 },
  list: { display: "grid", gap: 10, marginTop: 14, marginBottom: 16 },
  bullet: { display: "flex", gap: 10, alignItems: "flex-start", color: "#003c4d", fontWeight: 750 },
  check: {
    width: 22,
    height: 22,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    background: "rgba(0,229,255,0.25)",
    fontWeight: 950
  },
  actions: { display: "grid", gap: 10, marginTop: 8 },
  primary: {
    border: "none",
    borderRadius: 20,
    padding: "14px 14px",
    fontWeight: 950,
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)",
    color: "#003c4d"
  },
  secondary: {
    border: "none",
    borderRadius: 20,
    padding: "14px 14px",
    fontWeight: 950,
    background: "rgba(255,255,255,0.55)",
    color: "#003c4d",
    cursor: "pointer"
  }
};

import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";
import { useSubscription } from "../context/SubscriptionContext.jsx";

export default function DashboardScreen() {
  const { plan } = useSubscription();

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <h1 style={styles.title}>Dashboard</h1>

          {plan === "starter" && (
            <div style={styles.notice}>
              You are on the <b>Starter</b> plan.  
              Upgrade to unlock AI, Rope Planner, and Weather tools.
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
  main: {
    flex: 1,
    padding: 36
  },
  title: {
    fontSize: 38,
    fontWeight: 900,
    color: "#003c4d",
    marginBottom: 20
  },
  notice: {
    padding: 22,
    borderRadius: 22,
    background: "rgba(255,255,255,0.35)",
    fontWeight: 600,
    color: "#003c4d",
    boxShadow: "0 18px 40px rgba(0,0,0,0.18)"
  }
};

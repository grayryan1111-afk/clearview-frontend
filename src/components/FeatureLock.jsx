import { useSubscription } from "../context/SubscriptionContext.jsx";

export default function FeatureLock({ feature, children }) {
  const { has } = useSubscription();

  if (has(feature)) return children;

  return (
    <div style={styles.lock}>
      <div style={styles.icon}>🔒</div>
      <div style={styles.text}>
        Upgrade to unlock this feature
      </div>
    </div>
  );
}

const styles = {
  lock: {
    padding: 24,
    borderRadius: 24,
    background: "rgba(255,255,255,0.35)",
    backdropFilter: "blur(16px)",
    textAlign: "center",
    fontWeight: 900,
    color: "#003c4d",
    boxShadow: "0 16px 36px rgba(0,0,0,0.16)"
  },
  icon: {
    fontSize: 36,
    marginBottom: 8
  },
  text: {
    fontSize: 16
  }
};

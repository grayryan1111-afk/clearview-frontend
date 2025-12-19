export default function ConfidenceBanner({ confidence }) {
  if (confidence == null) return null;

  if (confidence >= 75) {
    return (
      <div style={styles.good}>
        AI confidence is high ({confidence}%). Estimate is reliable.
      </div>
    );
  }

  return (
    <div style={styles.warn}>
      AI confidence is low ({confidence}%). Manual review recommended.
    </div>
  );
}

const styles = {
  good: {
    background: "#dcfce7",
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    fontWeight: 600,
    color: "#14532d",
  },
  warn: {
    background: "#fef3c7",
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    fontWeight: 600,
    color: "#78350f",
  },
};

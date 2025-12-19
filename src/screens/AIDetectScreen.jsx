import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";
import FeatureLock from "../components/FeatureLock.jsx";

export default function AIDetectScreen() {
  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <h1 style={styles.title}>AI Detect</h1>

          <FeatureLock feature="ai">
            <p>AI detection running…</p>
          </FeatureLock>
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
    fontSize: 36,
    fontWeight: 900,
    color: "#003c4d"
  }
};

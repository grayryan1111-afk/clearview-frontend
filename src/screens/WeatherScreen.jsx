import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";
import FeatureLock from "../components/FeatureLock.jsx";

export default function WeatherScreen() {
  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <h1 style={styles.title}>Weather</h1>

          <FeatureLock feature="weather">
            <div style={styles.unlocked}>
              7-day weather forecast unlocked
            </div>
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
  main: { flex: 1, padding: 36 },
  title: {
    fontSize: 34,
    fontWeight: 900,
    color: "#003c4d",
    marginBottom: 16
  },
  unlocked: {
    padding: 20,
    borderRadius: 24,
    background: "rgba(255,255,255,0.3)",
    fontWeight: 900,
    color: "#003c4d"
  }
};

import Sidebar from "../components/Sidebar.jsx";

export default function SavedQuotesScreen() {
  return (
    <div style={styles.app}>
      <Sidebar />
      <div style={styles.main}>
        <h1>Saved Quotes</h1>
        <p>This is where past quotes will live.</p>
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(180deg,#4facfe,#00c6ff,#e0f7ff)"
  },
  main: {
    padding: 36,
    color: "#003c4d"
  }
};

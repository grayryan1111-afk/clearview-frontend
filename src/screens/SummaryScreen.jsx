import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";
import FeatureLock from "../components/FeatureLock.jsx";

const API = "http://localhost:5000";

export default function SummaryScreen() {
  async function downloadPDF() {
    const res = await fetch(API + "/pdf/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        address: "123 Main St",
        windows: 120,
        floors: 6,
        rope: true,
        weather: "Safe",
        price: "2,480.00"
      })
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "quote.pdf";
    a.click();
  }

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />

        <div style={styles.main}>
          <h1 style={styles.title}>Quote Summary</h1>

          <FeatureLock feature="pdf">
            <button style={styles.btn} onClick={downloadPDF}>
              Download PDF Quote
            </button>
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
    color: "#003c4d",
    marginBottom: 20
  },
  btn: {
    padding: "16px 24px",
    borderRadius: 22,
    border: "none",
    fontWeight: 800,
    fontSize: 18,
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)",
    cursor: "pointer"
  }
};

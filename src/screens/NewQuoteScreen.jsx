import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Page from "../components/Page.jsx";

const API = "http://localhost:5000";

export default function NewQuoteScreen() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState(null);
  const [images, setImages] = useState(null);

  async function runVision() {
    const geo = await fetch(
      API + "/geocode?address=" + encodeURIComponent(address)
    ).then(r => r.json());

    const sv = await fetch(
      API + "/ai/streetview?lat=" + geo.lat + "&lng=" + geo.lng
    ).then(r => r.json());

    setImages(sv.images);

    const firstImage = Object.values(sv.images)[0];

    const vision = await fetch(
      API + "/vision/analyze?image=" + encodeURIComponent(firstImage)
    ).then(r => r.json());

    setResult(vision);
  }

  return (
    <Page>
      <div style={styles.app}>
        <Sidebar />
        <div style={styles.main}>
          <h1 style={styles.title}>AI Vision Detect</h1>

          <input
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="Enter address"
            style={styles.input}
          />

          <button onClick={runVision} style={styles.btn}>
            Run Vision
          </button>

          {images && (
            <div style={styles.grid}>
              {Object.values(images).map((src, i) => (
                <img key={i} src={src} style={styles.img} />
              ))}
            </div>
          )}

          {result && (
            <div style={styles.card}>
              <div>Floors: <b>{result.floors}</b></div>
              <div>Windows: <b>{result.windows}</b></div>
              <div>Balconies: <b>{result.balconies}</b></div>
              <div>Confidence: {(result.confidence * 100).toFixed(0)}%</div>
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
    fontSize: 36,
    fontWeight: 900,
    color: "#003c4d",
    marginBottom: 16
  },
  input: {
    width: "100%",
    padding: 16,
    borderRadius: 18,
    border: "none",
    marginBottom: 14
  },
  btn: {
    padding: 16,
    borderRadius: 22,
    border: "none",
    fontWeight: 800,
    background: "linear-gradient(135deg,#00e5ff,#00bcd4)",
    cursor: "pointer",
    marginBottom: 20
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: 16,
    marginBottom: 20
  },
  img: {
    width: "100%",
    borderRadius: 18
  },
  card: {
    padding: 22,
    borderRadius: 22,
    background: "rgba(255,255,255,0.3)",
    fontWeight: 600
  }
};

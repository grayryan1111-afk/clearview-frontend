import { useState } from "react";

export default function AutoDetectScreen() {
  const [windows, setWindows] = useState(0);
  const [floors, setFloors] = useState(0);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function runDetect() {
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("http://10.0.0.101:5000/ai/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageUrl: "streetview"
        })
      });

      const data = await res.json();
      setWindows(data.windows || 0);
      setFloors(data.floors || 0);
      setStatus(`AI confidence ${Math.round((data.confidence || 0) * 100)}%`);
    } catch {
      setStatus("AI failed. Backend not reachable.");
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: 20 }}>
      <button
        style={{
          width: "100%",
          padding: 16,
          borderRadius: 14,
          border: "none",
          background: "linear-gradient(135deg,#ff9800,#ff5722)",
          color: "#fff",
          fontSize: 18,
          fontWeight: 700
        }}
        onClick={runDetect}
        disabled={loading}
      >
        {loading ? "Detecting..." : "Auto-detect windows + floors"}
      </button>

      <div style={{ marginTop: 20 }}>
        <div>Windows: {windows}</div>
        <div>Floors: {floors}</div>
        <div style={{ opacity: 0.7 }}>{status}</div>
      </div>
    </div>
  );
}

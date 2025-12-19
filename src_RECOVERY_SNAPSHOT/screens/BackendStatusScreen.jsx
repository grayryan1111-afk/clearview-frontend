import { useEffect, useState } from "react";

export default function BackendStatusScreen() {
  const [status, setStatus] = useState("loading...");

  useEffect(() => {
    fetch("http://localhost:5000/api/status")
      .then(res => res.json())
      .then(data => {
        setStatus(`Backend ${data.backend}`);
      })
      .catch(() => {
        setStatus("Backend unreachable");
      });
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>Backend Connection Test</h2>
      <p>{status}</p>
    </div>
  );
}

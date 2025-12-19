import { useEffect, useState } from "react";

export default function NewQuoteScreen() {
  const [address, setAddress] = useState("");
  const [image, setImage] = useState("");
  const [windows, setWindows] = useState("");
  const [floors, setFloors] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (address.length < 6) return;
    fetch("http://127.0.0.1:5000/streetview?address=" + encodeURIComponent(address))
      .then(r => r.json())
      .then(d => setImage(d.imageUrl || ""));
  }, [address]);

  async function autoDetect() {
    const r = await fetch(
      "http://127.0.0.1:5000/ai/detect?address=" + encodeURIComponent(address)
    );
    const d = await r.json();
    setWindows(d.windows);
    setFloors(d.floors);
    setMsg(`Confidence ${d.confidence}%`);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>New Quote</h2>

      <input
        placeholder="Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />

      {image && <img src={image} style={{ width: "100%", marginTop: 10 }} />}

      <button onClick={autoDetect}>Auto Detect</button>

      <div>
        <div>Windows</div>
        <input value={windows} onChange={e => setWindows(e.target.value)} />
      </div>

      <div>
        <div>Floors</div>
        <input value={floors} onChange={e => setFloors(e.target.value)} />
      </div>

      <div>{msg}</div>
    </div>
  );
}

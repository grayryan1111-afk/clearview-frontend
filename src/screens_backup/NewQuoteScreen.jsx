import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function NewQuoteScreen() {
  const [address, setAddress] = useState("");

  return (
    <div style={{ padding: 24, color: "white" }}>
      <h2>New Quote</h2>

      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter address"
        style={{
          padding: 10,
          width: "100%",
          marginBottom: 12,
          borderRadius: 8,
        }}
      />

      <button
        onClick={() => console.log(address)}
        style={{
          padding: 12,
          borderRadius: 8,
          background: "#38bdf8",
          border: "none",
        }}
      >
        Create Quote
      </button>
    </div>
  );
}

import React from "react";
import StreetViewPreview from "./StreetViewPreview";

const API = "http://localhost:5000";

export default function QuoteSummary({ quote }) {
  if (!quote) return null;

  const openPdf = () => {
    window.open(`${API}/pdf/client/${quote.id}`, "_blank");
  };

  return (
    <div
      style={{
        padding: 24,
        minHeight: "100vh",
        background: "linear-gradient(135deg,#e0f2fe,#fef3c7)",
        fontFamily: "system-ui",
        color: "#020617"
      }}
    >
      <h1>Quote Summary</h1>
      <p>{quote.address}</p>

      <div className="card section">
        <p><strong>Floors:</strong> {quote.floors}</p>
        <p><strong>Windows:</strong> {quote.windows}</p>

        {quote.rope?.required && (
          <span className="badge badge-rope">
            Rope Access Required
          </span>
        )}
      </div>

      {/* Street View */}
      <StreetViewPreview address={quote.address} />

      <div className="section card">
        <h2>Total Estimate</h2>
        <h1>${quote.cleaning?.total}</h1>
      </div>

      <button
        className="btn-primary"
        style={{ width: "100%", marginTop: 20 }}
        onClick={openPdf}
      >
        Download PDF Estimate
      </button>
    </div>
  );
}

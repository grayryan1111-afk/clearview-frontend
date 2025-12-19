import React, { useEffect, useState } from "react";

const API = "http://localhost:5000";

export default function QuotesHistory({ onOpenQuote }) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/quotes`)
      .then(r => r.json())
      .then(data => setQuotes(data.reverse()))
      .finally(() => setLoading(false));
  }, []);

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
      <h1 style={{ fontSize: 26, marginBottom: 6 }}>
        Saved Quotes
      </h1>

      <p style={{ opacity: 0.75, marginBottom: 20 }}>
        All generated estimates are saved automatically.
      </p>

      {loading && <p>Loading quotes…</p>}

      {!loading && quotes.length === 0 && (
        <p>No quotes yet.</p>
      )}

      <div style={{ display: "grid", gap: 16 }}>
        {quotes.map(q => (
          <div
            key={q.id}
            className="card"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div>
              <strong>{q.address}</strong>
              <p style={{ fontSize: 13 }}>
                {q.floors} floors · {q.windows} windows
              </p>
              <p style={{ fontSize: 12, opacity: 0.7 }}>
                {new Date(q.createdAt).toLocaleString()}
              </p>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                className="btn-secondary"
                onClick={() => onOpenQuote(q)}
              >
                View
              </button>

              <button
                className="btn-primary"
                onClick={() =>
                  window.open(`${API}/pdf/client/${q.id}`, "_blank")
                }
              >
                PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="footer-note">
        Quotes are estimates generated via AI-assisted visual analysis.
      </div>
    </div>
  );
}

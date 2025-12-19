import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function QuotesScreen() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQuotes = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const res = await axios.get(`${API}/quotes`, { headers });
      setQuotes(res.data);
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to load quotes");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <div className="screen">
      <div className="header">
        <h2 className="title">Quotes</h2>
        <button className="refresh-btn" onClick={fetchQuotes} disabled={loading}>
          Refresh
        </button>
      </div>

      {loading && <p className="msg">Loading quotes...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && quotes.length === 0 && (
        <p className="msg">No quotes yet. Create your first one!</p>
      )}

      {!loading && !error && quotes.length > 0 && (
        <div className="list">
          {quotes.map(q => (
            <div key={q._id} className="quote-item">
              <div>
                <div className="quote-id">{q.quoteId || `#Q${q._id.slice(-6).toUpperCase()}`}</div>
                <div className="customer">{q.customerName || q.address || "Unknown Customer"}</div>
              </div>
              <div className="right">
                <div className="total">${q.total?.toFixed(2) || "0.00"}</div>
                <div className="date">{new Date(q.createdAt).toLocaleDateString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

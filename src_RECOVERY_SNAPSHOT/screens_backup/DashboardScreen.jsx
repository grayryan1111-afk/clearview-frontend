import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    quotesToday: 0,
    revenueMonth: 0,
    pendingJobs: 0,
    activeCustomers: 0
  });
  const [recentQuotes, setRecentQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("Loading dashboard...");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const [statsRes, quotesRes] = await Promise.all([
          axios.get(`${API}/dashboard/stats`, { headers }),
          axios.get(`${API}/quotes/recent`, { headers })
        ]);

        setStats(statsRes.data);
        setRecentQuotes(quotesRes.data);
        setMsg("");
      } catch {
        setMsg("Failed to load dashboard data");
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="screen">
        <h2 className="title">Dashboard</h2>
        <p className="msg">{msg}</p>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="header">
        <h2 className="title">Dashboard</h2>
        <button className="new-quote-btn">+ New Quote</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value" style={{color: "#38bdf8"}}>{stats.quotesToday}</div>
          <div className="stat-label">Quotes Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{color: "#22c55e"}}>${stats.revenueMonth.toLocaleString()}</div>
          <div className="stat-label">Revenue This Month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{color: "#f59e0b"}}>{stats.pendingJobs}</div>
          <div className="stat-label">Pending Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{color: "#a78bfa"}}>{stats.activeCustomers}</div>
          <div className="stat-label">Active Customers</div>
        </div>
      </div>

      <div className="recent-section">
        <h3 className="section-title">Recent Quotes</h3>
        {recentQuotes.length === 0 ? (
          <p className="empty">No recent quotes</p>
        ) : (
          <div className="quotes-list">
            {recentQuotes.map(q => (
              <div key={q._id} className="quote-item">
                <div>
                  <div className="quote-id">{q.quoteId}</div>
                  <div className="customer">{q.customerName || q.address}</div>
                </div>
                <div className="right">
                  <div className="total">${q.total.toFixed(2)}</div>
                  <div className="date">{new Date(q.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

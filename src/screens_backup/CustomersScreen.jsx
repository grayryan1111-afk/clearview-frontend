import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function CustomersScreen() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("Loading customers...");

  const fetchCustomers = async () => {
    setLoading(true);
    setError("");
    setMsg("Loading customers...");
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const res = await axios.get(`${API}/customers`, { headers });
      setCustomers(res.data);
      setMsg(res.data.length === 0 ? "No customers yet" : "");
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to load customers");
      setMsg("");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="screen">
      <div className="header">
        <h2 className="title">Customers</h2>
        <button className="refresh-btn" onClick={fetchCustomers} disabled={loading}>
          Refresh
        </button>
      </div>

      {loading && <p className="msg">{msg}</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && customers.length === 0 && (
        <p className="msg">No customers yet. Create your first quote!</p>
      )}

      {!loading && !error && customers.length > 0 && (
        <div className="list">
          {customers.map(c => (
            <div key={c._id} className="customer-item">
              <div>
                <div className="customer-name">{c.name || "Unnamed Customer"}</div>
                <div className="customer-address">{c.address || "No address"}</div>
              </div>
              <div className="right">
                <div className="quotes-count">{c.quotes?.length || 0} quotes</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="button">+ Add Customer</button>
    </div>
  );
}

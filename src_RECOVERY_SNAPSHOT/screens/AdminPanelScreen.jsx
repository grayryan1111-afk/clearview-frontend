import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function AdminPanelScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API}/admin/users`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch {
        alert("Access denied or failed to load users");
      }
      setLoading(false);
    };

    fetchUsers();
  }, []);

  const assignRole = async (userId, role) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API}/admin/assign-role`, { userId, newRole: role }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.map(u => u._id === userId ? { ...u, role } : u));
    } catch {
      alert("Failed to assign role");
    }
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="screen">
      <h2 className="title">Admin Panel - Role Assignment</h2>

      <div className="list">
        {users.map(user => (
          <div key={user._id} className="card">
            <p><strong>{user.email}</strong></p>
            <p>Current Role: {user.role}</p>
            <p>Company: {user.companyName || "N/A"}</p>
            <p>Joined: {new Date(user.createdAt).toLocaleDateString()}</p>

            <div className="roles">
              <button onClick={() => assignRole(user._id, "admin")} disabled={user.role === "admin"}>
                Admin
              </button>
              <button onClick={() => assignRole(user._id, "manager")} disabled={user.role === "manager"}>
                Manager
              </button>
              <button onClick={() => assignRole(user._id, "crew")} disabled={user.role === "crew"}>
                Crew
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

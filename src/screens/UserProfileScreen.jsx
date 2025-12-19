import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function UserProfileScreen() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token");

        const res = await axios.get(`${API}/user/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProfile(res.data);
      } catch (err) {
        setError("Failed to load profile");
      }
      setLoading(false);
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="screen"><p>Loading profile...</p></div>;
  if (error) return <div className="screen"><p className="error">{error}</p></div>;

  return (
    <div className="screen">
      <h2 className="title">My Profile</h2>

      <div className="card">
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{profile.email}</Text>

        <Text style={styles.label}>Company</Text>
        <Text style={styles.value}>{profile.companyName || "Not set"}</Text>

        <Text style={styles.label}>Plan</Text>
        <Text style={styles.value}>{profile.plan.toUpperCase()}</Text>

        <Text style={styles.label}>Member Since</Text>
        <Text style={styles.value}>{new Date(profile.createdAt).toLocaleDateString()}</Text>
      </div>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>
    </div>
  );
}

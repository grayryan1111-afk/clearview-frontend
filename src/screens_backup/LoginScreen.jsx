import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      navigate(from, { replace: true });
    } catch {
      setMsg("Wrong email/password");
    }
    setLoading(false);
  };

  const register = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/register`, { email, password });
      localStorage.setItem("token", res.data.token);
      navigate(from, { replace: true });
    } catch {
      setMsg("Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="login">
      <h1>CLEARVIEW</h1>

      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

      <button onClick={login} disabled={loading}>Login</button>
      <button onClick={register} disabled={loading}>Register</button>

      <p>{msg}</p>
    </div>
  );
}

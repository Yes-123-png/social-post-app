import { useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import api from "./api";
import Feed from "./pages/Feed";

function AuthPage({ mode, onAuth }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const signup = mode === "signup";

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onAuth(data.user); navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Check the server.");
    } finally { setBusy(false); }
  }

  return <main className="auth-wrap"><section className="auth-card">
    <div className="brand-mark">3W<span>Social</span></div>
    <h1>{signup ? "Create your account" : "Welcome back"}</h1>
    <p className="muted">{signup ? "Join the conversation and share an update." : "Log in to see what's happening."}</p>
    <form onSubmit={submit}>
      {signup && <label>Username<input required minLength="2" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} placeholder="Your name" /></label>}
      <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>
      <label>Password<input type="password" required minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 6 characters" /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary full" disabled={busy}>{busy ? "Please wait..." : signup ? "Create account" : "Log in"}</button>
    </form>
    <p className="switch-auth">{signup ? "Already registered?" : "New here?"} <Link to={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link></p>
  </section></main>;
}

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
  });
  function logout() { localStorage.clear(); setUser(null); }
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage mode="login" onAuth={setUser} />} />
    <Route path="/signup" element={user ? <Navigate to="/" /> : <AuthPage mode="signup" onAuth={setUser} />} />
    <Route path="/" element={user ? <Feed user={user} onLogout={logout} /> : <Navigate to="/login" />} />
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>;
}

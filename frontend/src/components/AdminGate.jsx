import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminDashboard from "./AdminDashboard";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const TOKEN_KEY = "midgardAdminToken";

function readToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function applyToken(token) {
  if (token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    try { sessionStorage.setItem(TOKEN_KEY, token); } catch { /* ignore */ }
  } else {
    delete axios.defaults.headers.common.Authorization;
    try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
  }
}

// Schützt den Admin-Bereich mit Login. Das Token gilt bis zum Schließen des Tabs.
export default function AdminGate() {
  const [token, setToken] = useState(() => {
    const t = readToken();
    if (t) applyToken(t);
    return t;
  });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Bei abgelaufenem Token automatisch abmelden
  useEffect(() => {
    const id = axios.interceptors.response.use(
      (res) => res,
      (err) => {
        if (err.response?.status === 401 && !err.config?.url?.includes("/auth/login")) {
          applyToken(null);
          setToken(null);
          setError("Sitzung abgelaufen, bitte neu anmelden.");
        }
        return Promise.reject(err);
      }
    );
    return () => axios.interceptors.response.eject(id);
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${apiUrl}/auth/login`, { username, password });
      applyToken(res.data.token);
      setToken(res.data.token);
      setPassword("");
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Benutzername oder Passwort falsch."
          : "Anmeldung nicht möglich. Ist der Server erreichbar?"
      );
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    applyToken(null);
    setToken(null);
  }

  if (token) {
    return (
      <>
        <button
          onClick={logout}
          style={{
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: 150,
            padding: "10px 18px",
            background: "#1b1816",
            color: "#fff",
            border: "1px solid #d4af37",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Abmelden
        </button>
        <AdminDashboard />
      </>
    );
  }

  const inputStyle = {
    width: "100%",
    padding: 12,
    marginBottom: 16,
    background: "#0d0c0a",
    border: "1px solid #333",
    borderRadius: 8,
    color: "#fff",
    fontSize: 16,
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 16px 60px",
        background: "linear-gradient(135deg, #1b1816 0%, #0d0c0a 100%)",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "min(400px, 100%)",
          background: "#151210",
          padding: 32,
          borderRadius: 16,
          border: "1px solid #333",
        }}
      >
        <h1 style={{ fontSize: 28, marginBottom: 24, textAlign: "center", color: "#d4af37" }}>
          Admin-Login
        </h1>
        <label htmlFor="admin-user" style={{ display: "block", marginBottom: 6 }}>Benutzername</label>
        <input
          id="admin-user"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={inputStyle}
        />
        <label htmlFor="admin-pass" style={{ display: "block", marginBottom: 6 }}>Passwort</label>
        <input
          id="admin-pass"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />
        {error && (
          <p role="alert" style={{ color: "#ff6b6b", marginBottom: 16 }}>{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 14,
            background: "linear-gradient(135deg, #f4e5c2 0%, #d4af37 50%, #f4e5c2 100%)",
            border: "none",
            borderRadius: 8,
            fontWeight: 700,
            color: "#0d0c0a",
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Anmelden …" : "Anmelden"}
        </button>
      </form>
    </section>
  );
}

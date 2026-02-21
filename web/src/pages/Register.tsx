import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import * as api from "../api";
import { useAuth } from "../AuthContext";

// This page is not currently used in the app, but it can be used as a standalone registration page if desired. 
// The main app currently handles login inline for simplicity.
export default function Register() {
  const nav = useNavigate();
  const { refresh } = useAuth();
  const [name, setName] = useState("Test User");
  const [email, setEmail] = useState("new@example.com");
  const [password, setPassword] = useState("password123");
  const [err, setErr] = useState("");

  return (
    <div style={{ padding: 24 }}>
      <h1>Register</h1>
      <div style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
        <button
          onClick={async () => {
            setErr("");
            try {
              await api.register(name, email, password);
              await refresh();
              nav("/games");
            } catch (e: any) {
              setErr(e?.message ?? String(e));
            }
          }}
        >
          Create account
        </button>
        {err && <div>{err}</div>}
        <Link to="/login">Back to login</Link>
      </div>
    </div>
  );
}
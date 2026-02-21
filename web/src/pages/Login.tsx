import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

// This page is not currently used in the app, but it can be used as a standalone login page if desired. 
// The main app currently handles login inline for simplicity.
export default function Login() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password123");
  const [err, setErr] = useState("");

  return (
    <div style={{ padding: 24 }}>
      <h1>Login</h1>
      <div style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
        <button
          onClick={async () => {
            setErr("");
            try {
              await login(email, password);
              nav("/games");
            } catch (e: any) {
              setErr(e?.message ?? String(e));
            }
          }}
        >
          Login
        </button>
        {err && <div>{err}</div>}
        <Link to="/register">Create account</Link>
      </div>
    </div>
  );
}
import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const containerStyle: React.CSSProperties = { maxWidth: 400, margin: "80px auto", padding: 32, background: "#fff", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", border: "1px solid #ddd", borderRadius: 8, fontSize: "1rem", outline: "none" };
const btnStyle: React.CSSProperties = { width: "100%", padding: "12px", background: "#e94560", color: "#fff", border: "none", borderRadius: 8, fontSize: "1rem", fontWeight: 700, cursor: "pointer" };

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch {
      setError("Pogrešan email ili lozinka");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: "center", marginBottom: 24, color: "#1a1a2e" }}>Prijava</h2>
      {error && <p style={{ color: "#e94560", textAlign: "center", marginBottom: 12 }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label htmlFor="email" style={{ fontSize: "0.9rem", color: "#666", display: "block", marginBottom: 4 }}>Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} required />
        </div>
        <div>
          <label htmlFor="password" style={{ fontSize: "0.9rem", color: "#666", display: "block", marginBottom: 4 }}>Lozinka</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} required />
        </div>
        <button type="submit" style={btnStyle}>Prijavi se</button>
      </form>
      <p style={{ textAlign: "center", marginTop: 16, fontSize: "0.9rem", color: "#888" }}>
        Nemaš nalog? <Link to="/register" style={{ color: "#e94560" }}>Registruj se</Link>
      </p>
    </div>
  );
}

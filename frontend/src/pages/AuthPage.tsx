import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

function FloatingInput({ id, type, value, onChange, label, required, minLength }: {
  id: string; type: string; value: string; onChange: (v: string) => void;
  label: string; required?: boolean; minLength?: number;
}) {
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="floating-group">
      <input
        id={id}
        type={isPassword && showPw ? "text" : type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        required={required}
        minLength={minLength}
        autoComplete={isPassword ? "current-password" : undefined}
      />
      <label htmlFor={id}>{label}</label>
      {isPassword && (
        <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)} aria-label={showPw ? "Sakrij lozinku" : "Prikaži lozinku"}>
          <EyeIcon open={showPw} />
        </button>
      )}
    </div>
  );
}

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(loginEmail, loginPassword);
      navigate("/");
    } catch {
      setError("Pogrešan email ili lozinka");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(regName, regEmail, regPassword);
      navigate("/");
    } catch {
      setError("Greška pri registraciji. Možda email već postoji.");
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => { setError(""); setIsSignUp(!isSignUp); };

  const socialIcons = (
    <div className="social-icons">
      <a href="#" className="social-icon" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      </a>
      <a href="#" className="social-icon" aria-label="Google" onClick={(e) => e.preventDefault()}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      </a>
      <a href="#" className="social-icon" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      </a>
    </div>
  );

  return (
    <div className="auth-page">
      <div className={`auth-container ${isSignUp ? "right-panel-active" : ""}`}>
        {/* Sign Up Form */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleRegister}>
            <h1>Kreiraj nalog</h1>
            {socialIcons}
            {error && isSignUp && <p className="auth-error">{error}</p>}
            <FloatingInput id="reg-name" type="text" value={regName} onChange={setRegName} label="Ime i prezime" required />
            <FloatingInput id="reg-email" type="email" value={regEmail} onChange={setRegEmail} label="Email adresa" required />
            <FloatingInput id="reg-password" type="password" value={regPassword} onChange={setRegPassword} label="Lozinka" required minLength={6} />
            <button type="submit" className="auth-btn solid" disabled={loading}>
              {loading ? <span className="spinner" /> : "Registruj se"}
            </button>
          </form>
        </div>

        {/* Sign In Form */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleLogin}>
            <h1>Prijava</h1>
            {socialIcons}
            {error && !isSignUp && <p className="auth-error">{error}</p>}
            <FloatingInput id="login-email" type="email" value={loginEmail} onChange={setLoginEmail} label="Email adresa" required />
            <FloatingInput id="login-password" type="password" value={loginPassword} onChange={setLoginPassword} label="Lozinka" required />
            <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>Zaboravio si lozinku?</a>
            <button type="submit" className="auth-btn solid" disabled={loading}>
              {loading ? <span className="spinner" /> : "Prijavi se"}
            </button>
          </form>
        </div>

        {/* Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Dobro došao!</h1>
              <p>Već imaš nalog? Prijavi se i nastavi pratiti troškove.</p>
              <button className="auth-btn ghost" onClick={toggle}>Prijavi se</button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Zdravo!</h1>
              <p>Nemaš nalog? Registruj se i počni pratiti svoje troškove.</p>
              <button className="auth-btn ghost" onClick={toggle}>Registruj se</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

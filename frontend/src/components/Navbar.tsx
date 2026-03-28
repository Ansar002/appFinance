import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const styles: Record<string, React.CSSProperties> = {
  nav: { background: "#1a1a2e", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 },
  brand: { color: "#e94560", fontSize: "1.3rem", fontWeight: 700, textDecoration: "none" },
  links: { display: "flex", gap: "1.5rem", alignItems: "center" },
  link: { color: "#eee", textDecoration: "none", fontSize: "0.95rem" },
  btn: { background: "none", border: "1px solid #e94560", color: "#e94560", padding: "6px 16px", borderRadius: 6, cursor: "pointer", fontSize: "0.9rem" },
  userName: { color: "#aaa", fontSize: "0.9rem" },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>💰 Expense Tracker</Link>
      {user ? (
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Dashboard</Link>
          <Link to="/expenses" style={styles.link}>Troškovi</Link>
          <span style={styles.userName}>{user.name}</span>
          <button onClick={handleLogout} style={styles.btn}>Odjava</button>
        </div>
      ) : (
        <div style={styles.links}>
          <Link to="/login" style={styles.link}>Prijava</Link>
          <Link to="/register" style={styles.link}>Registracija</Link>
        </div>
      )}
    </nav>
  );
}

import { useState, useEffect } from "react";
import api from "../services/api";
import PieChart from "../components/charts/PieChart";
import LineChart from "../components/charts/LineChart";

interface Stats {
  total: number;
  byCategory: { name: string; color: string; total: number }[];
  byDay: { date: string; amount: number }[];
}

const cardStyle: React.CSSProperties = { background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" };

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.get("/expenses/stats").then((r) => setStats(r.data));
  }, []);

  if (!stats) return <p style={{ textAlign: "center", padding: 40 }}>Učitavanje...</p>;

  const monthName = new Date().toLocaleDateString("bs-BA", { month: "long", year: "numeric" });

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "1.6rem", color: "#1a1a2e", marginBottom: 8 }}>Dashboard</h1>
      <p style={{ color: "#888", marginBottom: 24 }}>Pregled za {monthName}</p>

      <div style={{ ...cardStyle, background: "linear-gradient(135deg, #e94560, #6366f1)", color: "#fff", marginBottom: 24, textAlign: "center" }}>
        <p style={{ fontSize: "0.9rem", opacity: 0.9 }}>Ukupni troškovi ovog mjeseca</p>
        <p style={{ fontSize: "2.5rem", fontWeight: 800 }}>{stats.total.toFixed(2)} KM</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 16, color: "#1a1a2e" }}>Po kategorijama</h3>
          <PieChart data={stats.byCategory} />
        </div>
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 16, color: "#1a1a2e" }}>Po danima</h3>
          <LineChart data={stats.byDay} />
        </div>
      </div>
    </div>
  );
}

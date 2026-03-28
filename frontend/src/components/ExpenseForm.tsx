import { useState, useEffect, FormEvent } from "react";
import api from "../services/api";

interface Category {
  id: number;
  name: string;
  color: string;
}

interface Props {
  onSaved: () => void;
  editing?: { id: number; amount: number; description: string; date: string; categoryId: number } | null;
  onCancel?: () => void;
}

const formStyle: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" };
const inputStyle: React.CSSProperties = { padding: "8px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: "0.95rem", outline: "none" };
const btnStyle: React.CSSProperties = { padding: "8px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600 };

export default function ExpenseForm({ onSaved, editing, onCancel }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [categoryId, setCategoryId] = useState("");
  const [newCat, setNewCat] = useState("");

  useEffect(() => {
    api.get("/categories").then((r) => setCategories(r.data));
  }, []);

  useEffect(() => {
    if (editing) {
      setAmount(String(editing.amount));
      setDescription(editing.description);
      setDate(editing.date.split("T")[0]);
      setCategoryId(String(editing.categoryId));
    }
  }, [editing]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const data = { amount, description, date, categoryId };
    if (editing) {
      await api.put(`/expenses/${editing.id}`, data);
    } else {
      await api.post("/expenses", data);
    }
    setAmount(""); setDescription(""); setDate(new Date().toISOString().split("T")[0]); setCategoryId("");
    onSaved();
  };

  const addCategory = async () => {
    if (!newCat.trim()) return;
    const res = await api.post("/categories", { name: newCat });
    setCategories([...categories, res.data]);
    setCategoryId(String(res.data.id));
    setNewCat("");
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label htmlFor="amount" style={{ fontSize: "0.85rem", color: "#666" }}>Iznos (KM)</label>
        <input id="amount" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ ...inputStyle, width: 120 }} required />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label htmlFor="description" style={{ fontSize: "0.85rem", color: "#666" }}>Opis</label>
        <input id="description" type="text" value={description} onChange={(e) => setDescription(e.target.value)} style={{ ...inputStyle, width: 200 }} required />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label htmlFor="date" style={{ fontSize: "0.85rem", color: "#666" }}>Datum</label>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} style={inputStyle} required />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label htmlFor="category" style={{ fontSize: "0.85rem", color: "#666" }}>Kategorija</label>
        <select id="category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} style={{ ...inputStyle, width: 160 }} required>
          <option value="">Odaberi...</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
        <input type="text" placeholder="Nova kategorija" value={newCat} onChange={(e) => setNewCat(e.target.value)} style={{ ...inputStyle, width: 140 }} aria-label="Nova kategorija" />
        <button type="button" onClick={addCategory} style={{ ...btnStyle, background: "#6366f1" }}>+</button>
      </div>
      <button type="submit" style={btnStyle}>{editing ? "Ažuriraj" : "Dodaj"}</button>
      {editing && onCancel && <button type="button" onClick={onCancel} style={{ ...btnStyle, background: "#888" }}>Otkaži</button>}
    </form>
  );
}

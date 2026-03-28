import { useState, useEffect } from "react";
import api from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

interface Expense {
  id: number;
  amount: number;
  description: string;
  date: string;
  categoryId: number;
  category: { name: string; color: string };
}

export default function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editing, setEditing] = useState<Expense | null>(null);

  const load = () => {
    api.get("/expenses").then((r) => setExpenses(r.data));
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "1.6rem", color: "#1a1a2e", marginBottom: 20 }}>Troškovi</h1>
      <ExpenseForm
        onSaved={() => { load(); setEditing(null); }}
        editing={editing}
        onCancel={() => setEditing(null)}
      />
      <div style={{ marginTop: 24 }}>
        <ExpenseList expenses={expenses} onEdit={setEditing} onDeleted={load} />
      </div>
    </div>
  );
}

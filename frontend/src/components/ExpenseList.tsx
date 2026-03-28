import api from "../services/api";

interface Expense {
  id: number;
  amount: number;
  description: string;
  date: string;
  categoryId: number;
  category: { name: string; color: string };
}

interface Props {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDeleted: () => void;
}

const tableStyle: React.CSSProperties = { width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" };
const thStyle: React.CSSProperties = { textAlign: "left", padding: "12px 16px", background: "#1a1a2e", color: "#fff", fontSize: "0.85rem", fontWeight: 600 };
const tdStyle: React.CSSProperties = { padding: "10px 16px", borderBottom: "1px solid #f0f0f0", fontSize: "0.9rem" };
const btnSmall: React.CSSProperties = { padding: "4px 12px", border: "none", borderRadius: 6, cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 };

export default function ExpenseList({ expenses, onEdit, onDeleted }: Props) {
  const handleDelete = async (id: number) => {
    if (!confirm("Obrisati ovaj trošak?")) return;
    await api.delete(`/expenses/${id}`);
    onDeleted();
  };

  if (expenses.length === 0) {
    return <p style={{ textAlign: "center", color: "#888", padding: 40 }}>Nema troškova za prikaz.</p>;
  }

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          <th style={thStyle}>Datum</th>
          <th style={thStyle}>Opis</th>
          <th style={thStyle}>Kategorija</th>
          <th style={thStyle}>Iznos</th>
          <th style={thStyle}>Akcije</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td style={tdStyle}>{new Date(e.date).toLocaleDateString("bs-BA")}</td>
            <td style={tdStyle}>{e.description}</td>
            <td style={tdStyle}>
              <span style={{ background: e.category.color + "22", color: e.category.color, padding: "2px 10px", borderRadius: 12, fontSize: "0.85rem", fontWeight: 600 }}>
                {e.category.name}
              </span>
            </td>
            <td style={{ ...tdStyle, fontWeight: 700 }}>{e.amount.toFixed(2)} KM</td>
            <td style={tdStyle}>
              <button onClick={() => onEdit(e)} style={{ ...btnSmall, background: "#e0e7ff", color: "#6366f1", marginRight: 6 }}>Uredi</button>
              <button onClick={() => handleDelete(e.id)} style={{ ...btnSmall, background: "#fee2e2", color: "#e94560" }}>Obriši</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

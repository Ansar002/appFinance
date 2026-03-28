import { PieChart as RPieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Props {
  data: { name: string; color: string; total: number }[];
}

export default function PieChart({ data }: Props) {
  if (data.length === 0) return <p style={{ color: "#888", textAlign: "center" }}>Nema podataka</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RPieChart>
        <Pie data={data} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
          {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
        </Pie>
        <Tooltip formatter={(value: number) => `${value.toFixed(2)} KM`} />
        <Legend />
      </RPieChart>
    </ResponsiveContainer>
  );
}

import { LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface Props {
  data: { date: string; amount: number }[];
}

export default function LineChart({ data }: Props) {
  if (data.length === 0) return <p style={{ color: "#888", textAlign: "center" }}>Nema podataka</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RLineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value: number) => `${value.toFixed(2)} KM`} />
        <Line type="monotone" dataKey="amount" stroke="#e94560" strokeWidth={2} dot={{ fill: "#e94560" }} />
      </RLineChart>
    </ResponsiveContainer>
  );
}

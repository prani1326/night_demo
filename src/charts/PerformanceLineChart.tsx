import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function PerformanceLineChart({ data }: { data: Array<{ name: string; cgpa: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis domain={[0, 10]} stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
        <Line type="monotone" dataKey="cgpa" stroke="#fbbf24" strokeWidth={3} dot={{ fill: '#fbbf24' }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

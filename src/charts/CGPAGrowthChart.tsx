import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function CGPAGrowthChart({ data }: { data: Array<{ name: string; cgpa: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 12, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="cgpaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis domain={[0, 10]} stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
        <Area type="monotone" dataKey="cgpa" stroke="#fbbf24" fill="url(#cgpaGradient)" strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

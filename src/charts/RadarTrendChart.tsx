import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export function RadarTrendChart({ data }: { data: Array<{ subject: string; score: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data} outerRadius={110}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="subject" stroke="#94a3b8" />
        <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} />
        <Radar name="Performance" dataKey="score" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.3} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

import { ChartCard } from './ChartCard';

export function LeaderboardCard({ data }: { data: Array<{ name: string; cgpa: number; percentile: number }> }) {
  return (
    <ChartCard title="Anonymous leaderboard">
      <div className="space-y-3">
        {data.map((entry, idx) => (
          <div key={entry.name} className="grid gap-3 rounded-3xl border border-white/10 bg-slate-900/60 p-4 sm:grid-cols-[1.4fr_0.8fr_0.8fr]">
            <span className="font-semibold text-white">{entry.name}</span>
            <span className="text-slate-300">CGPA {entry.cgpa.toFixed(2)}</span>
            <span className="text-amber">{entry.percentile}%ile</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

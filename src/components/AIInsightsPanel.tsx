import { motion } from 'framer-motion';

export function AIInsightsPanel({ insights }: { insights: string[] }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-glow">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">AI insights</p>
          <h2 className="mt-2 text-xl font-semibold">Personalized academic recommendations</h2>
        </div>
      </div>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <p key={index} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-200">
            {insight}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';

interface Props {
  label: string;
  value: string;
  description: string;
  accent?: string;
}

const accentClasses: Record<string, string> = {
  amber: 'text-amber-300',
  gold: 'text-yellow-300',
  slate: 'text-slate-200'
};

export function StatCard({ label, value, description, accent = 'amber' }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-glow"
    >
      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <h3 className={`mt-4 text-4xl font-semibold ${accentClasses[accent] || accentClasses.amber}`}>{value}</h3>
      <p className="mt-3 text-sm text-slate-300">{description}</p>
    </motion.div>
  );
}

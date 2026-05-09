import { motion } from 'framer-motion';
import type React from 'react';

export function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section whileHover={{ y: -6 }} className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      {children}
    </motion.section>
  );
}

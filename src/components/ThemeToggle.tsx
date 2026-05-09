import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-amber transition hover:border-amber/40 hover:bg-amber/10"
    >
      <motion.span animate={{ rotate: theme === 'dark' ? 0 : 360 }} transition={{ duration: 0.5 }}>
        {theme === 'dark' ? '🌙' : '☀️'}
      </motion.span>
      {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
    </button>
  );
}

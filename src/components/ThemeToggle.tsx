import { motion } from 'motion/react';
import { ICONS } from '../icons';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm"
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? (
        <ICONS.Moon className="w-5 h-5" />
      ) : (
        <ICONS.Sun className="w-5 h-5" />
      )}
    </motion.button>
  );
}

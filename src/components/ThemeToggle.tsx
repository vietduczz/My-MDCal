import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function ThemeToggle({ isDark, onToggle, compact = false }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối (Trực đêm)'}
      title={isDark ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối (Trực đêm)'}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-teal-400 hover:text-teal-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-amber-400" />
          {!compact && <span>Chế độ sáng</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-indigo-600" />
          {!compact && <span>Trực đêm</span>}
        </>
      )}
    </button>
  );
}

import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  compact?: boolean;
  variant?: 'default' | 'sidebar';
}

export function ThemeToggle({
  isDark,
  onToggle,
  compact = false,
  variant = 'default',
}: ThemeToggleProps) {
  const variantClasses =
    variant === 'sidebar'
      ? 'border-white/20 bg-white/10 text-white hover:border-teal-300/60 hover:bg-white/15'
      : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-teal-500 dark:hover:text-teal-300';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối (Trực đêm)'}
      title={isDark ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối (Trực đêm)'}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-2xs transition active:scale-[0.98] ${variantClasses}`}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-amber-300" />
          {!compact && <span>Chế độ sáng</span>}
        </>
      ) : (
        <>
          <Moon
            className={`h-4 w-4 ${
              variant === 'sidebar' ? 'text-teal-200' : 'text-indigo-600'
            }`}
          />
          {!compact && <span>Trực đêm</span>}
        </>
      )}
    </button>
  );
}

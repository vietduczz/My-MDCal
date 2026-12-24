import type { Tone } from '../types';

export const TONE_BADGE_CLASSES: Record<Tone, string> = {
  violet:
    'bg-violet-50 text-violet-800 border-violet-200/90 dark:bg-violet-500/15 dark:text-violet-200 dark:border-violet-400/30',
  rose:
    'bg-rose-50 text-rose-800 border-rose-200/90 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-400/30',
  emerald:
    'bg-emerald-50 text-emerald-800 border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/30',
  sky:
    'bg-sky-50 text-sky-800 border-sky-200/90 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30',
  amber:
    'bg-amber-50 text-amber-900 border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-200 dark:border-amber-400/30',
  orange:
    'bg-orange-50 text-orange-800 border-orange-200/90 dark:bg-orange-500/15 dark:text-orange-200 dark:border-orange-400/30',
  slate:
    'bg-slate-100 text-slate-800 border-slate-200/90 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700',
};

export const TONE_BORDER_CLASSES: Record<Tone, string> = {
  violet: 'border-l-violet-500 dark:border-l-violet-400',
  rose: 'border-l-rose-500 dark:border-l-rose-400',
  emerald: 'border-l-emerald-500 dark:border-l-emerald-400',
  sky: 'border-l-sky-500 dark:border-l-sky-400',
  amber: 'border-l-amber-500 dark:border-l-amber-400',
  orange: 'border-l-orange-500 dark:border-l-orange-400',
  slate: 'border-l-slate-400 dark:border-l-slate-500',
};

export const DARK_SAFE_INPUT_CLASS =
  'w-full rounded-xl border border-slate-200/95 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-2xs transition-all duration-150 hover:border-slate-300 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700/90 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-violet-400 dark:focus:bg-slate-900 dark:focus:ring-violet-400/25';

export const DARK_SAFE_OPTION_CLASS =
  'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100';

export function getToggleChipClasses(
  checked: boolean,
  accent: 'violet' | 'rose' | 'amber' = 'violet'
): string {
  if (!checked) {
    return 'border-slate-200/90 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/90 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/80';
  }
  if (accent === 'rose') {
    return 'border-rose-400 bg-rose-50/90 text-rose-950 shadow-2xs ring-1 ring-rose-400/25 dark:border-rose-400/60 dark:bg-rose-950/60 dark:text-rose-100 dark:ring-rose-400/20';
  }
  if (accent === 'amber') {
    return 'border-amber-400 bg-amber-50/90 text-amber-950 shadow-2xs ring-1 ring-amber-400/25 dark:border-amber-400/60 dark:bg-amber-950/60 dark:text-amber-100 dark:ring-amber-400/20';
  }
  return 'border-violet-400 bg-violet-50/90 text-violet-950 shadow-2xs ring-1 ring-violet-400/25 dark:border-violet-400/60 dark:bg-violet-950/60 dark:text-violet-100 dark:ring-violet-400/20';
}

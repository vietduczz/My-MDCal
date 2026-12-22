import type { Tone } from '../types';

export const TONE_BADGE_CLASSES: Record<Tone, string> = {
  violet:
    'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-500/35',
  rose:
    'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-500/35',
  emerald:
    'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-500/35',
  sky:
    'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-500/35',
  amber:
    'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-500/35',
  orange:
    'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-500/35',
  slate:
    'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-700/60 dark:text-slate-200 dark:border-slate-600/60',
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
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 shadow-2xs transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/25 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:bg-slate-900';

export const DARK_SAFE_OPTION_CLASS =
  'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100';

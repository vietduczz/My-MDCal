import type { BadgeTone } from '../types';

export function getToneBadgeClasses(tone: BadgeTone): string {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-200 dark:ring-emerald-400/30';
    case 'sky':
      return 'bg-sky-100 text-sky-900 ring-1 ring-sky-200 dark:bg-sky-500/20 dark:text-sky-200 dark:ring-sky-400/30';
    case 'amber':
      return 'bg-amber-100 text-amber-950 ring-1 ring-amber-200 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/30';
    case 'rose':
      return 'bg-rose-100 text-rose-900 ring-1 ring-rose-200 dark:bg-rose-500/20 dark:text-rose-200 dark:ring-rose-400/30';
    case 'purple':
      return 'bg-purple-100 text-purple-900 ring-1 ring-purple-200 dark:bg-purple-500/20 dark:text-purple-200 dark:ring-purple-400/30';
    case 'orange':
      return 'bg-orange-100 text-orange-950 ring-1 ring-orange-200 dark:bg-orange-500/20 dark:text-orange-200 dark:ring-orange-400/30';
    case 'slate':
    default:
      return 'bg-slate-200/80 text-slate-800 ring-1 ring-slate-300/80 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700';
  }
}

export function getToneCardClasses(tone: BadgeTone): string {
  switch (tone) {
    case 'emerald':
      return 'border-emerald-200/90 bg-emerald-50/55 dark:border-emerald-500/30 dark:bg-emerald-950/25';
    case 'sky':
      return 'border-sky-200/90 bg-sky-50/55 dark:border-sky-500/30 dark:bg-sky-950/25';
    case 'amber':
      return 'border-amber-200/90 bg-amber-50/55 dark:border-amber-500/30 dark:bg-amber-950/25';
    case 'rose':
      return 'border-rose-200/90 bg-rose-50/55 dark:border-rose-500/30 dark:bg-rose-950/25';
    case 'purple':
      return 'border-purple-200/90 bg-purple-50/55 dark:border-purple-500/30 dark:bg-purple-950/25';
    case 'orange':
      return 'border-orange-200/90 bg-orange-50/55 dark:border-orange-500/30 dark:bg-orange-950/25';
    case 'slate':
    default:
      return 'border-slate-200/90 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/55';
  }
}

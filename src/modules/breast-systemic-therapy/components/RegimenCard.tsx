import { AlertOctagon, Calendar, Pill, ShieldAlert, Sparkles } from 'lucide-react';
import type { RecommendedRegimen } from '../types';
import { TONE_BADGE_CLASSES } from './toneStyles';

interface RegimenCardProps {
  regimen: RecommendedRegimen;
  index?: number;
}

export function RegimenCard({ regimen, index }: RegimenCardProps) {
  const accentBorder =
    regimen.tier === 'preferred_nccn'
      ? 'border-violet-200/90 dark:border-violet-500/35'
      : regimen.tier === 'alternative_byt'
        ? 'border-emerald-200/90 dark:border-emerald-500/35'
        : 'border-sky-200/90 dark:border-sky-500/35';

  const headerBg =
    regimen.tier === 'preferred_nccn'
      ? 'bg-gradient-to-r from-violet-50/90 to-fuchsia-50/50 dark:from-violet-950/45 dark:to-slate-900'
      : regimen.tier === 'alternative_byt'
        ? 'bg-gradient-to-r from-emerald-50/80 to-teal-50/40 dark:from-emerald-950/40 dark:to-slate-900'
        : 'bg-gradient-to-r from-sky-50/80 to-indigo-50/40 dark:from-sky-950/40 dark:to-slate-900';

  const tierPillClass =
    regimen.tier === 'preferred_nccn'
      ? 'bg-violet-600 text-white dark:bg-violet-500 dark:text-white'
      : regimen.tier === 'alternative_byt'
        ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
        : 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950';

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition dark:bg-slate-900/90 ${accentBorder}`}
    >
      {/* Header */}
      <div className={`border-b border-slate-200/80 px-4 py-3.5 sm:px-5 dark:border-slate-800 ${headerBg}`}>
        <div className="flex flex-wrap items-center gap-2">
          {typeof index === 'number' && (
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-900 px-1.5 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
              {index + 1}
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${tierPillClass}`}
          >
            {regimen.tierLabel}
          </span>
          {regimen.isNew2026 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-600 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-fuchsia-500">
              <Sparkles className="h-3 w-3" />
              Mới 2026
            </span>
          )}
          <span className="inline-flex items-center rounded-full border border-slate-300/80 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
            {regimen.evidenceBadge}
          </span>
        </div>

        <h4 className="mt-2 text-base font-extrabold leading-snug text-slate-900 sm:text-lg dark:text-slate-50">
          {regimen.name}
        </h4>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {regimen.rationale}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 ring-1 ring-slate-200 dark:bg-slate-800/90 dark:ring-slate-700">
            <Calendar className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <span>{regimen.cycleSummary}</span>
          </span>
        </div>
      </div>

      {/* Caution Banner (e.g. ILD Red Flag) */}
      {regimen.cautionBanner && (
        <div className="flex items-start gap-2.5 border-b border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900 sm:px-5 dark:border-rose-500/35 dark:bg-rose-950/60 dark:text-rose-100">
          <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <p className="leading-relaxed">{regimen.cautionBanner}</p>
        </div>
      )}

      {/* Individual Drug Rows — Each Drug Clearly on Its Own Separate Spacious Row */}
      <div className="px-4 py-4 sm:px-5">
        <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Pill className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
          <span>Chi tiết từng thuốc & Liều tính sẵn cho bệnh nhân ({regimen.drugs.length} dòng thuốc)</span>
        </div>

        <div className="space-y-3">
          {regimen.drugs.map((drug) => (
            <div
              key={drug.id}
              className="rounded-xl border border-slate-200/90 bg-slate-50/75 p-3.5 transition hover:border-violet-300 dark:border-slate-700/80 dark:bg-slate-800/55 dark:hover:border-violet-500/50"
            >
              {drug.phase && (
                <div className="mb-1.5">
                  <span className="inline-flex rounded-md bg-violet-100 px-2 py-0.5 text-[11px] font-bold text-violet-800 dark:bg-violet-500/25 dark:text-violet-200">
                    {drug.phase}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 sm:text-[15px] dark:text-slate-50">
                    {drug.name}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      Liều chuẩn:
                    </span>{' '}
                    {drug.standardFormula}
                  </div>
                </div>

                {/* Prominent Patient-Calculated Dose Box */}
                <div className="shrink-0 rounded-xl border border-violet-300/90 bg-violet-50 px-3.5 py-2 sm:text-right dark:border-violet-400/40 dark:bg-violet-950/60">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    Liều cho BN này
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-violet-900 sm:text-base dark:text-violet-100">
                    {drug.calculatedDose}
                  </div>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200/70 pt-2 text-xs text-slate-600 dark:border-slate-700/70 dark:text-slate-300">
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Đường dùng:</strong>{' '}
                  {drug.route}
                </span>
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Lịch dùng:</strong>{' '}
                  {drug.schedule}
                </span>
              </div>

              {drug.highlightNote && (
                <p className="mt-1.5 text-xs font-medium text-amber-800 dark:text-amber-200">
                  → {drug.highlightNote}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* G-CSF & Clinical Notes Footer */}
        <div className="mt-4 space-y-2.5">
          <div
            className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed ${TONE_BADGE_CLASSES[regimen.gcsfTone]}`}
          >
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{regimen.gcsfBanner}</span>
          </div>

          {regimen.clinicalNotes.length > 0 && (
            <ul className="space-y-1.5 pl-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {regimen.clinicalNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

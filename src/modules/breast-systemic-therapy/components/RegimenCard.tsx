import {
  AlertOctagon,
  Calendar,
  Clock,
  Pill,
  ShieldAlert,
  Sparkles,
  Syringe,
} from 'lucide-react';
import type { RecommendedRegimen } from '../types';
import { TONE_BADGE_CLASSES } from './toneStyles';

interface RegimenCardProps {
  regimen: RecommendedRegimen;
  index?: number;
}

export function RegimenCard({ regimen, index }: RegimenCardProps) {
  const tierStyles =
    regimen.tier === 'preferred_nccn'
      ? {
          cardBorder:
            'border-slate-200/95 hover:border-violet-300/90 dark:border-slate-800 dark:hover:border-violet-500/45',
          topBar:
            'bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 dark:from-violet-500 dark:via-purple-400 dark:to-fuchsia-400',
          headerBg:
            'bg-gradient-to-b from-violet-50/55 via-white to-white dark:from-violet-950/35 dark:via-slate-900 dark:to-slate-900',
          tierPill:
            'bg-violet-600 text-white shadow-2xs dark:bg-violet-500 dark:text-white',
          rankBg:
            'bg-violet-100 text-violet-900 ring-1 ring-violet-300/70 dark:bg-violet-500/20 dark:text-violet-100 dark:ring-violet-400/35',
          doseBox:
            'border-violet-200/90 bg-gradient-to-br from-violet-50 to-indigo-50/70 ring-1 ring-violet-500/10 dark:border-violet-400/35 dark:from-violet-950/75 dark:to-indigo-950/60 dark:ring-violet-400/15',
          doseLabel: 'text-violet-700 dark:text-violet-300',
          doseValue: 'text-violet-950 dark:text-violet-50',
          bullet: 'bg-violet-500',
        }
      : regimen.tier === 'alternative_byt'
        ? {
            cardBorder:
              'border-slate-200/95 hover:border-emerald-300/90 dark:border-slate-800 dark:hover:border-emerald-500/45',
            topBar:
              'bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-500 dark:to-teal-400',
            headerBg:
              'bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900',
            tierPill:
              'bg-emerald-600 text-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950',
            rankBg:
              'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-300/70 dark:bg-emerald-500/20 dark:text-emerald-100 dark:ring-emerald-400/35',
            doseBox:
              'border-emerald-200/90 bg-gradient-to-br from-emerald-50 to-teal-50/70 ring-1 ring-emerald-500/10 dark:border-emerald-400/35 dark:from-emerald-950/75 dark:to-teal-950/55 dark:ring-emerald-400/15',
            doseLabel: 'text-emerald-700 dark:text-emerald-300',
            doseValue: 'text-emerald-950 dark:text-emerald-50',
            bullet: 'bg-emerald-500',
          }
        : {
            cardBorder:
              'border-slate-200/95 hover:border-sky-300/90 dark:border-slate-800 dark:hover:border-sky-500/45',
            topBar:
              'bg-gradient-to-r from-sky-600 to-indigo-500 dark:from-sky-500 dark:to-indigo-400',
            headerBg:
              'bg-gradient-to-b from-sky-50/50 via-white to-white dark:from-sky-950/30 dark:via-slate-900 dark:to-slate-900',
            tierPill:
              'bg-sky-600 text-white shadow-2xs dark:bg-sky-500 dark:text-slate-950',
            rankBg:
              'bg-sky-100 text-sky-900 ring-1 ring-sky-300/70 dark:bg-sky-500/20 dark:text-sky-100 dark:ring-sky-400/35',
            doseBox:
              'border-sky-200/90 bg-gradient-to-br from-sky-50 to-indigo-50/60 ring-1 ring-sky-500/10 dark:border-sky-400/35 dark:from-sky-950/75 dark:to-indigo-950/55 dark:ring-sky-400/15',
            doseLabel: 'text-sky-700 dark:text-sky-300',
            doseValue: 'text-sky-950 dark:text-sky-50',
            bullet: 'bg-sky-500',
          };

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-150 hover:shadow-md dark:bg-slate-900/95 ${tierStyles.cardBorder}`}
    >
      {/* Sleek Top Priority Accent Strip */}
      <div aria-hidden="true" className={`h-1 w-full ${tierStyles.topBar}`} />

      {/* Card Header */}
      <div
        className={`border-b border-slate-200/80 px-4 py-4 sm:px-5 dark:border-slate-800 ${tierStyles.headerBg}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {typeof index === 'number' && (
            <span
              className={`num-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-lg px-1.5 text-xs font-black ${tierStyles.rankBg}`}
            >
              {index + 1}
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${tierStyles.tierPill}`}
          >
            {regimen.tierLabel}
          </span>
          {regimen.isNew2026 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-2xs dark:from-fuchsia-500 dark:to-pink-500">
              <Sparkles className="h-3 w-3" />
              Mới 2026
            </span>
          )}
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
            {regimen.evidenceBadge}
          </span>
        </div>

        <h4 className="mt-2.5 text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
          {regimen.name}
        </h4>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {regimen.rationale}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 dark:border-slate-700/80 dark:bg-slate-800/80">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
            <span>{regimen.cycleSummary}</span>
          </span>
        </div>
      </div>

      {/* Regimen-Specific Caution Banner (e.g. ILD Red Flag) */}
      {regimen.cautionBanner && (
        <div className="flex items-start gap-2.5 border-b border-rose-200 bg-rose-50/90 px-4 py-3 text-xs font-semibold text-rose-950 sm:px-5 dark:border-rose-500/35 dark:bg-rose-950/60 dark:text-rose-100">
          <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <p className="leading-relaxed">{regimen.cautionBanner}</p>
        </div>
      )}

      {/* Prescription-Grade Individual Drug Rows */}
      <div className="bg-slate-50/50 px-4 py-4 sm:px-5 dark:bg-slate-950/35">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Pill className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <span>Chi tiết từng thuốc &amp; Liều tính sẵn cho bệnh nhân</span>
          </div>
          <span className="num-tabular rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {regimen.drugs.length} dòng thuốc
          </span>
        </div>

        <div className="space-y-3">
          {regimen.drugs.map((drug, drugIdx) => (
            <div
              key={drug.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition-all duration-150 hover:border-violet-300/90 hover:shadow-xs sm:p-4 dark:border-slate-800 dark:bg-slate-900/95 dark:hover:border-violet-500/45"
            >
              {drug.phase && (
                <div className="mb-2">
                  <span className="inline-flex items-center rounded-lg border border-violet-200/80 bg-violet-50 px-2.5 py-0.5 text-[11px] font-bold text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
                    {drug.phase}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className="num-tabular mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-extrabold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                    {drugIdx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 sm:text-[15px] dark:text-slate-50">
                      {drug.name}
                    </div>
                    <div className="num-tabular mt-1 text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        Liều chuẩn:
                      </span>{' '}
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {drug.standardFormula}
                      </span>
                    </div>
                  </div>
                </div>

                {/* High-Contrast Patient-Calculated Dose Capsule */}
                <div
                  className={`shrink-0 rounded-xl border px-3.5 py-2.5 sm:min-w-[180px] sm:text-right ${tierStyles.doseBox}`}
                >
                  <div
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${tierStyles.doseLabel}`}
                  >
                    Liều cho BN này
                  </div>
                  <div
                    className={`num-tabular mt-0.5 text-sm font-black tracking-tight sm:text-base ${tierStyles.doseValue}`}
                  >
                    {drug.calculatedDose}
                  </div>
                </div>
              </div>

              {/* Clean Route & Schedule Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800/90">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100/90 px-2.5 py-1 font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                  <Syringe className="h-3 w-3 text-slate-500 dark:text-slate-400" />
                  <strong className="font-bold text-slate-800 dark:text-slate-100">
                    Đường dùng:
                  </strong>{' '}
                  {drug.route}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100/90 px-2.5 py-1 font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                  <Clock className="h-3 w-3 text-slate-500 dark:text-slate-400" />
                  <strong className="font-bold text-slate-800 dark:text-slate-100">
                    Lịch dùng:
                  </strong>{' '}
                  {drug.schedule}
                </span>
              </div>

              {drug.highlightNote && (
                <p className="mt-2 rounded-lg border border-amber-200/80 bg-amber-50/75 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200">
                  → {drug.highlightNote}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* G-CSF & Clinical Notes Footer */}
        <div className="mt-4 space-y-2.5">
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold leading-relaxed ${TONE_BADGE_CLASSES[regimen.gcsfTone]}`}
          >
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{regimen.gcsfBanner}</span>
          </div>

          {regimen.clinicalNotes.length > 0 && (
            <ul className="space-y-1.5 rounded-xl border border-slate-200/75 bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300">
              {regimen.clinicalNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tierStyles.bullet}`}
                  />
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

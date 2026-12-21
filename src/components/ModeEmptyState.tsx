import {
  ArrowLeft,
  BookOpen,
  Layers,
  Radiation,
  Sparkles,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import type { ClinicalModeConfig, ClinicalModeId } from '../types/topic';

interface ModeEmptyStateProps {
  mode: ClinicalModeConfig;
  internalMedicineCount: number;
  onReturnToInternalMedicine: () => void;
}

function getModeAccentStyles(modeId: ClinicalModeId) {
  switch (modeId) {
    case 'overview':
      return {
        heroBorder: 'border-emerald-200/90 dark:border-emerald-500/25',
        heroBg:
          'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 dark:from-emerald-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 dark:bg-emerald-400 dark:text-slate-950',
        statusBadge:
          'border-emerald-300/80 bg-emerald-100/90 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200',
        cardHover:
          'border-emerald-200/70 hover:border-emerald-300 dark:border-slate-800 dark:hover:border-emerald-500/35',
        cardDot: 'bg-emerald-500 dark:bg-emerald-400',
        pillTag:
          'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/25',
      };
    case 'radiotherapy':
      return {
        heroBorder: 'border-amber-200/90 dark:border-amber-500/25',
        heroBg:
          'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/50 dark:from-amber-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-amber-600 text-white shadow-md shadow-amber-600/25 dark:bg-amber-500 dark:text-slate-950',
        statusBadge:
          'border-amber-300/80 bg-amber-100/90 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200',
        cardHover:
          'border-amber-200/70 hover:border-amber-300 dark:border-slate-800 dark:hover:border-amber-500/35',
        cardDot: 'bg-amber-500 dark:bg-amber-400',
        pillTag:
          'bg-amber-50 text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-400/25',
      };
    case 'chemotherapy':
      return {
        heroBorder: 'border-violet-200/90 dark:border-violet-500/25',
        heroBg:
          'bg-gradient-to-br from-violet-50/90 via-white to-indigo-50/50 dark:from-violet-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-violet-600 text-white shadow-md shadow-violet-600/25 dark:bg-violet-500 dark:text-white',
        statusBadge:
          'border-violet-300/80 bg-violet-100/90 text-violet-900 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200',
        cardHover:
          'border-violet-200/70 hover:border-violet-300 dark:border-slate-800 dark:hover:border-violet-500/35',
        cardDot: 'bg-violet-500 dark:bg-violet-400',
        pillTag:
          'bg-violet-50 text-violet-800 ring-1 ring-violet-200/80 dark:bg-violet-500/10 dark:text-violet-200 dark:ring-violet-400/25',
      };
    case 'internal-medicine':
    default:
      return {
        heroBorder: 'border-sky-200/90 dark:border-sky-500/25',
        heroBg:
          'bg-gradient-to-br from-sky-50/90 via-white to-teal-50/50 dark:from-sky-950/35 dark:via-[#111827] dark:to-slate-900',
        iconBox:
          'bg-sky-600 text-white shadow-md shadow-sky-600/25 dark:bg-sky-500 dark:text-slate-950',
        statusBadge:
          'border-sky-300/80 bg-sky-100/90 text-sky-900 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200',
        cardHover:
          'border-sky-200/70 hover:border-sky-300 dark:border-slate-800 dark:hover:border-sky-500/35',
        cardDot: 'bg-sky-500 dark:bg-sky-400',
        pillTag:
          'bg-sky-50 text-sky-800 ring-1 ring-sky-200/80 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-400/25',
      };
  }
}

function ModeHeroIcon({
  modeId,
  className,
}: {
  modeId: ClinicalModeId;
  className?: string;
}) {
  switch (modeId) {
    case 'overview':
      return <BookOpen className={className} />;
    case 'radiotherapy':
      return <Radiation className={className} />;
    case 'chemotherapy':
      return <Syringe className={className} />;
    case 'internal-medicine':
    default:
      return <Stethoscope className={className} />;
  }
}

export function ModeEmptyState({
  mode,
  internalMedicineCount,
  onReturnToInternalMedicine,
}: ModeEmptyStateProps) {
  const styles = getModeAccentStyles(mode.id);

  return (
    <div className="space-y-5">
      {/* Mode Hero Header */}
      <section
        className={`rounded-2xl border p-5 shadow-xs sm:p-7 ${styles.heroBorder} ${styles.heroBg}`}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${styles.iconBox}`}
            >
              <ModeHeroIcon modeId={mode.id} className="h-7 w-7" />
            </div>
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${styles.statusBadge}`}
                >
                  <Sparkles className="h-3 w-3" />
                  Sẵn sàng tích hợp chuyên đề
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {mode.englishLabel}
                </span>
              </div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                Chế độ {mode.label}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {mode.shortDescription}
              </p>
            </div>
          </div>

          {mode.id !== 'internal-medicine' && internalMedicineCount > 0 && (
            <button
              type="button"
              onClick={onReturnToInternalMedicine}
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Nội khoa ({internalMedicineCount} chuyên đề)</span>
            </button>
          )}
        </div>
      </section>

      {/* Planned Modules Preview */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            <h2 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              Không gian mở rộng cho chuyên đề {mode.label}
            </h2>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${styles.pillTag}`}
          >
            0 chuyên đề đang kích hoạt
          </span>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Kiến trúc mô-đun của chế độ <strong>{mode.label}</strong> đã sẵn sàng. Khi bổ sung đặc tả lâm sàng mới cho phân hệ này, các công cụ tính toán và tra cứu sẽ tự động xuất hiện trong thanh danh mục bên trái.
        </p>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {mode.plannedFeatures.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-xl border bg-slate-50/70 p-4 transition dark:bg-slate-900/60 ${styles.cardHover}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${styles.cardDot}`}
                  />
                  <h3 className="text-xs font-extrabold text-slate-900 sm:text-sm dark:text-slate-100">
                    {feature.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  Dự kiến
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

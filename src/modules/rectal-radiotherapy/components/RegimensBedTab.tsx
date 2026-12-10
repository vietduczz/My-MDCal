import { ArrowRight, BookOpen, Calculator, Radiation } from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import {
  ALPHA_BETA_GUIDE,
  BENCHMARK_BED_EQD2_ROWS,
  REGIMEN_TABLE_ROWS,
} from '../constants';
import type { DosePresetId, TreatmentIntentId } from '../types';

interface RegimensBedTabProps {
  onApplyRegimen: (intent: TreatmentIntentId, presetId: DosePresetId) => void;
  onApplyDosePreset: (presetId: DosePresetId) => void;
}

function getBadgeStyle(color: string): string {
  switch (color) {
    case 'amber':
      return 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950';
    case 'orange':
      return 'bg-orange-600 text-white dark:bg-orange-400 dark:text-slate-950';
    case 'teal':
      return 'bg-teal-600 text-white dark:bg-teal-400 dark:text-slate-950';
    case 'purple':
      return 'bg-purple-600 text-white dark:bg-purple-400 dark:text-slate-950';
    case 'emerald':
      return 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950';
    case 'rose':
      return 'bg-rose-600 text-white dark:bg-rose-500 dark:text-white';
    case 'sky':
    default:
      return 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950';
  }
}

export function RegimensBedTab({
  onApplyRegimen,
  onApplyDosePreset,
}: RegimensBedTabProps) {
  return (
    <div className="space-y-4">
      {/* SECTION 1: 6 CLINICAL SCENARIOS & DOSE REGIMENS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                6 Tình huống chỉ định &amp; Phác đồ liều xạ trị (SFRO 2025 · ESTRO 2026)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bấm &ldquo;Áp dụng&rdquo; để nạp ngay chiến lược và phân liều chuẩn vào máy tính kế hoạch.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {REGIMEN_TABLE_ROWS.map((row) => (
            <article
              key={row.index}
              className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900/55 dark:hover:border-amber-500/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`num-tabular inline-flex h-6 min-w-6 items-center justify-center rounded-lg px-2 text-xs font-black ${getBadgeStyle(
                      row.badgeColor
                    )}`}
                  >
                    {row.index}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {row.scenario}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyRegimen(row.id, row.presetId)}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-800 shadow-2xs transition hover:bg-amber-50 dark:border-amber-500/40 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-amber-500/20"
                >
                  Áp dụng vào máy tính <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5 lg:grid-cols-3">
                <div className="rounded-lg bg-white p-2.5 ring-1 ring-slate-200/70 dark:bg-slate-950/60 dark:ring-slate-800">
                  <span className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Đối tượng tiêu biểu
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                    {row.candidates}
                  </p>
                </div>

                <div className="rounded-lg bg-amber-50/70 p-2.5 ring-1 ring-amber-200/80 dark:bg-amber-950/25 dark:ring-amber-500/25">
                  <span className="text-[10px] font-extrabold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                    Liều xạ khuyến cáo (PTV-SR → PTV-HR)
                  </span>
                  <p className="num-tabular mt-1 text-xs leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                    {row.doseSchedule}
                  </p>
                </div>

                <div className="rounded-lg bg-teal-50/60 p-2.5 ring-1 ring-teal-200/75 dark:bg-teal-950/20 dark:ring-teal-500/25">
                  <span className="text-[10px] font-extrabold tracking-wider text-teal-800 uppercase dark:text-teal-300">
                    Hóa trị kết hợp &amp; Mốc phẫu thuật
                  </span>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                    {row.chemoAndSurgery}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2: BENCHMARK BED / EQD2 QUICK REFERENCE TABLE */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                Bảng tra nhanh BED / EQD2 chuẩn &amp; Bộ công thức sinh học phóng xạ
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Công thức chuẩn: BED = n × d × (1 + d / [α/β]) · EQD2 = BED / (1 + 2 / [α/β]) · BSA (Mosteller) = √(H × W / 3600)
              </p>
            </div>
          </div>
        </div>

        {/* 3 Alpha/Beta Cards */}
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
          {ALPHA_BETA_GUIDE.map((item) => {
            const style =
              item.color === 'amber'
                ? 'border-amber-200 bg-amber-50/70 dark:border-amber-500/35 dark:bg-amber-950/25'
                : item.color === 'indigo'
                  ? 'border-indigo-200 bg-indigo-50/70 dark:border-indigo-500/35 dark:bg-indigo-950/25'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-950/25';
            const badge =
              item.color === 'amber'
                ? 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950'
                : item.color === 'indigo'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950'
                  : 'bg-rose-600 text-white dark:bg-rose-500 dark:text-white';
            return (
              <div key={item.value} className={`rounded-xl border p-3 ${style}`}>
                <span
                  className={`num-tabular inline-block rounded-md px-2 py-0.5 text-xs font-black ${badge}`}
                >
                  α/β = {item.value}
                </span>
                <p className="mt-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.usage}
                </p>
              </div>
            );
          })}
        </div>

        {/* Benchmark Table */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100/90 text-[11px] font-extrabold text-slate-700 uppercase dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <th className="px-3.5 py-2.5">Phác đồ xạ trị</th>
                <th className="px-3 py-2.5 text-center">D (Gy)</th>
                <th className="px-3 py-2.5 text-center">n (fx)</th>
                <th className="px-3 py-2.5 text-center">d (Gy/fx)</th>
                <th className="bg-amber-100/70 px-3 py-2.5 text-center text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
                  BED₁₀ / EQD2₁₀ (U)
                </th>
                <th className="bg-indigo-100/70 px-3 py-2.5 text-center text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200">
                  BED₅ / EQD2₅ (Bảo thủ)
                </th>
                <th className="bg-rose-100/70 px-3 py-2.5 text-center text-rose-900 dark:bg-rose-500/15 dark:text-rose-200">
                  BED₃ / EQD2₃ (OAR muộn)
                </th>
                <th className="px-3 py-2.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {BENCHMARK_BED_EQD2_ROWS.map((row, idx) => (
                <tr
                  key={row.name}
                  className={
                    idx % 2 === 0
                      ? 'bg-white dark:bg-[#111827]'
                      : 'bg-slate-50/70 dark:bg-slate-900/40'
                  }
                >
                  <td className="px-3.5 py-2.5 font-extrabold text-slate-900 dark:text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <Radiation className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      {row.name}
                    </span>
                  </td>
                  <td className="num-tabular px-3 py-2.5 text-center font-bold text-slate-800 dark:text-slate-200">
                    {formatViNumber(row.totalGy, 1)}
                  </td>
                  <td className="num-tabular px-3 py-2.5 text-center font-semibold text-slate-700 dark:text-slate-300">
                    {row.fractions}
                  </td>
                  <td className="num-tabular px-3 py-2.5 text-center font-semibold text-slate-700 dark:text-slate-300">
                    {formatViNumber(row.dosePerFx, 1)}
                  </td>
                  <td className="num-tabular bg-amber-50/50 px-3 py-2.5 text-center dark:bg-amber-500/[0.06]">
                    <span className="text-slate-600 dark:text-slate-400">
                      {formatViNumber(row.bed10, 1)} /{' '}
                    </span>
                    <strong className="text-amber-900 dark:text-amber-300">
                      {formatViNumber(row.eqd2_10, 1)} Gy
                    </strong>
                  </td>
                  <td className="num-tabular bg-indigo-50/50 px-3 py-2.5 text-center dark:bg-indigo-500/[0.06]">
                    <span className="text-slate-600 dark:text-slate-400">
                      {formatViNumber(row.bed5, 1)} /{' '}
                    </span>
                    <strong className="text-indigo-900 dark:text-indigo-300">
                      {formatViNumber(row.eqd2_5, 1)} Gy
                    </strong>
                  </td>
                  <td className="num-tabular bg-rose-50/50 px-3 py-2.5 text-center dark:bg-rose-500/[0.06]">
                    <span className="text-slate-600 dark:text-slate-400">
                      {formatViNumber(row.bed3, 1)} /{' '}
                    </span>
                    <strong className="text-rose-900 dark:text-rose-300">
                      {formatViNumber(row.eqd2_3, 1)} Gy
                    </strong>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onApplyDosePreset(row.presetId)}
                      className="rounded-lg border border-amber-300 bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200"
                    >
                      Nạp liều
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

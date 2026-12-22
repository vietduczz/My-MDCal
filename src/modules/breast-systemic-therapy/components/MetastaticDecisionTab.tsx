import { Bone, Target } from 'lucide-react';
import {
  MBC_HER2_POS_ROWS,
  MBC_HR_POS_ROWS,
  MBC_TNBC_ROWS,
  type MetastaticMatrixRow,
} from '../data/referenceTables';
import { TONE_BADGE_CLASSES, TONE_BORDER_CLASSES } from './toneStyles';

function MetastaticSection({
  title,
  subtitle,
  rows,
}: {
  title: string;
  subtitle: string;
  rows: MetastaticMatrixRow[];
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex items-center gap-2">
        <Target className="h-5 w-5 text-violet-600 dark:text-violet-400" />
        <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
          {title}
        </h3>
      </div>
      <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
        {subtitle}
      </p>

      <div className="mt-4 space-y-4">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`rounded-xl border border-slate-200 border-l-4 bg-slate-50/70 p-4 dark:border-slate-700/80 dark:bg-slate-800/45 ${TONE_BORDER_CLASSES[row.tone]}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_BADGE_CLASSES[row.tone]}`}
              >
                {row.step}
              </span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {row.biomarker}
              </span>
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-violet-200/80 bg-violet-50/55 p-3.5 dark:border-violet-500/30 dark:bg-violet-950/30">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-800 dark:text-violet-300">
                  Ưu tiên · Preferred (NCCN v2.2026)
                </div>
                <div className="mt-2 space-y-2">
                  {row.preferredLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-violet-200/70 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 dark:border-violet-500/25 dark:bg-slate-900/85 dark:text-slate-100"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Thay thế / Đối chiếu BYT QĐ 3128
                </div>
                <div className="mt-2 space-y-2">
                  {row.alternativeLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-emerald-200/70 bg-white px-3 py-2 text-sm leading-relaxed text-slate-700 dark:border-emerald-500/25 dark:bg-slate-900/85 dark:text-slate-200"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MetastaticDecisionTab() {
  return (
    <div className="space-y-6">
      {/* Step 0: Bone-Modifying Agents */}
      <section className="rounded-2xl border border-amber-300/90 bg-gradient-to-r from-amber-50 to-orange-50/70 p-4 shadow-xs sm:p-5 dark:border-amber-500/40 dark:from-amber-950/50 dark:to-slate-900">
        <div className="flex items-center gap-2 text-amber-950 dark:text-amber-100">
          <Bone className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h3 className="text-base font-extrabold sm:text-lg">
            Bước 0 — Áp dụng cho MỌI Phân nhóm có Di căn Xương (Cat 1)
          </h3>
        </div>
        <div className="mt-3 space-y-2 text-sm text-slate-800 dark:text-slate-200">
          <div className="rounded-xl bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
            <strong>Zoledronic acid:</strong> 4 mg IV mỗi <strong>12 tuần</strong> (lịch tối ưu NCCN) hoặc mỗi 4 tuần.
          </div>
          <div className="rounded-xl bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
            <strong>Pamidronate:</strong> 90 mg IV mỗi 4–12 tuần.
          </div>
          <div className="rounded-xl bg-white/90 px-3.5 py-2.5 dark:bg-slate-900/80">
            <strong>Denosumab:</strong> 120 mg SC mỗi 4 tuần.
          </div>
          <div className="rounded-xl border border-amber-300/70 bg-amber-100/70 px-3.5 py-2 text-xs font-bold text-amber-950 dark:border-amber-500/35 dark:bg-amber-900/40 dark:text-amber-200">
            Bắt buộc bổ sung Calci 1.200–1.500 mg/ngày + Vitamin D3 400–800 IU/ngày và khám nha khoa dự phòng hoại tử xương hàm (ONJ).
          </div>
        </div>
      </section>

      <MetastaticSection
        title="5.1. HR(+) / HER2(−) Di căn (BINV-22/23, BINV-P, BINV-Q 2 & BYT Sơ đồ 11)"
        subtitle="Nếu còn kinh: Bắt buộc OFS / cắt buồng trứng + phác đồ như đã mãn kinh. Nam giới dùng AI ưu tiên phối hợp GnRH agonist."
        rows={MBC_HR_POS_ROWS}
      />

      <MetastaticSection
        title="5.2. HR(−) / HER2(−) — Bộ ba Âm tính (TNBC) Di căn (BINV-27, BINV-Q 3 & BYT Sơ đồ 11)"
        subtitle="NCCN v2.2026 đưa ADC (Sacituzumab govitecan & Dato-DXd) lên Bước 1 cho cả CPS ≥ 10 lẫn CPS < 10."
        rows={MBC_TNBC_ROWS}
      />

      <MetastaticSection
        title="5.3. HER2(+) Di căn — HR(+) hoặc HR(−) (BINV-24/26, BINV-P 3, BINV-Q 4 & BYT Sơ đồ 12)"
        subtitle="Bước 1 chuẩn THP → HP (+ AI ± Palbociclib nếu HR+, PATINA) hoặc T-DXd + Pertuzumab (DB-09); Di căn não tiến triển ưu tiên #1 Tucatinib + Cape + H."
        rows={MBC_HER2_POS_ROWS}
      />
    </div>
  );
}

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
  iconTone,
}: {
  title: string;
  subtitle: string;
  rows: MetastaticMatrixRow[];
  iconTone: string;
}) {
  return (
    <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800/90">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${iconTone}`}
        >
          <Target className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
            {title}
          </h3>
          <p className="mt-0.5 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border border-slate-200/90 border-l-4 bg-slate-50/55 p-4 dark:border-slate-800 dark:bg-slate-950/40 ${TONE_BORDER_CLASSES[row.tone]}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-extrabold ${TONE_BADGE_CLASSES[row.tone]}`}
              >
                {row.step}
              </span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {row.biomarker}
              </span>
            </div>

            <div className="mt-3.5 grid gap-3.5 md:grid-cols-2">
              <div className="rounded-2xl border border-violet-200/80 bg-violet-50/45 p-3.5 dark:border-violet-500/30 dark:bg-violet-950/25">
                <div className="inline-flex items-center rounded-full bg-violet-100/90 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-violet-900 dark:bg-violet-500/20 dark:text-violet-200">
                  Ưu tiên · Preferred (NCCN v2.2026)
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {row.preferredLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-violet-200/60 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-2xs dark:border-violet-500/20 dark:bg-slate-900/90 dark:text-slate-100"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <div className="inline-flex items-center rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200">
                  Thay thế / Đối chiếu BYT QĐ 3128
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {row.alternativeLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-emerald-200/60 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-700 shadow-2xs dark:border-emerald-500/20 dark:bg-slate-900/90 dark:text-slate-200"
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
      <section className="relative overflow-hidden rounded-3xl border border-amber-200/90 bg-white shadow-sm dark:border-amber-500/35 dark:bg-slate-900/95">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400"
        />
        <div className="p-4 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-400/25">
              <Bone className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
                Bước 0 — Áp dụng cho MỌI Phân nhóm có Di căn Xương (Cat 1)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Khởi trị sớm thuốc bảo vệ xương giảm biến cố liên quan xương (SREs)
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-3 text-sm text-slate-800 dark:text-slate-200">
            <div className="rounded-xl border border-slate-200/85 bg-slate-50/75 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
              <strong className="text-amber-900 dark:text-amber-200">Zoledronic acid:</strong> 4 mg IV mỗi{' '}
              <strong>12 tuần</strong> (lịch tối ưu NCCN) hoặc mỗi 4 tuần.
            </div>
            <div className="rounded-xl border border-slate-200/85 bg-slate-50/75 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
              <strong className="text-amber-900 dark:text-amber-200">Pamidronate:</strong> 90 mg IV mỗi 4–12 tuần.
            </div>
            <div className="rounded-xl border border-slate-200/85 bg-slate-50/75 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
              <strong className="text-amber-900 dark:text-amber-200">Denosumab:</strong> 120 mg SC mỗi 4 tuần.
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-amber-200/90 border-l-4 border-l-amber-500 bg-amber-50/85 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-amber-950 dark:border-amber-500/35 dark:border-l-amber-400 dark:bg-amber-950/45 dark:text-amber-100">
            Bắt buộc bổ sung Calci 1.200–1.500 mg/ngày + Vitamin D3 400–800 IU/ngày và khám nha khoa dự phòng hoại tử xương hàm (ONJ).
          </div>
        </div>
      </section>

      <MetastaticSection
        title="5.1. HR(+) / HER2(−) Di căn (BINV-22/23, BINV-P, BINV-Q 2 & BYT Sơ đồ 11)"
        subtitle="Nếu còn kinh: Bắt buộc OFS / cắt buồng trứng + phác đồ như đã mãn kinh. Nam giới dùng AI ưu tiên phối hợp GnRH agonist."
        rows={MBC_HR_POS_ROWS}
        iconTone="bg-emerald-50 text-emerald-700 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25"
      />

      <MetastaticSection
        title="5.2. HR(−) / HER2(−) — Bộ ba Âm tính (TNBC) Di căn (BINV-27, BINV-Q 3 & BYT Sơ đồ 11)"
        subtitle="NCCN v2.2026 đưa ADC (Sacituzumab govitecan & Dato-DXd) lên Bước 1 cho cả CPS ≥ 10 lẫn CPS < 10."
        rows={MBC_TNBC_ROWS}
        iconTone="bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/25"
      />

      <MetastaticSection
        title="5.3. HER2(+) Di căn — HR(+) hoặc HR(−) (BINV-24/26, BINV-P 3, BINV-Q 4 & BYT Sơ đồ 12)"
        subtitle="Bước 1 chuẩn THP → HP (+ AI ± Palbociclib nếu HR+, PATINA) hoặc T-DXd + Pertuzumab (DB-09); Di căn não tiến triển ưu tiên #1 Tucatinib + Cape + H."
        rows={MBC_HER2_POS_ROWS}
        iconTone="bg-violet-50 text-violet-700 ring-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/25"
      />
    </div>
  );
}

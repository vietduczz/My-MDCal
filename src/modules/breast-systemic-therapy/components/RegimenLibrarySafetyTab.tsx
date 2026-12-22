import { useMemo, useState } from 'react';
import { BookOpen, Search, ShieldAlert } from 'lucide-react';
import { formatViNumber, normalizeSearchText } from '../../../utils/format';
import { buildComputedRegimen } from '../calculations';
import { HARD_SAFETY_RULES_7 } from '../data/referenceTables';
import { REGIMEN_LIBRARY_LIST } from '../data/regimens';
import type {
  AnthropometricMetrics,
  RegimenLibraryCategory,
} from '../types';
import { RegimenCard } from './RegimenCard';
import {
  DARK_SAFE_INPUT_CLASS,
  TONE_BADGE_CLASSES,
  TONE_BORDER_CLASSES,
} from './toneStyles';

interface RegimenLibrarySafetyTabProps {
  metrics: AnthropometricMetrics;
}

const LIBRARY_FILTERS: { id: RegimenLibraryCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả phác đồ' },
  { id: 'early_chemo', label: '6.1 Hóa trị GĐ I–III' },
  { id: 'early_addon_et', label: 'Nội tiết & Tăng cường' },
  { id: 'mbc_chemo_her2', label: '6.2 Hóa trị & HER2 GĐ IV' },
  { id: 'mbc_targeted_adc', label: '6.3 Đích, ADC & ICI GĐ IV' },
];

export function RegimenLibrarySafetyTab({
  metrics,
}: RegimenLibrarySafetyTabProps) {
  const [category, setCategory] = useState<RegimenLibraryCategory>('all');
  const [query, setQuery] = useState('');

  const filteredRegimens = useMemo(() => {
    const q = normalizeSearchText(query);
    return REGIMEN_LIBRARY_LIST.filter((tpl) => {
      if (category !== 'all' && tpl.libraryCategory !== category) return false;
      if (!q) return true;
      const haystack = normalizeSearchText(
        [
          tpl.name,
          tpl.shortTag ?? '',
          tpl.evidenceBadge,
          tpl.cycleSummary,
          ...tpl.drugs.map((d) => `${d.name} ${d.phase ?? ''}`),
        ].join(' ')
      );
      return haystack.includes(q);
    }).map((tpl) =>
      buildComputedRegimen(
        tpl,
        tpl.isNew2026 ? 'preferred_nccn' : 'alternative_byt',
        tpl.shortTag ?? tpl.evidenceBadge,
        metrics
      )
    );
  }, [category, query, metrics]);

  return (
    <div className="space-y-6">
      {/* Live Patient Metrics Strip for Dosing Context */}
      <section className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 dark:border-violet-500/35 dark:bg-violet-950/35">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-50">
              Thư viện Toàn bộ Phác đồ & Liều tính sẵn theo Bệnh nhân (Mục 6.1–6.3)
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-lg bg-white px-2.5 py-1 text-violet-900 ring-1 ring-violet-200 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-500/35">
              BSA: {metrics.bsaM2 !== null ? `${formatViNumber(metrics.bsaM2, 2)} m²` : '—'}
            </span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-sky-900 ring-1 ring-sky-200 dark:bg-slate-900 dark:text-sky-200 dark:ring-sky-500/35">
              Nặng: {metrics.weightKg !== null ? `${formatViNumber(metrics.weightKg, 1)} kg` : '—'}
            </span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-emerald-900 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-200 dark:ring-emerald-500/35">
              CrCl: {metrics.crclMlMin !== null ? `${formatViNumber(metrics.crclMlMin, 1)} mL/ph` : '—'}
            </span>
          </div>
        </div>

        {/* Category Filters & Search */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          {LIBRARY_FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-violet-600 text-white shadow-xs dark:bg-violet-500'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm phác đồ hoặc tên thuốc (VD: TCHP, KEYNOTE-522, T-DXd, Capivasertib, CMF, Eribulin...)"
            className={`${DARK_SAFE_INPUT_CLASS} pl-9`}
          />
        </div>
      </section>

      {/* Spacious Stacked Regimen Cards */}
      <div className="space-y-5">
        {filteredRegimens.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Không tìm thấy phác đồ phù hợp với từ khóa "{query}".
          </div>
        ) : (
          filteredRegimens.map((reg, idx) => (
            <RegimenCard key={reg.templateId} regimen={reg} index={idx} />
          ))
        )}
      </div>

      {/* Section 7: Special Populations (Pregnancy & Male) + 7 Hard Safety Rules */}
      <section className="rounded-2xl border border-rose-200/90 bg-white p-4 shadow-xs sm:p-5 dark:border-rose-500/35 dark:bg-slate-900/95">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-slate-50">
            Mục 7 — Tình huống Đặc biệt & 7 Luật Cảnh báo An toàn Cứng
          </h3>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-500/35 dark:bg-rose-950/35">
            <h4 className="text-sm font-extrabold text-rose-950 dark:text-rose-100">
              7.1.1. Ung thư vú khi Mang thai (PREG-1/2 & BYT)
            </h4>
            <div className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Quý 1 (≤ 12 tuần):</strong> CẤM hóa trị (tăng dị tật thai). Có thể phẫu thuật, trì hoãn hóa trị sang Quý 2.
              </div>
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Quý 2 & đầu Quý 3 (≤ 35 tuần):</strong> Hóa trị chuẩn theo <strong>cân nặng thực</strong>: ưu tiên AC q21d (hoặc FAC) và Paclitaxel hàng tuần. <strong>NGỪNG sau tuần 35</strong> (hoặc ≥ 3 tuần trước dự sinh)!
              </div>
              <div className="rounded-lg border border-rose-300/80 bg-rose-100/70 px-3 py-2 text-xs font-bold text-rose-950 dark:border-rose-500/40 dark:bg-rose-900/45 dark:text-rose-100">
                CẤM TUYỆT ĐỐI suốt thai kỳ: Kháng HER2, Nội tiết (Tamoxifen/AI/GnRH), CDK4/6i, ADC, PARPi, Miễn dịch, Xạ trị và chống nôn NK1i (ưu tiên Ondansetron, Metoclopramide, Methylprednisolone; tránh Dexamethasone).
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 dark:border-sky-500/35 dark:bg-sky-950/35">
            <h4 className="text-sm font-extrabold text-sky-950 dark:text-sky-100">
              7.1.2. Ung thư vú ở Nam giới (BINV-J & BYT)
            </h4>
            <div className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                Hóa trị, kháng HER2, CDK4/6i, PARPi, miễn dịch tương tự nữ giới.
              </div>
              <div className="rounded-lg bg-white/90 px-3 py-2 dark:bg-slate-900/80">
                <strong>Nội tiết bổ trợ:</strong> Ưu tiên <strong>Tamoxifen 5–10 năm</strong>. Nếu chống chỉ định Tamoxifen → <strong>GnRH agonist + AI</strong>.
              </div>
              <div className="rounded-lg border border-rose-300/80 bg-rose-100/70 px-3 py-2 text-xs font-bold text-rose-950 dark:border-rose-500/40 dark:bg-rose-900/45 dark:text-rose-100">
                CẤM TUYỆT ĐỐI dùng AI đơn trị ở nam giới (không ức chế đủ estrogen từ tinh hoàn)! Ở GĐ IV khi dùng AI cũng ưu tiên kèm GnRH agonist; đo mật độ xương mỗi 2 năm.
              </div>
            </div>
          </div>
        </div>

        {/* 7 Hard Safety Rules */}
        <div className="mt-4 space-y-3">
          {HARD_SAFETY_RULES_7.map((rule) => (
            <div
              key={rule.title}
              className={`rounded-xl border border-slate-200 border-l-4 bg-slate-50/75 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/50 ${TONE_BORDER_CLASSES[rule.tone]}`}
            >
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_BADGE_CLASSES[rule.tone]}`}
              >
                {rule.title}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {rule.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

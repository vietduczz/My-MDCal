import { useMemo, useState } from 'react';
import { BookOpen, Search, ShieldAlert, X } from 'lucide-react';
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
      {/* Elevated Filter & Live Patient Dosing Toolbar */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 ring-1 ring-violet-200/80 dark:bg-violet-500/20 dark:text-violet-300 dark:ring-violet-400/25">
              <BookOpen className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                Thư viện Toàn bộ Phác đồ &amp; Liều tính sẵn theo Bệnh nhân (Mục 6.1–6.3)
              </h3>
              <p className="num-tabular text-xs text-slate-500 dark:text-slate-400">
                Hiển thị <strong>{filteredRegimens.length}</strong> / {REGIMEN_LIBRARY_LIST.length} phác đồ chuẩn (tự tính liều từ thông số ở mục Tính liều)
              </p>
            </div>
          </div>

          <div className="num-tabular flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-xl border border-violet-200/90 bg-violet-50/75 px-3 py-1 text-violet-900 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200">
              BSA: {metrics.bsaM2 !== null ? `${formatViNumber(metrics.bsaM2, 2)} m²` : '—'}
            </span>
            <span className="rounded-xl border border-sky-200/90 bg-sky-50/75 px-3 py-1 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
              Nặng: {metrics.weightKg !== null ? `${formatViNumber(metrics.weightKg, 1)} kg` : '—'}
            </span>
            <span className="rounded-xl border border-emerald-200/90 bg-emerald-50/75 px-3 py-1 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
              CrCl: {metrics.crclMlMin !== null ? `${formatViNumber(metrics.crclMlMin, 1)} mL/ph` : '—'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {LIBRARY_FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/35 ${
                  active
                    ? 'bg-violet-600 text-white shadow-xs shadow-violet-600/20 dark:bg-violet-500'
                    : 'border border-slate-200 bg-slate-50/85 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Search Input with Instant Clear Button */}
        <div className="relative mt-3.5">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm phác đồ hoặc tên thuốc (VD: TCHP, KEYNOTE-522, T-DXd, Capivasertib, CMF, Eribulin...)"
            className={`${DARK_SAFE_INPUT_CLASS} pr-9 pl-10`}
          />
          {query && (
            <button
              type="button"
              aria-label="Xóa từ khóa tìm kiếm"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Spacious Stacked Regimen Cards */}
      <div className="space-y-5">
        {filteredRegimens.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            Không tìm thấy phác đồ phù hợp với từ khóa &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filteredRegimens.map((reg, idx) => (
            <RegimenCard key={reg.templateId} regimen={reg} index={idx} />
          ))
        )}
      </div>

      {/* Section 7: Special Populations (Pregnancy & Male) + 7 Hard Safety Rules */}
      <section className="rounded-3xl border border-rose-200/90 bg-white p-4 shadow-sm sm:p-6 dark:border-rose-500/35 dark:bg-slate-900/95">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800/90">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/20 dark:text-rose-300 dark:ring-rose-400/25">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
              Mục 7 — Tình huống Đặc biệt &amp; 7 Luật Cảnh báo An toàn Cứng
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Các giới hạn chống chỉ định tuyệt đối và quy tắc theo dõi bắt buộc trong thực hành lâm sàng
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/85 bg-rose-50/45 p-4 dark:border-rose-500/30 dark:bg-rose-950/25">
            <h4 className="text-sm font-extrabold text-rose-950 dark:text-rose-100">
              7.1.1. Ung thư vú khi Mang thai (PREG-1/2 & BYT)
            </h4>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <div className="rounded-xl border border-rose-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-rose-500/20 dark:bg-slate-900/90">
                <strong>Quý 1 (≤ 12 tuần):</strong> CẤM hóa trị (tăng dị tật thai). Có thể phẫu thuật, trì hoãn hóa trị sang Quý 2.
              </div>
              <div className="rounded-xl border border-rose-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-rose-500/20 dark:bg-slate-900/90">
                <strong>Quý 2 & đầu Quý 3 (≤ 35 tuần):</strong> Hóa trị chuẩn theo{' '}
                <strong>cân nặng thực</strong>: ưu tiên AC q21d (hoặc FAC) và Paclitaxel hàng tuần.{' '}
                <strong>NGỪNG sau tuần 35</strong> (hoặc ≥ 3 tuần trước dự sinh)!
              </div>
              <div className="rounded-xl border border-rose-300/80 border-l-4 border-l-rose-600 bg-rose-100/75 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-rose-950 dark:border-rose-500/40 dark:border-l-rose-400 dark:bg-rose-900/45 dark:text-rose-100">
                CẤM TUYỆT ĐỐI suốt thai kỳ: Kháng HER2, Nội tiết (Tamoxifen/AI/GnRH), CDK4/6i, ADC, PARPi, Miễn dịch, Xạ trị và chống nôn NK1i (ưu tiên Ondansetron, Metoclopramide, Methylprednisolone; tránh Dexamethasone).
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200/85 bg-sky-50/45 p-4 dark:border-sky-500/30 dark:bg-sky-950/25">
            <h4 className="text-sm font-extrabold text-sky-950 dark:text-sky-100">
              7.1.2. Ung thư vú ở Nam giới (BINV-J & BYT)
            </h4>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <div className="rounded-xl border border-sky-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-sky-500/20 dark:bg-slate-900/90">
                Hóa trị, kháng HER2, CDK4/6i, PARPi, miễn dịch tương tự nữ giới.
              </div>
              <div className="rounded-xl border border-sky-200/60 bg-white px-3.5 py-2.5 shadow-2xs dark:border-sky-500/20 dark:bg-slate-900/90">
                <strong>Nội tiết bổ trợ:</strong> Ưu tiên <strong>Tamoxifen 5–10 năm</strong>. Nếu chống chỉ định Tamoxifen →{' '}
                <strong>GnRH agonist + AI</strong>.
              </div>
              <div className="rounded-xl border border-rose-300/80 border-l-4 border-l-rose-600 bg-rose-100/75 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-rose-950 dark:border-rose-500/40 dark:border-l-rose-400 dark:bg-rose-900/45 dark:text-rose-100">
                CẤM TUYỆT ĐỐI dùng AI đơn trị ở nam giới (không ức chế đủ estrogen từ tinh hoàn)! Ở GĐ IV khi dùng AI cũng ưu tiên kèm GnRH agonist; đo mật độ xương mỗi 2 năm.
              </div>
            </div>
          </div>
        </div>

        {/* 7 Hard Safety Rules */}
        <div className="mt-5 space-y-3">
          {HARD_SAFETY_RULES_7.map((rule) => (
            <div
              key={rule.title}
              className={`rounded-2xl border border-slate-200/90 border-l-4 bg-slate-50/60 p-4 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-900/70 ${TONE_BORDER_CLASSES[rule.tone]}`}
            >
              <span
                className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-extrabold ${TONE_BADGE_CLASSES[rule.tone]}`}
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

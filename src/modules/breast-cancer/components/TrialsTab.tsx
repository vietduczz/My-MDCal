import { useMemo, useState } from 'react';
import { Award, Search, Sparkles } from 'lucide-react';
import { normalizeSearchText } from '../../../utils/format';
import {
  BREAST_LANDMARK_TRIALS,
  BREAST_TRIAL_CATEGORIES,
  type BreastTrialCategoryId,
} from '../data/trialsData';

export function TrialsTab() {
  const [selectedCat, setSelectedCat] = useState<BreastTrialCategoryId>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = normalizeSearchText(query);
    return BREAST_LANDMARK_TRIALS.filter((t) => {
      if (selectedCat !== 'all' && t.category !== selectedCat) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        [t.name, t.categoryLabel, t.population, t.comparison, t.primaryResult, t.clinicalMeaning].join(' ')
      );
      return hay.includes(q);
    });
  }, [selectedCat, query]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Tổng hợp 6 Nhóm Nghiên cứu Bản lề Ung thư vú (Level I Evidence — 2026)
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Hiển thị <strong className="num-tabular">{filtered.length}</strong> / {BREAST_LANDMARK_TRIALS.length} cụm thử nghiệm nền tảng đứng sau NCCN v2.2026, ESMO 2025 &amp; ASTRO 2024
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm thử nghiệm, monarchE, DB-09, KN-522..."
            aria-label="Tìm kiếm nghiên cứu bản lề Ung thư vú"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-rose-400 dark:focus:bg-slate-900"
          />
        </div>
      </div>

      {/* Category Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {BREAST_TRIAL_CATEGORIES.map((cat) => {
          const active = selectedCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                active
                  ? 'bg-rose-600 text-white shadow-xs dark:bg-rose-500 dark:text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="hidden md:inline">{cat.label}</span>
              <span className="md:hidden">{cat.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Trial Cards */}
      <div className="mt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Không tìm thấy thử nghiệm phù hợp với &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filtered.map((trial) => (
            <article
              key={trial.id}
              className={`rounded-xl border p-3.5 transition ${
                trial.isBreakthrough2025
                  ? 'border-purple-300 bg-purple-50/45 dark:border-purple-500/40 dark:bg-purple-950/20'
                  : 'border-slate-200 bg-slate-50/50 hover:border-rose-300/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-rose-500/35'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-sm font-black text-slate-900 dark:text-white">
                    <Award className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    {trial.name}
                  </span>
                  {trial.isBreakthrough2025 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-extrabold text-purple-800 dark:bg-purple-500/25 dark:text-purple-200">
                      <Sparkles className="h-3 w-3" />
                      Đột phá 2025–2026
                    </span>
                  )}
                </div>
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
                  {trial.categoryLabel}
                </span>
              </div>

              <div className="num-tabular mt-2.5 grid grid-cols-1 gap-2 text-xs lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <span className="block text-[10px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                    Quần thể &amp; Thiết kế
                  </span>
                  <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {trial.population} — <em>{trial.comparison}</em>
                  </p>
                </div>
                <div className="rounded-lg bg-white/90 p-2.5 ring-1 ring-slate-200/70 lg:col-span-5 dark:bg-slate-950/50 dark:ring-slate-800">
                  <span className="block text-[10px] font-extrabold text-rose-700 uppercase dark:text-rose-300">
                    Kết quả Chính
                  </span>
                  <p className="mt-0.5 leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                    {trial.primaryResult}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <span className="block text-[10px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                    Ý nghĩa Thực hành Lâm sàng
                  </span>
                  <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {trial.clinicalMeaning}
                  </p>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

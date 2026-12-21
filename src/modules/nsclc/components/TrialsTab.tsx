import { useMemo, useState } from 'react';
import { Award, Clock, Search } from 'lucide-react';
import { normalizeSearchText } from '../../../utils/format';
import {
  FIFTY_YEAR_TIMELINE,
  PIVOTAL_TRIALS,
  TRIAL_CATEGORIES,
  type TrialCategoryId,
} from '../data/trialsData';
import { getToneBadgeClasses, getToneCardClasses } from './toneStyles';

export function TrialsTab() {
  const [selectedCat, setSelectedCat] = useState<TrialCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredTrials = useMemo(() => {
    const q = normalizeSearchText(query);
    return PIVOTAL_TRIALS.filter((trial) => {
      if (selectedCat !== 'all' && trial.category !== selectedCat) return false;
      if (!q) return true;
      const haystack = normalizeSearchText(
        [
          trial.name,
          trial.categoryLabel,
          trial.designAndN,
          trial.populationAndArms,
          trial.primaryResults,
          trial.clinicalTakeaway,
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [selectedCat, query]);

  return (
    <div className="space-y-4">
      {/* 50-Year Timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Dòng thời gian 50 năm Đột phá Điều trị NSCLC (1973 → 2026)
          </h2>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {FIFTY_YEAR_TIMELINE.map((era) => (
            <div
              key={era.period}
              className={`rounded-xl border p-3.5 ${getToneCardClasses(era.tone)}`}
            >
              <span className={`num-tabular inline-block rounded-md px-2 py-0.5 text-[11px] font-black ${getToneBadgeClasses(era.tone)}`}>
                {era.period}
              </span>
              <h3 className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                {era.title}
              </h3>
              <ul className="num-tabular mt-2 space-y-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                {era.milestones.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Tra cứu Toàn bộ 6 Bảng Nghiên cứu Bản lề (Pivotal Trials &amp; RWE Việt Nam)
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Hiển thị <strong className="num-tabular">{filteredTrials.length}</strong> / {PIVOTAL_TRIALS.length} cụm thử nghiệm chuẩn xác (HR, 95% CI, p-value, mPFS, mOS, pCR)
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên thử nghiệm, thuốc, EGFR, PACIFIC..."
              aria-label="Tìm kiếm nghiên cứu bản lề NSCLC"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-400 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* 6-Table Filter Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {TRIAL_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span className="hidden md:inline">{cat.label}</span>
                <span className="md:hidden">{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Trial Cards / Responsive Table */}
        <div className="mt-4 space-y-3">
          {filteredTrials.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Không tìm thấy thử nghiệm phù hợp với &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredTrials.map((trial) => (
              <article
                key={trial.id}
                className={`rounded-xl border p-3.5 transition ${
                  trial.isVietnam
                    ? 'border-orange-300 bg-orange-50/55 dark:border-orange-500/45 dark:bg-orange-950/25'
                    : 'border-slate-200 bg-slate-50/50 hover:border-emerald-300/80 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-emerald-500/35'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-sm font-black text-slate-900 dark:text-white">
                      <Award className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {trial.name}
                    </span>
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10.5px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {trial.designAndN}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                    {trial.categoryLabel}
                  </span>
                </div>

                <div className="num-tabular mt-2.5 grid grid-cols-1 gap-2 text-xs lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <span className="block text-[10px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                      Đối tượng &amp; Nhánh
                    </span>
                    <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      {trial.populationAndArms}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/90 p-2.5 ring-1 ring-slate-200/70 lg:col-span-5 dark:bg-slate-950/50 dark:ring-slate-800">
                    <span className="block text-[10px] font-extrabold text-emerald-700 uppercase dark:text-emerald-300">
                      Kết quả Chính (HR / CI / OS / PFS / pCR)
                    </span>
                    <p className="mt-0.5 leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                      {trial.primaryResults}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <span className="block text-[10px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                      Ý nghĩa Lâm sàng &amp; An toàn
                    </span>
                    <p className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      {trial.clinicalTakeaway}
                    </p>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

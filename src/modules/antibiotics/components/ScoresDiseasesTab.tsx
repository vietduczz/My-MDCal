import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Pill,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { normalizeSearchText } from '../../../utils/format';
import { calculateMascc } from '../calculations';
import { DIAGNOSES_15 } from '../data/diagnoses15';
import type { DiagnosisChapterId, DiagnosisId, MasccInput } from '../types';
import { splitClinicalLines } from '../utils/uiHelpers';

interface ScoresDiseasesTabProps {
  patientAgeYears: number | null;
  onApplyDiagnosisTier: (diagnosisId: DiagnosisId, tierId: string) => void;
}

function getChapterColorClasses(chapter: DiagnosisChapterId): {
  badge: string;
  border: string;
} {
  switch (chapter) {
    case 'respiratory':
      return {
        badge: 'bg-sky-100 text-sky-900 border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800',
        border: 'border-l-sky-500',
      };
    case 'sepsis':
      return {
        badge: 'bg-red-100 text-red-900 border-red-200 dark:bg-red-950/70 dark:text-red-200 dark:border-red-800',
        border: 'border-l-red-600',
      };
    case 'skin_gi':
      return {
        badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
        border: 'border-l-amber-500',
      };
    case 'bone_cns_gu_fn':
    default:
      return {
        badge: 'bg-purple-100 text-purple-900 border-purple-200 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-800',
        border: 'border-l-purple-600',
      };
  }
}

export function ScoresDiseasesTab({
  patientAgeYears,
  onApplyDiagnosisTier,
}: ScoresDiseasesTabProps) {
  const [mascc, setMascc] = useState<MasccInput>({
    symptomBurden: 'none_mild',
    noHypotension: true,
    noCopd: true,
    solidOrNoFungalHeme: true,
    noDehydration: true,
    outpatientOnset: true,
    ageLt60: patientAgeYears !== null ? patientAgeYears < 60 : false,
  });

  const [chapterFilter, setChapterFilter] = useState<'all' | DiagnosisChapterId>(
    'all'
  );
  const [diseaseSearch, setDiseaseSearch] = useState('');

  const masccRes = calculateMascc(mascc);

  const filteredDiagnoses = useMemo(() => {
    const q = normalizeSearchText(diseaseSearch);
    return DIAGNOSES_15.filter((d) => {
      if (chapterFilter !== 'all' && d.chapter !== chapterFilter) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        `${d.name} ${d.chapterLabel} ${d.tiers
          .map((t) => `${t.label} ${t.regimenSummary} ${t.standardDosing}`)
          .join(' ')}`
      );
      return hay.includes(q);
    });
  }, [chapterFilter, diseaseSearch]);

  return (
    <div className="space-y-5">
      {/* 1. MASCC RISK INDEX (FEBRILE NEUTROPENIA — FULL WIDTH CLEAN CARD) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
                Thang điểm MASCC Risk Index (Sốt giảm bạch cầu hạt — ANC &lt; 500/µL)
              </h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                &lt; 21 điểm (hoặc ANC &lt; 500 dự kiến &gt; 7 ngày, suy tạng) = Nguy cơ cao → BẮT BUỘC kháng sinh IV trong 60 phút
              </p>
            </div>
          </div>
          <span
            className={`num-tabular rounded-xl px-3.5 py-1.5 text-sm font-black shadow-xs ${
              masccRes.riskTier === 'high'
                ? 'bg-red-600 text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {masccRes.score} / 26 điểm
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-7">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'none_mild', label: 'Triệu chứng không / nhẹ (+5)' },
                  { id: 'moderate', label: 'Triệu chứng trung bình (+3)' },
                  { id: 'severe', label: 'Triệu chứng nặng (0)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setMascc((prev) => ({ ...prev, symptomBurden: opt.id }))
                  }
                  className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                    mascc.symptomBurden === opt.id
                      ? 'border-teal-600 bg-teal-700 text-white shadow-xs dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(
                [
                  { k: 'noHypotension', l: 'Không tụt huyết áp (HATT > 90) (+5)' },
                  { k: 'noCopd', l: 'Không mắc COPD (+4)' },
                  {
                    k: 'solidOrNoFungalHeme',
                    l: 'U đặc hoặc U huyết học chưa nhiễm nấm (+4)',
                  },
                  { k: 'noDehydration', l: 'Không mất nước cần truyền dịch (+3)' },
                  { k: 'outpatientOnset', l: 'Khởi phát sốt ngoại trú (+3)' },
                  { k: 'ageLt60', l: 'Tuổi < 60 (+2)' },
                ] as { k: keyof Omit<MasccInput, 'symptomBurden'>; l: string }[]
              ).map((item) => (
                <label
                  key={item.k}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition ${
                    mascc[item.k]
                      ? 'border-teal-300 bg-teal-50/75 font-bold text-teal-950 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-100'
                      : 'border-slate-200 bg-slate-50/70 font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300'
                  }`}
                >
                  <span>{item.l}</span>
                  <input
                    type="checkbox"
                    checked={mascc[item.k]}
                    onChange={(e) =>
                      setMascc((prev) => ({ ...prev, [item.k]: e.target.checked }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div
              className={`h-full rounded-xl border-2 p-4 text-xs ${
                masccRes.riskTier === 'high'
                  ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-100'
                  : 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
              }`}
            >
              <p className="text-sm font-black uppercase">{masccRes.label}</p>
              <p className="mt-2 text-[13px] leading-relaxed font-medium">
                {masccRes.recommendation}
              </p>
              <button
                type="button"
                onClick={() =>
                  onApplyDiagnosisTier('febrile_neutropenia', 'fn_high_risk')
                }
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-slate-800 dark:bg-teal-400 dark:text-slate-950"
              >
                Mở phác đồ Sốt giảm BCH ở Tab 1 <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE 15 INFECTIOUS DISEASE PROTOCOLS (SEPARATED LARGER LINES!) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
                Trọn bộ 15 Phác đồ Nhiễm khuẩn (QĐ 708/QĐ-BYT)
              </h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Trình bày từng phác đồ theo dòng riêng biệt, cỡ chữ rõ nét — bấm để áp dụng thẳng vào Tab 1 chỉnh liều theo CrCl.
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={diseaseSearch}
              onChange={(e) => setDiseaseSearch(e.target.value)}
              placeholder="Tìm bệnh lý, COPD, CAP, SBP, VMN..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-950 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Chapter Filter Pills */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'Tất cả (15)' },
              { id: 'respiratory', label: 'Hô hấp (4)' },
              { id: 'sepsis', label: 'NKH & Sốc NK (1)' },
              { id: 'skin_gi', label: 'Da & Tiêu hóa (5)' },
              { id: 'bone_cns_gu_fn', label: 'Xương · TKTW · Tiết niệu · SGMD (5)' },
            ] as { id: 'all' | DiagnosisChapterId; label: string }[]
          ).map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterFilter(ch.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                chapterFilter === ch.id
                  ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-400 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredDiagnoses.map((diag) => {
            const chapterStyle = getChapterColorClasses(diag.chapter);
            return (
              <div
                key={diag.id}
                className={`rounded-2xl border border-slate-200 border-l-4 ${chapterStyle.border} bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-black text-slate-950 dark:text-white">
                    {diag.name}
                  </h3>
                  <span
                    className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-extrabold ${chapterStyle.badge}`}
                  >
                    {diag.chapterLabel}
                  </span>
                </div>

                <div className="space-y-3">
                  {diag.tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-[#111827]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                        <span className="text-sm font-extrabold text-teal-800 dark:text-teal-300">
                          {tier.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onApplyDiagnosisTier(diag.id, tier.id)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-teal-800 dark:bg-teal-400 dark:text-slate-950"
                        >
                          Chọn vào Tab 1 <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Separated Regimen Lines (Larger Font) */}
                      <div className="mt-2.5 space-y-1.5">
                        {splitClinicalLines(tier.regimenSummary).map((line, idx) => (
                          <div
                            key={line}
                            className="flex items-start gap-2 rounded-lg border border-teal-200/80 bg-teal-50/50 px-3 py-2 dark:border-teal-900/70 dark:bg-teal-950/30"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[11px] font-extrabold text-white dark:bg-teal-400 dark:text-slate-950">
                              {idx + 1}
                            </span>
                            <p className="text-sm leading-snug font-extrabold text-slate-950 dark:text-slate-50">
                              {line}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Separated Standard Dosing Lines (Larger Font) */}
                      <div className="mt-2.5 space-y-1.5">
                        <span className="block text-[11px] font-extrabold text-slate-500 uppercase dark:text-slate-400">
                          Liều chuẩn từng thuốc:
                        </span>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {splitClinicalLines(tier.standardDosing).map((doseLine) => (
                            <div
                              key={doseLine}
                              className="num-tabular flex items-start gap-2 rounded-lg border border-slate-200/90 bg-slate-50/80 px-3 py-2 text-[13px] font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
                            >
                              <Pill className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span>{doseLine}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="num-tabular mt-2.5 rounded-lg bg-sky-50/80 px-3 py-2 text-xs leading-relaxed font-medium text-sky-950 dark:bg-sky-950/35 dark:text-sky-100">
                        <strong>Thời gian &amp; lưu ý:</strong> {tier.durationAndNotes}
                      </p>
                      {tier.outsideListNote && (
                        <p className="mt-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 dark:border-amber-800 dark:bg-amber-950/45 dark:text-amber-200">
                          • {tier.outsideListNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

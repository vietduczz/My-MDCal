import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { normalizeSearchText } from '../../../utils/format';
import { calculateCurb65, calculateMascc } from '../calculations';
import { DIAGNOSES_15 } from '../data/diagnoses15';
import type {
  Curb65Input,
  DiagnosisChapterId,
  DiagnosisId,
  MasccInput,
} from '../types';

interface ScoresDiseasesTabProps {
  patientAgeYears: number | null;
  onApplyDiagnosisTier: (diagnosisId: DiagnosisId, tierId: string) => void;
}

export function ScoresDiseasesTab({
  patientAgeYears,
  onApplyDiagnosisTier,
}: ScoresDiseasesTabProps) {
  const [curb, setCurb] = useState<Curb65Input>({
    confusion: false,
    ureaGt7: false,
    rrGe30: false,
    lowBp: false,
    ageGe65: patientAgeYears !== null && patientAgeYears >= 65,
  });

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

  const curbRes = calculateCurb65(curb);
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
      {/* 1. TWO INTERACTIVE STRATIFICATION SCORES (CURB-65 & MASCC) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* CURB-65 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  Thang điểm CURB-65 (Viêm phổi cộng đồng — CAP)
                </h2>
                <p className="text-[11px] text-slate-500">
                  0–1: Ngoại trú · 2: Khoa nội · 3–5: Nặng / ICU
                </p>
              </div>
            </div>
            <span
              className={`num-tabular rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                curbRes.disposition === 'icu'
                  ? 'bg-red-600 text-white'
                  : curbRes.disposition === 'ward'
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              {curbRes.score}/5 điểm
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            {(
              [
                { k: 'confusion', l: 'C — Lú lẫn mới khởi phát (+1)' },
                { k: 'ureaGt7', l: 'U — Ure máu > 7 mmol/L (BUN > 19 mg/dL) (+1)' },
                { k: 'rrGe30', l: 'R — Nhịp thở ≥ 30 lần/phút (+1)' },
                { k: 'lowBp', l: 'B — Huyết áp thấp (HATT < 90 hoặc HATTr ≤ 60 mmHg) (+1)' },
                { k: 'ageGe65', l: '65 — Tuổi ≥ 65 (+1)' },
              ] as { k: keyof Curb65Input; l: string }[]
            ).map((item) => (
              <label
                key={item.k}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {item.l}
                </span>
                <input
                  type="checkbox"
                  checked={curb[item.k]}
                  onChange={(e) =>
                    setCurb((prev) => ({ ...prev, [item.k]: e.target.checked }))
                  }
                  className="h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                />
              </label>
            ))}
          </div>

          <div
            className={`mt-3 rounded-xl border-l-4 p-3 text-xs ${
              curbRes.disposition === 'icu'
                ? 'border-red-600 bg-red-50 text-red-950 dark:bg-red-950/45 dark:text-red-100'
                : curbRes.disposition === 'ward'
                  ? 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100'
                  : 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
            }`}
          >
            <p className="font-extrabold">{curbRes.label}</p>
            <p className="mt-1 leading-relaxed">{curbRes.recommendation}</p>
            <button
              type="button"
              onClick={() => onApplyDiagnosisTier('cap', curbRes.suggestedTierId)}
              className="mt-2 inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800 dark:bg-teal-500 dark:text-slate-950"
            >
              Áp dụng nhánh CAP này vào Tab 1 <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </section>

        {/* MASCC RISK INDEX */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  MASCC Risk Index (Sốt giảm bạch cầu hạt — ANC &lt; 500/µL)
                </h2>
                <p className="text-[11px] text-slate-500">
                  &lt; 21 điểm = Nguy cơ cao → KS IV trong 60 phút
                </p>
              </div>
            </div>
            <span
              className={`num-tabular rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                masccRes.riskTier === 'high'
                  ? 'bg-red-600 text-white'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              {masccRes.score}/26 điểm
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'none_mild', label: 'TC không/nhẹ (+5)' },
                  { id: 'moderate', label: 'TC trung bình (+3)' },
                  { id: 'severe', label: 'TC nặng (0)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setMascc((prev) => ({ ...prev, symptomBurden: opt.id }))
                  }
                  className={`rounded-xl border px-2 py-1.5 text-[11px] font-bold transition ${
                    mascc.symptomBurden === opt.id
                      ? 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600 dark:bg-teal-950/50 dark:text-teal-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {(
                [
                  { k: 'noHypotension', l: 'Không tụt HA (HATT > 90) (+5)' },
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
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">
                    {item.l}
                  </span>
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

          <div
            className={`mt-3 rounded-xl border-l-4 p-3 text-xs ${
              masccRes.riskTier === 'high'
                ? 'border-red-600 bg-red-50 text-red-950 dark:bg-red-950/45 dark:text-red-100'
                : 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100'
            }`}
          >
            <p className="font-extrabold">{masccRes.label}</p>
            <p className="mt-1 leading-relaxed">{masccRes.recommendation}</p>
            <button
              type="button"
              onClick={() =>
                onApplyDiagnosisTier('febrile_neutropenia', 'fn_high_risk')
              }
              className="mt-2 inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-slate-800 dark:bg-teal-500 dark:text-slate-950"
            >
              Mở phác đồ Sốt giảm BCH ở Tab 1 <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </section>
      </div>

      {/* 2. COMPLETE 15 INFECTIOUS DISEASE PROTOCOLS BROWSER (QĐ 708/QĐ-BYT) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                Trọn bộ 15 Phác đồ Nhiễm khuẩn (QĐ 708/QĐ-BYT)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ánh xạ trực tiếp vào 24 kháng sinh tiêm/truyền — bấm vào bất kỳ nhánh nào để đưa thẳng sang Tab 1 hiệu chỉnh theo bệnh nhân.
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                chapterFilter === ch.id
                  ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredDiagnoses.map((diag) => (
            <div
              key={diag.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-50">
                  {diag.name}
                </h3>
                <span className="rounded-md bg-teal-100/80 px-2 py-0.5 text-[10px] font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-300">
                  {diag.chapterLabel}
                </span>
              </div>

              <div className="space-y-2">
                {diag.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="font-extrabold text-teal-800 dark:text-teal-300">
                        {tier.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => onApplyDiagnosisTier(diag.id, tier.id)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-300 bg-teal-50 px-2 py-1 text-[10px] font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                      >
                        Chọn vào Tab 1 <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="mt-1 font-bold text-slate-900 dark:text-slate-100">
                      Phác đồ: {tier.regimenSummary}
                    </p>
                    <p className="num-tabular mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong>Liều chuẩn:</strong> {tier.standardDosing}
                    </p>
                    <p className="num-tabular mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong>Thời gian &amp; lưu ý:</strong> {tier.durationAndNotes}
                    </p>
                    {tier.outsideListNote && (
                      <p className="mt-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                        • {tier.outsideListNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

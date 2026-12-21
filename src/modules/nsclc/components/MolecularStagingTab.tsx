import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Dna,
  GitBranch,
  Layers,
  Microscope,
  ShieldAlert,
} from 'lucide-react';
import { formatViNumber, parseClinicalNumber } from '../../../utils/format';
import {
  calculatePreopPulmonaryFunction,
  calculateTnmStage,
} from '../calculations';
import {
  CO_MUTATION_CARDS,
  DRIVER_FREQUENCY_ROWS,
  EGFR_STRUCTURAL_ROWS,
  HRCT_DIFFERENTIAL_ROWS,
  LOBAR_DISSECTION_RULES,
  MEDIASTINAL_PROCEDURE_ROWS,
  MULTIFOCAL_4_RULES,
  OTHER_9_DRIVERS,
  PDL1_ASSAY_ROWS,
  PRETX_WORKUP_ROWS,
  RESISTANCE_4D_ROWS,
  STAGE_COMPARISON_8_VS_9,
  TESTING_PLATFORM_ROWS,
  TNM_DEFINITIONS_ROWS,
} from '../data/molecularStagingData';
import type { MCategory, NCategory, ResectionType, TCategory } from '../types';
import { getToneBadgeClasses, getToneCardClasses } from './toneStyles';

type MolStageSubTab = 'tnm_staging' | 'drivers_comut' | 'pdl1_resist_mrd' | 'workup_nodes_hrct';

const T_OPTIONS: TCategory[] = ['TX', 'T0', 'Tis', 'T1mi', 'T1a', 'T1b', 'T1c', 'T2a', 'T2b', 'T3', 'T4'];
const N_OPTIONS: NCategory[] = ['N0', 'N1', 'N2a', 'N2b', 'N3'];
const M_OPTIONS: MCategory[] = ['M0', 'M1a', 'M1b', 'M1c1', 'M1c2'];

export function MolecularStagingTab() {
  const [subTab, setSubTab] = useState<MolStageSubTab>('tnm_staging');

  // Interactive TNM AJCC 8 <-> 9 calculator
  const [tVal, setTVal] = useState<TCategory>('T1b');
  const [nVal, setNVal] = useState<NCategory>('N2a');
  const [mVal, setMVal] = useState<MCategory>('M0');

  // Interactive Pre-op Pulmonary Function calculator
  const [fev1Raw, setFev1Raw] = useState('68');
  const [dlcoRaw, setDlcoRaw] = useState('60');
  const [resectionType, setResectionType] = useState<ResectionType>('lobectomy');
  const [segmentsRaw, setSegmentsRaw] = useState('4');
  const [vo2Raw, setVo2Raw] = useState('17,5');

  const tnmResult = useMemo(
    () => calculateTnmStage(tVal, nVal, mVal),
    [tVal, nVal, mVal]
  );

  const pulmoResult = useMemo(
    () =>
      calculatePreopPulmonaryFunction({
        preopFev1Pct: parseClinicalNumber(fev1Raw) ?? 0,
        preopDlcoPct: parseClinicalNumber(dlcoRaw) ?? 0,
        resectionType,
        customSegmentsRemoved: parseClinicalNumber(segmentsRaw) ?? 3,
        vo2Max: parseClinicalNumber(vo2Raw),
      }),
    [fev1Raw, dlcoRaw, resectionType, segmentsRaw, vo2Raw]
  );

  return (
    <div className="space-y-4">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs dark:border-slate-800 dark:bg-[#111827]">
        {[
          { id: 'tnm_staging' as const, label: 'TNM AJCC 8 ↔ 9 & Hô hấp Tiền phẫu', icon: Layers },
          { id: 'drivers_comut' as const, label: '10 Đích Phân tử, EGFR & Đồng đột biến', icon: Dna },
          { id: 'pdl1_resist_mrd' as const, label: 'PD-L1 Blueprint, Kháng 4D & ctDNA/MRD', icon: GitBranch },
          { id: 'workup_nodes_hrct' as const, label: 'Cận LS, 14 Trạm Hạch IASLC & HRCT ILD', icon: Microscope },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: TNM AJCC 8 vs 9 CALCULATOR + PREOP PULMONARY FUNCTION */}
      {subTab === 'tnm_staging' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            {/* TNM AJCC 8th vs 9th Interactive Staging Engine */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 xl:col-span-7 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Công cụ Phân giai đoạn TNM: AJCC 8th ↔ AJCC 9th (NCCN v5.2026)
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tự động phát hiện dịch chuyển giai đoạn với N2a/N2b &amp; M1c1/M1c2 + Sống còn 2–5 năm IASLC
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {[
                    { label: 'T1c N1', t: 'T1c' as TCategory, n: 'N1' as NCategory, m: 'M0' as MCategory },
                    { label: 'T1b N2a ↓', t: 'T1b' as TCategory, n: 'N2a' as NCategory, m: 'M0' as MCategory },
                    { label: 'T2a N2b ↑', t: 'T2a' as TCategory, n: 'N2b' as NCategory, m: 'M0' as MCategory },
                    { label: 'T3 N2a ↓', t: 'T3' as TCategory, n: 'N2a' as NCategory, m: 'M0' as MCategory },
                    { label: 'M1c1', t: 'T3' as TCategory, n: 'N2b' as NCategory, m: 'M1c1' as MCategory },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setTVal(preset.t);
                        setNVal(preset.n);
                        setMVal(preset.m);
                      }}
                      className="rounded-lg bg-slate-100 px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:bg-emerald-100 hover:text-emerald-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-200"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* T / N / M Selectors */}
              <div className="mt-4 space-y-3">
                <div>
                  <span className="text-[11px] font-extrabold text-slate-600 uppercase dark:text-slate-300">
                    Khối u nguyên phát (T)
                  </span>
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                    {T_OPTIONS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTVal(t)}
                        className={`rounded-lg border px-2 py-1.5 text-xs font-extrabold transition ${
                          tVal === t
                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-600 uppercase dark:text-slate-300">
                      Hạch vùng (N — tách N2a / N2b)
                    </span>
                    <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                      {N_OPTIONS.map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setNVal(n)}
                          className={`rounded-lg border px-1.5 py-1.5 text-xs font-extrabold transition ${
                            nVal === n
                              ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-600 uppercase dark:text-slate-300">
                      Di căn xa (M — tách M1c1 / M1c2)
                    </span>
                    <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                      {M_OPTIONS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMVal(m)}
                          className={`rounded-lg border px-1 py-1.5 text-xs font-extrabold transition ${
                            mVal === m
                              ? 'border-rose-600 bg-rose-600 text-white dark:border-rose-500 dark:bg-rose-500 dark:text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Result Hero */}
              <div className="mt-4 rounded-2xl border-2 border-emerald-400/80 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/40 p-4 dark:border-emerald-500/50 dark:from-emerald-950/35 dark:via-[#111827] dark:to-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center shadow-2xs dark:border-slate-700 dark:bg-slate-900">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                        AJCC 8th
                      </span>
                      <span className="num-tabular text-lg font-black text-slate-700 dark:text-slate-200">
                        GĐ {tnmResult.ajcc8Stage}
                      </span>
                    </div>
                    <span className="text-sm font-black text-slate-400">→</span>
                    <div className="rounded-xl bg-emerald-600 px-3.5 py-2 text-center text-white shadow-sm dark:bg-emerald-400 dark:text-slate-950">
                      <span className="block text-[10px] font-extrabold uppercase opacity-90">
                        AJCC 9th (2026)
                      </span>
                      <span className="num-tabular text-lg font-black">
                        GĐ {tnmResult.ajcc9Stage}
                      </span>
                    </div>
                  </div>

                  {tnmResult.shiftDirection === 'downstaged' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                      <ArrowDownRight className="h-4 w-4" />
                      HẠ BẬC AJCC 9th
                    </span>
                  )}
                  {tnmResult.shiftDirection === 'upstaged' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-extrabold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
                      <ArrowUpRight className="h-4 w-4" />
                      TĂNG BẬC AJCC 9th
                    </span>
                  )}
                  {tnmResult.shiftDirection === 'subclassified' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
                      PHÂN TÁCH MỚI 9th
                    </span>
                  )}
                </div>

                <p className="num-tabular mt-3 text-xs leading-relaxed font-bold text-slate-900 dark:text-slate-100">
                  {tnmResult.shiftExplanation}
                </p>

                <div className="num-tabular mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/90 p-2.5 ring-1 ring-slate-200/80 dark:bg-slate-900/70 dark:ring-slate-800">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                      OS Lâm sàng (2 năm / 5 năm)
                    </span>
                    <span className="mt-0.5 block font-black text-slate-900 dark:text-white">
                      {tnmResult.clinicalSurvival2y5y}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/90 p-2.5 ring-1 ring-slate-200/80 dark:bg-slate-900/70 dark:ring-slate-800">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                      OS Bệnh học (2 năm / 5 năm)
                    </span>
                    <span className="mt-0.5 block font-black text-slate-900 dark:text-white">
                      {tnmResult.pathologicSurvival2y5y}
                    </span>
                  </div>
                </div>
                {tnmResult.medianSurvivalNote && (
                  <p className="num-tabular mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {tnmResult.medianSurvivalNote}
                  </p>
                )}

                <div className="mt-3 rounded-xl border border-emerald-200/90 bg-white/90 p-3 text-xs leading-relaxed text-slate-800 dark:border-emerald-500/30 dark:bg-slate-900/80 dark:text-slate-200">
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    Định hướng MDT:
                  </strong>{' '}
                  {tnmResult.treatmentImplications}
                </div>
              </div>
            </section>

            {/* Pre-op Pulmonary Function & CPET Calculator */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 xl:col-span-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Dự báo Hô hấp Tiền phẫu (ppoFEV1 / ppoDLCO)
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Chỉ định CPET khi &lt;40% · Phân tầng VO₂max
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    FEV1 tiền phẫu (%)
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={fev1Raw}
                    onChange={(e) => setFev1Raw(e.target.value)}
                    className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    DLCO tiền phẫu (%)
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={dlcoRaw}
                    onChange={(e) => setDlcoRaw(e.target.value)}
                    className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                </label>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Loại phẫu thuật dự kiến
                  </span>
                  <select
                    value={resectionType}
                    onChange={(e) => setResectionType(e.target.value as ResectionType)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  >
                    <option value="lobectomy" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Cắt thùy phổi (−15%)
                    </option>
                    <option value="multisegment" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Cắt đa phân thùy (−12%)
                    </option>
                    <option value="single_segment" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Cắt 1 phân thùy (−5%)
                    </option>
                    <option value="wedge" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Cắt hình chêm (−4%)
                    </option>
                    <option value="custom_segments" className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      Tự nhập số phân thùy / 19
                    </option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    VO₂max CPET (mL/kg/phút)
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Tùy chọn (vd 17,5)"
                    value={vo2Raw}
                    onChange={(e) => setVo2Raw(e.target.value)}
                    className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-900"
                  />
                </label>
              </div>

              {resectionType === 'custom_segments' && (
                <label className="mt-3 block">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Số phân thùy cắt bỏ (tổng 19 phân thùy)
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={segmentsRaw}
                    onChange={(e) => setSegmentsRaw(e.target.value)}
                    className="num-tabular mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                  />
                </label>
              )}

              <div className="num-tabular mt-4 grid grid-cols-2 gap-2.5">
                <div
                  className={`rounded-xl border p-3 text-center ${
                    pulmoResult.ppoFev1Pct < 40
                      ? 'border-rose-400 bg-rose-50 dark:border-rose-500/60 dark:bg-rose-950/35'
                      : 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/25'
                  }`}
                >
                  <span className="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300">
                    ppoFEV1 (−{formatViNumber(pulmoResult.reductionPct, 1)}%)
                  </span>
                  <span className="mt-0.5 block text-xl font-black text-slate-900 dark:text-white">
                    {formatViNumber(pulmoResult.ppoFev1Pct, 1)}%
                  </span>
                </div>
                <div
                  className={`rounded-xl border p-3 text-center ${
                    pulmoResult.ppoDlcoPct < 40
                      ? 'border-rose-400 bg-rose-50 dark:border-rose-500/60 dark:bg-rose-950/35'
                      : 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/25'
                  }`}
                >
                  <span className="block text-[10.5px] font-bold text-slate-600 dark:text-slate-300">
                    ppoDLCO
                  </span>
                  <span className="mt-0.5 block text-xl font-black text-slate-900 dark:text-white">
                    {formatViNumber(pulmoResult.ppoDlcoPct, 1)}%
                  </span>
                </div>
              </div>

              {pulmoResult.vo2Label && (
                <div
                  className={`mt-3 rounded-xl border p-2.5 text-xs font-bold ${
                    pulmoResult.vo2RiskTier === 'contraindicated'
                      ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/40 dark:text-rose-100'
                      : pulmoResult.vo2RiskTier === 'high'
                        ? 'border-orange-300 bg-orange-50 text-orange-950 dark:border-orange-500/50 dark:bg-orange-950/35 dark:text-orange-100'
                        : 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-500/50 dark:bg-sky-950/35 dark:text-sky-100'
                  }`}
                >
                  {pulmoResult.vo2Label}
                </div>
              )}

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {pulmoResult.summary}
              </p>
            </section>
          </div>

          {/* TNM Definitions + Stage Comparison Table + 4 Multifocal Rules */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Đối chiếu Toàn bộ Nhóm Giai đoạn AJCC 8th vs AJCC 9th &amp; 4 Hình thái Đa ổ
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">GĐ</th>
                    <th className="px-3 py-2.5">AJCC 8th Edition</th>
                    <th className="px-3 py-2.5">Dịch chuyển trong AJCC 9th (ST-5)</th>
                    <th className="px-3 py-2.5">OS Lâm sàng (2y/5y)</th>
                    <th className="px-3 py-2.5">OS Bệnh học (2y/5y)</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {STAGE_COMPARISON_8_VS_9.map((row) => (
                    <tr key={row.stage} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.stage}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-200">
                        {row.ajcc8}
                      </td>
                      <td className="px-3 py-2 font-bold text-emerald-800 dark:text-emerald-300">
                        {row.ajcc9Shift}
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900 dark:text-white">
                        {row.clin2y5y}
                      </td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">
                        {row.path2y5y}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/55">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase dark:text-white">
                  Quy tắc 4 Hình thái Tổn thương Đa ổ tại Phổi (IASLC)
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {MULTIFOCAL_4_RULES.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/75 p-3.5 dark:border-amber-500/40 dark:bg-amber-950/30">
                <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-amber-950 uppercase dark:text-amber-200">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Định nghĩa Cốt lõi T / N / M (Tránh bẫy nguồn cũ!)
                </h4>
                <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11.5px] leading-relaxed text-slate-800 dark:text-slate-200">
                  {TNM_DEFINITIONS_ROWS.map((d) => (
                    <p key={d.code}>
                      <strong className="text-emerald-800 dark:text-emerald-300">{d.code}:</strong>{' '}
                      {d.definition}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: 10 MOLECULAR TARGETS, EGFR STRUCTURE & CO-MUTATIONS */}
      {subTab === 'drivers_comut' && (
        <div className="space-y-4">
          {/* Co-mutations Red Alert */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {CO_MUTATION_CARDS.map((card) => (
              <div
                key={card.title}
                className={`rounded-2xl border p-4 shadow-2xs ${getToneCardClasses(card.tone)}`}
              >
                <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(card.tone)}`}>
                  Đồng đột biến Tiên lượng Xấu
                </span>
                <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="num-tabular mt-1 text-xs font-bold text-rose-800 dark:text-rose-200">
                  {card.impact}
                </p>
                <p className="num-tabular mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {card.action}
                </p>
              </div>
            ))}
          </div>

          {/* Driver Frequency Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Chênh lệch Tần suất Đích phân tử: Châu Âu/Mỹ · Đông Á · 🇻🇳 Việt Nam
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Khoảng 2/3 ca LUAD mang oncogenic drivers loại trừ lẫn nhau trên trục RTK → RAS-RAF-MEK-ERK → PI3K-AKT-mTOR → JAK-STAT.
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Gen / Đích</th>
                    <th className="px-3 py-2.5">Châu Âu / Mỹ (LUAD)</th>
                    <th className="px-3 py-2.5">Đông Á (Tan JCO 2022)</th>
                    <th className="px-3 py-2.5">🇻🇳 Việt Nam (Nội địa &amp; BVUB)</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {DRIVER_FREQUENCY_ROWS.map((row) => (
                    <tr key={row.gene} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.gene}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.westRate}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-800 dark:text-slate-200">
                        {row.eastAsiaRate}
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-emerald-800 dark:text-emerald-300">
                        {row.vietnamRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* EGFR Structural Classification */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Phân loại Cấu trúc Đột biến EGFR (Exons 18–21, aa 688–875)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Phân nhóm EGFR</th>
                    <th className="px-3 py-2.5">Tần suất Quốc tế</th>
                    <th className="px-3 py-2.5">Cấu trúc Túi ATP &amp; Tiên lượng TKI</th>
                    <th className="px-3 py-2.5">Dữ liệu 🇻🇳 Việt Nam</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {EGFR_STRUCTURAL_ROWS.map((row) => (
                    <tr key={row.subgroup} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.subgroup}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-800 dark:text-slate-200">
                        {row.globalFreq}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.structureAndPrognosis}
                      </td>
                      <td className="px-3 py-2.5 align-top font-bold text-emerald-800 dark:text-emerald-300">
                        {row.vietnamData}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 9 Other Molecular Drivers */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Cơ chế Sinh học &amp; Kiểu hình 9 Đích phân tử Khác Ngoài EGFR
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {OTHER_9_DRIVERS.map((item) => (
                <div
                  key={item.driver}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/55"
                >
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(item.tone)}`}>
                    {item.driver}
                  </span>
                  <p className="num-tabular mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {item.mechanism}
                  </p>
                  <p className="num-tabular mt-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Kiểu hình: {item.clinicalPhenotype}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 3: PD-L1 BLUEPRINT, 4D RESISTANCE & ctDNA/MRD */}
      {subTab === 'pdl1_resist_mrd' && (
        <div className="space-y-4">
          {/* PD-L1 & IMMUNOTARGET Alert */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                PD-L1 TPS/TC (Blueprint Harmony) &amp; Bẫy Miễn dịch Đơn trị ở Driver+
              </h3>
              <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-extrabold text-purple-800 dark:bg-purple-500/20 dark:text-purple-200">
                22C3 · 28-8 · SP263 tương đương (OPA &gt;90%) · SP142 yếu hơn
              </span>
            </div>

            <div className="mt-3 rounded-xl border border-rose-300 bg-rose-50/85 p-3 text-xs leading-relaxed text-rose-950 dark:border-rose-500/50 dark:bg-rose-950/35 dark:text-rose-100">
              <strong className="font-extrabold">CẢNH BÁO IMMUNOTARGET (n=551) &amp; Lisberg 2018:</strong> ORR đơn trị ICI: <strong>ALK 0%</strong>, <strong>RET 6%</strong>, <strong>HER2 7%</strong>, <strong>EGFR 12%</strong> (mPFS 2,1 thg; Lisberg dừng sớm 0% đáp ứng thật sự + 1 tử vong viêm phổi khi nối erlotinib!), MET 16%, ROS1 17%, BRAF 24%, KRAS 26%. <strong>NCCN nghiêm cấm dùng đơn trị ICI khi chưa loại trừ EGFR/ALK!</strong>
            </div>

            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thuốc ICI</th>
                    <th className="px-3 py-2">Kháng thể</th>
                    <th className="px-3 py-2">Hệ thống Điểm &amp; Ngưỡng</th>
                    <th className="px-3 py-2">Máy nhuộm</th>
                    <th className="px-3 py-2">Phân loại</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {PDL1_ASSAY_ROWS.map((row) => (
                    <tr key={row.drug} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.drug}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-extrabold text-slate-900 dark:text-white">{row.antibody}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.scoringCutoff}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-400">{row.platform}</td>
                      <td className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">{row.regulatory}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4D Resistance Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Cơ chế Đề kháng Thuốc Đích (&ldquo;Mô hình 4D&rdquo;) &amp; Chiến lược Vượt kháng
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              4 trụ cột: <strong>(1) Disappearance</strong> (mất T790M) · <strong>(2) Displacement</strong> (On-target: T790M, C797S, ALK G1202R, ROS1 G2032R, RET G810S/R) · <strong>(3) Decentralization</strong> (Off-target: MET amp 15%, HER2) · <strong>(4) Phenotypic Disguise</strong> (SCLC ~5–15%, EMT, DTPs).
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Nhóm Thuốc Đích</th>
                    <th className="px-3 py-2.5">Cơ chế Đề kháng &amp; Tần suất</th>
                    <th className="px-3 py-2.5">Chiến lược Vượt kháng Đích danh</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {RESISTANCE_4D_ROWS.map((row) => (
                    <tr key={row.drugClass} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.drugClass}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.mechanisms}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.overcomeStrategy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Testing Platforms & MRD/ctDNA */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              So sánh Nền tảng Xét nghiệm Phân tử &amp; Vai trò Đột phá của ctDNA / MRD
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Phương pháp</th>
                    <th className="px-3 py-2">Đích Phát hiện Tốt nhất</th>
                    <th className="px-3 py-2">Thời gian / Chi phí</th>
                    <th className="px-3 py-2">Thực hành VN &amp; Lưu ý Kỹ thuật</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {TESTING_PLATFORM_ROWS.map((row) => (
                    <tr key={row.platform} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.platform}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.bestTargets}
                      </td>
                      <td className="px-3 py-2 align-top text-slate-600 dark:text-slate-400">
                        {row.tatCost}
                      </td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">
                        {row.vnPracticeNotes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="num-tabular mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs dark:border-sky-500/30 dark:bg-sky-950/30">
                <strong className="text-sky-900 dark:text-sky-200">TRACERx &amp; NeXT Personal</strong>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  ctDNA(−) trước mổ: 2y OS 90% vs cao 24% (NeXT 3,45 ppm: ctDNA− 5y OS 100%). MRD+ 120d: 93% tái phát (HR 6,8), thiên về di căn ngoài lồng ngực (71% &lt;1 năm).
                </p>
              </div>
              <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 text-xs dark:border-purple-500/30 dark:bg-purple-950/30">
                <strong className="text-purple-900 dark:text-purple-200">AEGEAN &amp; LAURA MRD</strong>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  AEGEAN: 100% ca pCR sạch ctDNA; C1D1 hậu phẫu HR 0,04. LAURA MRD: Osimertinib làm sạch MRD 84% vs 0%, đi trước CT trung vị −5,1 tháng!
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs dark:border-rose-500/30 dark:bg-rose-950/30">
                <strong className="text-rose-900 dark:text-rose-200">Quy tắc An toàn MRD hiện tại</strong>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  IMpower010: Cả MRD+ và MRD− đều hưởng lợi từ Atezo → <strong>CHƯA ĐƯỢC bỏ/giảm liều điều trị bổ trợ chỉ vì MRD âm tính</strong> (đặc biệt EGFR/ALK cần ngừa di căn não!).
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 4: PRE-TX WORKUP, 14 IASLC STATIONS, R(un) & HRCT ILD */}
      {subTab === 'workup_nodes_hrct' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Chuẩn Cận lâm sàng Trước Điều trị (DIAG-1..3) &amp; Độ Chính xác
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2.5">Phương tiện</th>
                    <th className="px-3 py-2.5">Chỉ định &amp; Kỹ thuật Chuẩn</th>
                    <th className="px-3 py-2.5">Độ chính xác &amp; Cảnh báo Lâm sàng</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {PRETX_WORKUP_ROWS.map((row) => (
                    <tr key={row.modality} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.modality}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-700 dark:text-slate-300">
                        {row.indication}
                      </td>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.accuracyAndWarnings}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 14 IASLC Nodal Stations & NIF + R(un) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Thăm dò Hạch Trung thất (14 Trạm IASLC) · Vét hạch Hệ thống · Diện cắt R(un) &amp; NIF
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Chỉ được mổ thẳng không cần thăm dò trung thất khi thỏa CẢ 3: <strong>(1) CT &amp; PET trung thất âm (cN0)</strong>, <strong>(2) U ngoại vi 1/3 ngoài</strong>, và <strong>(3) Kích thước ≤ 3 cm</strong>. Bắt buộc EBUS/EUS nếu hạch &gt;10 mm, FDG(+), cN1, u trung tâm, hoặc &gt;3 cm (EBUS âm mà nghi cao → xác nhận bằng VAM → nhạy gộp <strong>94%</strong>).
            </p>

            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Thủ thuật</th>
                    <th className="px-3 py-2">Trạm Hạch Tiếp cận Được</th>
                    <th className="px-3 py-2">Không tới được</th>
                    <th className="px-3 py-2">Độ nhạy / Đặc hiệu / NPV</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {MEDIASTINAL_PROCEDURE_ROWS.map((row) => (
                    <tr key={row.procedure} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.procedure}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-bold text-emerald-800 dark:text-emerald-300">
                        {row.accessibleStations}
                      </td>
                      <td className="px-3 py-2 font-semibold text-rose-700 dark:text-rose-300">
                        {row.inaccessibleStations}
                      </td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                        {row.accuracy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/55">
                <strong className="text-slate-900 dark:text-white">
                  Vét hạch Hệ thống (≥6 hạch: ≥3 N1 + ≥3 N2 bắt buộc có #7) &amp; Diện cắt R(un)
                </strong>
                <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
                  {LOBAR_DISSECTION_RULES.map((r) => (
                    <li key={r.lobe}>
                      • <strong>{r.lobe}:</strong> {r.stations}
                    </li>
                  ))}
                  <li className="pt-1 text-rose-800 dark:text-rose-300">
                    • <strong>R(un) (vét &lt;6 hạch / bỏ sót #4, #7 / hạch biên cao nhất +):</strong> Ở pN2, tiên lượng tệ TƯƠNG ĐƯƠNG HOẶC XẤU HƠN R1/R2! Tế bào dịch rửa màng phổi dương tính = R1(cy+).
                  </li>
                  <li>
                    • <strong>Sau Tân bổ trợ:</strong> pCR = 0% tế bào u sống; MPR ≤10%. Còn sót ypN+ tăng nguy cơ tử vong gần 9 lần (HR 8,9, p&lt;0,01).
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100">
                <div className="flex items-center gap-1.5 font-extrabold uppercase">
                  <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Bẫy Bùng phát Hạch Miễn dịch (Nodal Immune Flare — NIF)
                </div>
                <p className="mt-1.5">
                  Sau hóa–miễn dịch tân bổ trợ, hạch trung thất to lên hoặc tăng bắt FDG trên PET/CT <strong>KHÔNG ĐỒNG NGHĨA tiến triển bệnh</strong> (CT AUC 0,62; PET AUC 0,65). NIF bản chất là phản ứng <strong>u hạt không hoại tử lành tính</strong> → <strong>KHÔNG tự ý hủy phẫu thuật</strong> mà bắt buộc <strong>sinh thiết EBUS khẳng định</strong>!
                </p>
              </div>
            </div>
          </section>

          {/* HRCT ILA / ILD */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Hình ảnh học HRCT Bệnh phổi kẽ nền (ILA / ILD — Fleischner 2020) &amp; Chẩn đoán Phân biệt
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>ILA:</strong> Tổn thương không phụ thuộc trọng lực chiếm <strong>≥ 5% bất kỳ vùng phổi nào</strong>. Nếu ILA kiểu UIP/probable UIP → theo dõi chủ động (PFT mỗi 3–12 thg, CT 12–24 thg). Khởi trị TKI / ICI / ADC (T-DXd, Dato-DXd) / Xạ trị trên nền UIP/ILD tăng vọt nguy cơ DILD tử vong!
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-extrabold text-slate-700 uppercase dark:bg-slate-800/90 dark:text-slate-200">
                    <th className="px-3 py-2">Bệnh lý Nền / Phân biệt</th>
                    <th className="px-3 py-2">Phân bố &amp; Đặc điểm HRCT Điển hình</th>
                    <th className="px-3 py-2">Dấu hiệu Chìa khóa / Lưu ý Ung bướu</th>
                  </tr>
                </thead>
                <tbody className="num-tabular divide-y divide-slate-200 dark:divide-slate-800">
                  {HRCT_DIFFERENTIAL_ROWS.map((row) => (
                    <tr key={row.entity} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50">
                      <td className="px-3 py-2 align-top">
                        <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-extrabold ${getToneBadgeClasses(row.tone)}`}>
                          {row.entity}
                        </span>
                      </td>
                      <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300">
                        {row.distributionFeatures}
                      </td>
                      <td className="px-3 py-2 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.oncologyKeySign}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

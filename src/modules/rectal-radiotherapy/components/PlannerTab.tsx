import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Calendar,
  CheckCircle2,
  FlaskConical,
  Info,
  Pill,
  Radiation,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { DOSE_PRESETS, REGIMEN_MAP } from '../constants';
import type {
  DosePresetId,
  MStage,
  NStage,
  RectalRtCalculationResult,
  RectalRtFormState,
  RectalRtTabId,
  TStage,
  TreatmentIntentId,
} from '../types';

interface PlannerTabProps {
  form: RectalRtFormState;
  result: RectalRtCalculationResult;
  onChange: (
    updater:
      | RectalRtFormState
      | ((prev: RectalRtFormState) => RectalRtFormState)
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: RectalRtTabId) => void;
}

const T_STAGES: TStage[] = ['T1', 'T2', 'T3', 'T4a', 'T4b'];
const N_STAGES: NStage[] = ['N0', 'N1', 'N2'];
const M_STAGES: MStage[] = ['M0', 'M1'];
const ECOG_SCORES: Array<'0' | '1' | '2' | '3' | '4'> = ['0', '1', '2', '3', '4'];

const INTENT_OPTIONS: Array<{ id: TreatmentIntentId; label: string }> = [
  { id: 'neoadjuvant_lcrt', label: '1. Tiền phẫu chuẩn — LCRT (50 / 50,4 Gy)' },
  {
    id: 'neoadjuvant_tnt_prodige23',
    label: '2A. TNT — PRODIGE 23 (Ưu tiên SFRO 2025: mFOLFIRINOX → CAP50)',
  },
  {
    id: 'neoadjuvant_tnt_rapido',
    label: '2B. TNT — RAPIDO (SCRT 25 Gy/5 fx → CAPOX/FOLFOX4)',
  },
  {
    id: 'neoadjuvant_scrt',
    label: '3. Xạ ngắn ngày đơn thuần — SCRT (25 Gy/5 fx · Cao tuổi > 75)',
  },
  { id: 'adjuvant_r0', label: '4A. Xạ trị hậu phẫu — Diện cắt R0 (54–55,8 Gy)' },
  {
    id: 'adjuvant_r1_r2',
    label: '4B. Xạ trị hậu phẫu — Còn u R1 / R2 (54–60 Gy)',
  },
  {
    id: 'organ_preservation',
    label: '5. Chiến lược bảo tồn trực tràng (CAP50 / Watch & Wait / Papillon)',
  },
  {
    id: 'palliative',
    label: '6. Xạ trị triệu chứng (25/5 · 30/10 · 20/5 · 8–10 Gy × 1)',
  },
];

export function PlannerTab({
  form,
  result,
  onChange,
  onReset,
  onLoadSample,
  onNavigateTab,
}: PlannerTabProps) {
  const handleIntentChange = (intent: TreatmentIntentId) => {
    const reg = REGIMEN_MAP[intent];
    onChange((prev) => ({
      ...prev,
      intent,
      dosePresetId: reg.defaultPresetId,
      fractions: String(reg.defaultFractions),
      dosePerFractionGy: String(reg.defaultDosePerFx),
      capecitabineStandard:
        intent === 'neoadjuvant_tnt_prodige23' ? '800' : '825',
    }));
  };

  const handlePresetChange = (presetId: DosePresetId) => {
    if (presetId === 'custom') {
      onChange((prev) => ({ ...prev, dosePresetId: 'custom' }));
      return;
    }
    const preset = DOSE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    onChange((prev) => ({
      ...prev,
      dosePresetId: preset.id,
      fractions: String(preset.fractions),
      dosePerFractionGy: String(preset.dosePerFractionGy),
    }));
  };

  const handleTStageChange = (tStage: TStage) => {
    onChange((prev) => ({
      ...prev,
      tStage,
      t4AnteriorOrganInvasion:
        tStage === 'T4b' ? true : prev.t4AnteriorOrganInvasion,
    }));
  };

  const toggleField = (
    key:
      | 'crmThreatened'
      | 'emviPositive'
      | 't4AnteriorOrganInvasion'
      | 'lateralOrExternalNodesPositive'
      | 'nearAnorectalJunction'
      | 'analCanalOrSphincterInvasion'
      | 'inguinalNodesPositive'
      | 'postAprPerinealScar'
      | 'ostomyNearPtv'
      | 'dailyIgrtCbct'
  ) => {
    onChange((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isPostop =
    form.intent === 'adjuvant_r0' || form.intent === 'adjuvant_r1_r2';

  const requiredContours = result.contourRecommendations.filter(
    (c) => c.required
  );
  const optionalContours = result.contourRecommendations.filter(
    (c) => !c.required
  );

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* LEFT COLUMN: INPUT FORM */}
      <div className="space-y-4 lg:col-span-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          {/* Form Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                <Calculator className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Thông số lâm sàng &amp; Kế hoạch xạ
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tự tính BED/EQD2, BSA, CrCl, đơn Capecitabine &amp; thể tích vẽ
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onLoadSample}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ca mẫu
              </button>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-200 dark:hover:bg-rose-500/25"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ca mới
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {/* 1. Treatment Intent */}
            <div>
              <label
                htmlFor="rectal-intent"
                className="mb-1.5 block text-xs font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200"
              >
                1. Mục đích xạ trị &amp; Chiến lược điều trị
              </label>
              <select
                id="rectal-intent"
                value={form.intent}
                onChange={(e) =>
                  handleIntentChange(e.target.value as TreatmentIntentId)
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-amber-400 dark:focus:bg-slate-900"
              >
                {INTENT_OPTIONS.map((opt) => (
                  <option
                    key={opt.id}
                    value={opt.id}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Staging (T / N / M) & Tumor Location */}
            <div className="space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                2. Phân giai đoạn ({isPostop ? 'pTNM' : 'cTNM'}) &amp; Giải phẫu MRI
              </p>

              {/* T / N / M Selectors — T on full row, N (3) + M (2) below so T4a/T4b never crowd */}
              <div className="space-y-2.5">
                <div>
                  <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    Giai đoạn khối u ({isPostop ? 'pT' : 'cT'})
                  </span>
                  <div className="grid grid-cols-5 gap-1.5">
                    {T_STAGES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => handleTStageChange(t)}
                        className={`rounded-lg px-1 py-1.5 text-xs font-extrabold transition ${
                          form.tStage === t
                            ? 'bg-amber-600 text-white shadow-2xs dark:bg-amber-400 dark:text-slate-950'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  <div className="col-span-3">
                    <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      Hạch vùng ({isPostop ? 'pN' : 'cN'})
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {N_STAGES.map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => onChange((p) => ({ ...p, nStage: n }))}
                          className={`rounded-lg px-1 py-1.5 text-xs font-extrabold transition ${
                            form.nStage === n
                              ? 'bg-amber-600 text-white shadow-2xs dark:bg-amber-400 dark:text-slate-950'
                              : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-2">
                    <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      Di căn (M)
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {M_STAGES.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => onChange((p) => ({ ...p, mStage: m }))}
                          className={`rounded-lg px-1 py-1.5 text-xs font-extrabold transition ${
                            form.mStage === m
                              ? m === 'M1'
                                ? 'bg-rose-600 text-white shadow-2xs'
                                : 'bg-emerald-600 text-white shadow-2xs dark:bg-emerald-500 dark:text-slate-950'
                              : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Distance from anal verge */}
              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label
                    htmlFor="rectal-distance"
                    className="text-[11px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    Khoảng cách u đến rìa hậu môn (cm)
                  </label>
                  <span
                    className={`num-tabular shrink-0 rounded-md px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${
                      result.tumorLevel === 'low'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                        : result.tumorLevel === 'mid'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                          : result.tumorLevel === 'high'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200'
                            : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {result.tumorLevelLabel}
                  </span>
                </div>
                <input
                  id="rectal-distance"
                  type="text"
                  inputMode="decimal"
                  value={form.distanceFromAnalVergeCm}
                  onChange={(e) =>
                    onChange((p) => ({
                      ...p,
                      distanceFromAnalVergeCm: e.target.value,
                    }))
                  }
                  placeholder="VD: 4,5 (≤ 5 thấp · 5–10 giữa · > 10 cao)"
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* MRI Risk Factors & Anatomy Toggles */}
              <div>
                <span className="mb-1.5 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Yếu tố nguy cơ MRI &amp; Mở rộng thể tích (chọn nếu có):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: 'crmThreatened', label: 'CRM < 1 mm' },
                      { key: 'emviPositive', label: 'EMVI (+)' },
                      {
                        key: 't4AnteriorOrganInvasion',
                        label: 'T4 cơ quan trước (BQ/TTL/ÂĐ)',
                      },
                      {
                        key: 'lateralOrExternalNodesPositive',
                        label: 'Hạch thành bên / bịt / chậu ngoài (+)',
                      },
                      {
                        key: 'nearAnorectalJunction',
                        label: 'Cách chỗ nối HM–TT < 1 cm',
                      },
                      {
                        key: 'analCanalOrSphincterInvasion',
                        label: 'Xâm lấn ống HM / cơ thắt ngoài',
                      },
                      { key: 'inguinalNodesPositive', label: 'Hạch bẹn (+)' },
                      {
                        key: 'postAprPerinealScar',
                        label: 'Sau cắt cụt APR (sẹo TSM)',
                      },
                      {
                        key: 'ostomyNearPtv',
                        label: 'Hậu môn nhân tạo gần PTV',
                      },
                      {
                        key: 'dailyIgrtCbct',
                        label: 'Có IGRT 3D (CBCT) hằng ngày',
                      },
                    ] as const
                  ).map((item) => {
                    const active = form[item.key];
                    const isIgrt = item.key === 'dailyIgrtCbct';
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleField(item.key)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                          active
                            ? isIgrt
                              ? 'border-teal-500 bg-teal-600 text-white shadow-2xs dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                              : 'border-amber-500 bg-amber-600 text-white shadow-2xs dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {active ? '✓ ' : ''}
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Radiobiology (n, d) & Surgery Date */}
            <div className="space-y-3 rounded-xl border border-amber-200/80 bg-amber-50/45 p-3 dark:border-amber-500/20 dark:bg-amber-950/20">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold tracking-wide text-amber-900 uppercase dark:text-amber-200">
                  3. Phân liều xạ (BED / EQD2) &amp; Mốc mổ TME
                </p>
                <span className="rounded-md bg-amber-200/80 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-500/25 dark:text-amber-200">
                  Cho phép sửa tay
                </span>
              </div>

              <div>
                <label
                  htmlFor="rectal-preset"
                  className="mb-1 block text-[11px] font-bold text-slate-700 dark:text-slate-300"
                >
                  Phác đồ liều nhanh
                </label>
                <select
                  id="rectal-preset"
                  value={form.dosePresetId}
                  onChange={(e) =>
                    handlePresetChange(e.target.value as DosePresetId)
                  }
                  className="w-full rounded-xl border border-amber-300/90 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-amber-500/35 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900"
                >
                  {DOSE_PRESETS.map((p) => (
                    <option
                      key={p.id}
                      value={p.id}
                      className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {p.label}
                    </option>
                  ))}
                  <option
                    value="custom"
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    Tùy chỉnh tay (tính bù / tái xạ trị)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="rectal-fractions"
                    className="mb-1 block text-[11px] font-bold text-slate-700 dark:text-slate-300"
                  >
                    Số phân liều (n, fx)
                  </label>
                  <input
                    id="rectal-fractions"
                    type="text"
                    inputMode="decimal"
                    value={form.fractions}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        dosePresetId: 'custom',
                        fractions: e.target.value,
                      }))
                    }
                    placeholder="VD: 25"
                    className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rectal-dose-fx"
                    className="mb-1 block text-[11px] font-bold text-slate-700 dark:text-slate-300"
                  >
                    Liều/phân liều (d, Gy)
                  </label>
                  <input
                    id="rectal-dose-fx"
                    type="text"
                    inputMode="decimal"
                    value={form.dosePerFractionGy}
                    onChange={(e) =>
                      onChange((p) => ({
                        ...p,
                        dosePresetId: 'custom',
                        dosePerFractionGy: e.target.value,
                      }))
                    }
                    placeholder="VD: 2,0"
                    className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rectal-end-date"
                  className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300"
                >
                  <Calendar className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  Ngày kết thúc xạ dự kiến (tính mốc MRI &amp; TME +6–8 tuần)
                </label>
                <input
                  id="rectal-end-date"
                  type="date"
                  value={form.rtEndDate}
                  onChange={(e) =>
                    onChange((p) => ({ ...p, rtEndDate: e.target.value }))
                  }
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            {/* 4. Anthropometry, Renal Function & Concurrent Chemo */}
            <div className="space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                4. Nhân trắc, Thận (BSA · CrCl) &amp; Hóa trị đồng thời
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="rectal-age"
                    className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    Tuổi (năm)
                  </label>
                  <input
                    id="rectal-age"
                    type="text"
                    inputMode="numeric"
                    value={form.ageYears}
                    onChange={(e) =>
                      onChange((p) => ({ ...p, ageYears: e.target.value }))
                    }
                    placeholder="VD: 64"
                    className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Giới tính
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'male', label: 'Nam' },
                        { id: 'female', label: 'Nữ' },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onChange((p) => ({ ...p, sex: g.id }))}
                        className={`rounded-xl py-2 text-xs font-bold transition ${
                          form.sex === g.id
                            ? 'bg-slate-900 text-white shadow-2xs dark:bg-amber-400 dark:text-slate-950'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Chỉ số toàn trạng ECOG
                </span>
                <div className="grid grid-cols-5 gap-1">
                  {ECOG_SCORES.map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => onChange((p) => ({ ...p, ecog: sc }))}
                      className={`num-tabular rounded-lg py-1.5 text-xs font-extrabold transition ${
                        form.ecog === sc
                          ? Number(sc) >= 2
                            ? 'bg-rose-600 text-white shadow-2xs'
                            : 'bg-teal-600 text-white shadow-2xs dark:bg-teal-500 dark:text-slate-950'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="rectal-height"
                    className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    Chiều cao H (cm)
                  </label>
                  <input
                    id="rectal-height"
                    type="text"
                    inputMode="decimal"
                    value={form.heightCm}
                    onChange={(e) =>
                      onChange((p) => ({ ...p, heightCm: e.target.value }))
                    }
                    placeholder="VD: 168"
                    className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rectal-weight"
                    className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    Cân nặng W (kg)
                  </label>
                  <input
                    id="rectal-weight"
                    type="text"
                    inputMode="decimal"
                    value={form.weightKg}
                    onChange={(e) =>
                      onChange((p) => ({ ...p, weightKg: e.target.value }))
                    }
                    placeholder="VD: 64"
                    className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label
                    htmlFor="rectal-scr"
                    className="text-[11px] font-bold text-slate-600 dark:text-slate-300"
                  >
                    Creatinin huyết thanh (SCr)
                  </label>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
                    {(
                      [
                        { id: 'umol_l', label: 'µmol/L' },
                        { id: 'mg_dl', label: 'mg/dL' },
                      ] as const
                    ).map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() =>
                          onChange((p) => ({ ...p, scrUnit: u.id }))
                        }
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold transition ${
                          form.scrUnit === u.id
                            ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {u.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="rectal-scr"
                  type="text"
                  inputMode="decimal"
                  value={form.scrValue}
                  onChange={(e) =>
                    onChange((p) => ({ ...p, scrValue: e.target.value }))
                  }
                  placeholder={
                    form.scrUnit === 'umol_l' ? 'VD: 88' : 'VD: 1,0'
                  }
                  className="num-tabular w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {result.regimen.hasConcurrentChemo && (
                <div>
                  <span className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Mức liều Capecitabine nền (mỗi lần × 2 lần/ngày)
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          capecitabineStandard: '825',
                        }))
                      }
                      className={`rounded-xl px-2.5 py-2 text-[11px] font-bold transition ${
                        form.capecitabineStandard === '825'
                          ? 'bg-violet-600 text-white shadow-2xs dark:bg-violet-500'
                          : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      825 mg/m² (Chuẩn LCRT)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          capecitabineStandard: '800',
                        }))
                      }
                      className={`rounded-xl px-2.5 py-2 text-[11px] font-bold transition ${
                        form.capecitabineStandard === '800'
                          ? 'bg-violet-600 text-white shadow-2xs dark:bg-violet-500'
                          : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      800 mg/m² (PRODIGE 23)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT COLUMN: CLINICAL PLAN & CALCULATIONS */}
      <div className="space-y-4 lg:col-span-7">
        {/* 1. Dynamic Clinical Flags */}
        {result.flags.length > 0 && (
          <div className="space-y-2">
            {result.flags.map((flag) => {
              const isDanger = flag.severity === 'danger';
              const isWarn = flag.severity === 'warning';
              return (
                <div
                  key={flag.id}
                  role={isDanger ? 'alert' : undefined}
                  className={`flex items-start gap-2.5 rounded-2xl border p-3.5 shadow-2xs ${
                    isDanger
                      ? 'border-2 border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/60 dark:text-red-100'
                      : isWarn
                        ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/45 dark:bg-amber-950/40 dark:text-amber-100'
                        : 'border-sky-200 bg-sky-50/80 text-sky-950 dark:border-sky-500/35 dark:bg-sky-950/35 dark:text-sky-100'
                  }`}
                >
                  {isDanger ? (
                    <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  ) : isWarn ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold">{flag.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed opacity-90">
                      {flag.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. Hero Recommended Strategy & Prescribed Dose */}
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 p-4 shadow-xs sm:p-5 dark:border-amber-500/30 dark:from-amber-950/30 dark:via-[#111827] dark:to-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white dark:bg-amber-400 dark:text-slate-950">
                  <Radiation className="h-3.5 w-3.5" />
                  {result.regimen.shortBadge}
                </span>
                <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-extrabold text-white dark:bg-slate-700">
                  {isPostop ? 'p' : 'c'}
                  {form.tStage}
                  {form.nStage}
                  {form.mStage}
                </span>
                {result.tumorLevel !== 'unknown' && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
                    {result.tumorLevelLabel}
                  </span>
                )}
              </div>
              <h2 className="mt-2 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                {result.regimen.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onNavigateTab('volumes')}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-amber-800 transition hover:bg-amber-50 dark:border-amber-500/40 dark:bg-slate-900 dark:text-amber-300"
              >
                CT &amp; Thể tích <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('constraints')}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Ràng buộc OAR <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-200/80 bg-white/90 p-3 dark:border-amber-500/20 dark:bg-slate-900/75">
              <p className="text-[10.5px] font-extrabold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                Liều xạ trị khuyến cáo (PTV-SR → PTV-HR)
              </p>
              <p className="num-tabular mt-1 text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                {result.regimen.recommendedPtvDose}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/90 bg-white/90 p-3 dark:border-slate-800 dark:bg-slate-900/75">
              <p className="text-[10.5px] font-extrabold tracking-wider text-teal-700 uppercase dark:text-teal-300">
                Hóa trị kết hợp &amp; Mốc phẫu thuật
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                {result.regimen.chemoSummary}
              </p>
              <p className="mt-1.5 border-t border-slate-100 pt-1.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">Mốc TME:</strong>{' '}
                {result.regimen.surgeryTimingSummary}
              </p>
            </div>
          </div>

          {/* Calculated +6 to +8 Weeks TME Surgery Window */}
          {result.surgeryWindow && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50/90 px-3.5 py-2.5 dark:border-emerald-500/35 dark:bg-emerald-950/40">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                <div className="text-xs">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200">
                    Mốc đánh giá MRI &amp; Phẫu thuật TME (+6 đến +8 tuần sau{' '}
                    {result.surgeryWindow.endDateFormatted}):
                  </span>{' '}
                  <strong className="num-tabular rounded-md bg-emerald-600 px-2 py-0.5 text-white dark:bg-emerald-500 dark:text-slate-950">
                    {result.surgeryWindow.week6DateFormatted} →{' '}
                    {result.surgeryWindow.week8DateFormatted}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 3. Radiobiology Hero Card: Total Dose, BED & EQD2 (α/β = 10, 5, 3 Gy) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Sinh học phóng xạ tự động (BED &amp; EQD2)
              </h3>
            </div>
            {result.totalDoseGy !== null &&
              result.fractions !== null &&
              result.dosePerFractionGy !== null && (
                <div className="num-tabular inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1 text-xs font-extrabold text-white dark:bg-amber-400 dark:text-slate-950">
                  <span>Tổng liều D = {formatViNumber(result.totalDoseGy, 1)} Gy</span>
                  <span className="opacity-70">
                    ({formatViNumber(result.fractions, 0)} fx ×{' '}
                    {formatViNumber(result.dosePerFractionGy, 2)} Gy)
                  </span>
                </div>
              )}
          </div>

          {result.radiobiology.length > 0 ? (
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {result.radiobiology.map((item) => {
                const palette =
                  item.alphaBeta === 10
                    ? {
                        card: 'border-amber-300 bg-amber-50/75 dark:border-amber-500/40 dark:bg-amber-950/30',
                        badge:
                          'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
                        value: 'text-amber-900 dark:text-amber-200',
                      }
                    : item.alphaBeta === 5
                      ? {
                          card: 'border-indigo-200 bg-indigo-50/70 dark:border-indigo-500/35 dark:bg-indigo-950/30',
                          badge:
                            'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
                          value: 'text-indigo-900 dark:text-indigo-200',
                        }
                      : {
                          card: 'border-rose-200 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-950/30',
                          badge:
                            'bg-rose-600 text-white dark:bg-rose-400 dark:text-slate-950',
                          value: 'text-rose-900 dark:text-rose-200',
                        };

                return (
                  <div
                    key={item.alphaBeta}
                    className={`rounded-xl border p-3 ${palette.card}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`num-tabular rounded-md px-2 py-0.5 text-[10.5px] font-extrabold ${palette.badge}`}
                      >
                        α/β = {item.alphaBeta} Gy
                      </span>
                      <span className="num-tabular text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        BED: {formatViNumber(item.bedGy, 1)} Gy
                      </span>
                    </div>
                    <p
                      className={`num-tabular mt-2 text-2xl font-black tracking-tight ${palette.value}`}
                    >
                      {formatViNumber(item.eqd2Gy, 1)}{' '}
                      <span className="text-xs font-bold">Gy EQD2</span>
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                      {item.clinicalMeaning}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Nhập số phân liều (n) và liều/phân liều (d) hợp lệ để tính BED &amp; EQD2.
            </div>
          )}
        </section>

        {/* 4. BSA, CrCl & Concurrent Chemotherapy Dosing */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Pill className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                BSA, Chức năng thận (CrCl) &amp; Đơn hóa trị đồng thời
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${
                result.regimen.hasConcurrentChemo
                  ? 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {result.regimen.hasConcurrentChemo
                ? 'Có hóa trị đồng thời (5 ngày/tuần)'
                : 'Không hóa trị đồng thời trong pha xạ'}
            </span>
          </div>

          {/* Big Vivid BSA & CrCl Metric Cards */}
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {/* BSA Card */}
            <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-50/60 p-3.5 dark:border-sky-500/35 dark:from-sky-950/40 dark:to-indigo-950/30">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-wide text-sky-800 uppercase dark:text-sky-300">
                  Diện tích da (BSA — Mosteller)
                </span>
                <FlaskConical className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              </div>
              <p className="num-tabular mt-1.5 text-2xl font-black text-sky-950 dark:text-white">
                {result.bsaM2 !== null
                  ? `${formatViNumber(result.bsaM2, 2)} m²`
                  : '—'}
              </p>
              <p className="mt-0.5 text-[11px] text-sky-800/80 dark:text-sky-200/75">
                {result.bsaM2 !== null
                  ? 'Tính từ Chiều cao (cm) & Cân nặng (kg)'
                  : 'Nhập Chiều cao & Cân nặng để tự tính BSA'}
              </p>
            </div>

            {/* CrCl Hero Card (Color-coded by renal safety tier) */}
            <div
              className={`rounded-xl border-2 p-3.5 ${
                result.renalTier === 'severe'
                  ? 'border-red-500 bg-red-50 dark:border-red-500 dark:bg-red-950/50'
                  : result.renalTier === 'moderate'
                    ? 'border-amber-400 bg-amber-50 dark:border-amber-500/70 dark:bg-amber-950/40'
                    : result.renalTier === 'normal'
                      ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-500/60 dark:bg-emerald-950/35'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                  CrCl (Cockcroft–Gault)
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    result.renalTier === 'severe'
                      ? 'bg-red-600 text-white'
                      : result.renalTier === 'moderate'
                        ? 'bg-amber-500 text-slate-950'
                        : result.renalTier === 'normal'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {result.renalTier === 'severe'
                    ? 'CẤM Capecitabine'
                    : result.renalTier === 'moderate'
                      ? 'Giảm 25% Capecitabine'
                      : result.renalTier === 'normal'
                        ? '100% liều chuẩn'
                        : 'Chưa đủ dữ liệu'}
                </span>
              </div>
              <p
                className={`num-tabular mt-1.5 text-2xl font-black ${
                  result.renalTier === 'severe'
                    ? 'text-red-700 dark:text-red-300'
                    : result.renalTier === 'moderate'
                      ? 'text-amber-900 dark:text-amber-200'
                      : result.renalTier === 'normal'
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-slate-400'
                }`}
              >
                {result.crclMlMin !== null
                  ? `${formatViNumber(result.crclMlMin, 1)} mL/phút`
                  : '—'}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                {result.crclMlMin !== null
                  ? 'Ngưỡng Capecitabine: > 50 chuẩn · 30–50 giảm 25% · < 30 chống chỉ định'
                  : 'Nhập Tuổi, Cân nặng & Creatinin để kiểm tra an toàn thận'}
              </p>
            </div>
          </div>

          {/* Concurrent Chemo Regimen Prescription Boxes */}
          {!result.regimen.hasConcurrentChemo ? (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                Không phối hợp hóa trị đồng thời trong pha xạ này:
              </strong>{' '}
              {result.regimen.chemoSummary}
            </div>
          ) : result.bsaM2 === null || !result.capecitabine || !result.fiveFu ? (
            <div className="mt-3 rounded-xl border border-dashed border-violet-300 bg-violet-50/40 p-3.5 text-xs text-violet-900 dark:border-violet-500/35 dark:bg-violet-950/20 dark:text-violet-200">
              <p className="font-bold">
                Nhập thêm các thông số sau để tự động xuất đơn Capecitabine (quy đổi viên) &amp; 5-FU:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.missingChemoInputs.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-violet-800 ring-1 ring-violet-200 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-500/40"
                  >
                    • {item}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {/* Capecitabine Box */}
              <div
                className={`rounded-xl border p-3.5 ${
                  result.capecitabine.status === 'contraindicated'
                    ? 'border-2 border-red-500 bg-red-50 dark:border-red-600 dark:bg-red-950/50'
                    : result.capecitabine.status === 'reduced_25'
                      ? 'border-amber-400 bg-amber-50/70 dark:border-amber-500/50 dark:bg-amber-950/25'
                      : 'border-violet-200 bg-violet-50/60 dark:border-violet-500/35 dark:bg-violet-950/25'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    1. Capecitabine uống (Ưu tiên) —{' '}
                    <span className="num-tabular">
                      {result.capecitabine.baseDosePerM2} mg/m² × 2 lần/ngày
                    </span>
                  </p>
                  {result.capecitabine.status === 'reduced_25' && (
                    <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                      Đã giảm 25% → {formatViNumber(result.capecitabine.effectiveDosePerM2, 0)} mg/m²/lần
                    </span>
                  )}
                  {result.capecitabine.status === 'missing_renal' && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
                      Chưa nhập SCr/Tuổi — đang tính 100% liều chuẩn
                    </span>
                  )}
                </div>

                {result.capecitabine.status === 'contraindicated' ? (
                  <div className="mt-2 flex items-start gap-2 text-xs font-bold text-red-700 dark:text-red-300">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p>{result.capecitabine.renalWarningTitle}</p>
                      <p className="mt-0.5 font-medium">
                        {result.capecitabine.renalWarningDetail}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="num-tabular mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                      Liều lý thuyết:{' '}
                      <strong>
                        {formatViNumber(result.capecitabine.rawSingleDoseMg, 0)} mg/lần
                      </strong>{' '}
                      × 2 lần/ngày ={' '}
                      <strong>
                        {formatViNumber(result.capecitabine.rawDailyDoseMg, 0)} mg/ngày
                      </strong>
                    </p>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-violet-200/90 bg-white p-2.5 dark:border-violet-500/30 dark:bg-slate-900">
                        <span className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                          Làm tròn viên 500 mg (Sáng &amp; Tối)
                        </span>
                        <p className="num-tabular mt-1 text-sm font-black text-slate-900 dark:text-white">
                          {result.capecitabine.rounded500Only.label}
                        </p>
                        <p className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          Tổng ngày:{' '}
                          <strong>
                            {(
                              result.capecitabine.rounded500Only.totalMg * 2
                            ).toLocaleString('vi-VN')}{' '}
                            mg/ngày
                          </strong>{' '}
                          (sai lệch{' '}
                          {result.capecitabine.rounded500Only.deviationPercent >= 0
                            ? '+'
                            : ''}
                          {formatViNumber(
                            result.capecitabine.rounded500Only.deviationPercent,
                            1
                          )}
                          %)
                        </p>
                      </div>

                      <div className="rounded-lg border border-teal-200/90 bg-white p-2.5 dark:border-teal-500/30 dark:bg-slate-900">
                        <span className="text-[10px] font-extrabold tracking-wider text-teal-700 uppercase dark:text-teal-300">
                          Phối hợp viên 500 mg + 150 mg (Chính xác)
                        </span>
                        <p className="num-tabular mt-1 text-sm font-black text-slate-900 dark:text-white">
                          {result.capecitabine.rounded500And150.label}
                        </p>
                        <p className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          Tổng ngày:{' '}
                          <strong>
                            {(
                              result.capecitabine.rounded500And150.totalMg * 2
                            ).toLocaleString('vi-VN')}{' '}
                            mg/ngày
                          </strong>{' '}
                          (sai lệch{' '}
                          {result.capecitabine.rounded500And150.deviationPercent >=
                          0
                            ? '+'
                            : ''}
                          {formatViNumber(
                            result.capecitabine.rounded500And150
                              .deviationPercent,
                            1
                          )}
                          %)
                        </p>
                      </div>
                    </div>

                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      <strong>Cách uống:</strong> {result.capecitabine.scheduleNote}
                    </p>
                  </>
                )}
              </div>

              {/* 5-FU Continuous IV Infusion Box */}
              <div
                className={`rounded-xl border p-3.5 ${
                  result.capecitabine.status === 'contraindicated'
                    ? 'border-2 border-teal-500 bg-teal-50/80 dark:border-teal-400 dark:bg-teal-950/35'
                    : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    2. 5-FU truyền TM liên tục{' '}
                    {result.capecitabine.status === 'contraindicated'
                      ? '(ƯU TIÊN THAY THẾ DO CrCl < 30)'
                      : '(Lựa chọn thay thế)'}
                  </p>
                  <span className="num-tabular rounded-md bg-teal-600 px-2 py-0.5 text-[11px] font-extrabold text-white dark:bg-teal-500 dark:text-slate-950">
                    {result.fiveFu.daily225Mg.toLocaleString('vi-VN')} –{' '}
                    {result.fiveFu.daily250Mg.toLocaleString('vi-VN')} mg/ngày
                  </span>
                </div>
                <p className="num-tabular mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  Mức chuẩn SFRO 2025 (250 mg/m²/ngày):{' '}
                  <strong className="text-slate-900 dark:text-white">
                    {result.fiveFu.daily250Mg.toLocaleString('vi-VN')} mg/ngày
                  </strong>{' '}
                  · Mức 225 mg/m²/ngày:{' '}
                  <strong>
                    {result.fiveFu.daily225Mg.toLocaleString('vi-VN')} mg/ngày
                  </strong>
                  . {result.fiveFu.scheduleNote}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 5. Personalized Target & OAR Contouring Checklist */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Checklist Thể tích bia &amp; OAR cá thể hóa cho ca này
              </h3>
            </div>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
              {requiredContours.length} mục cần vẽ
            </span>
          </div>

          {/* PTV Margin Strip */}
          <div className="mt-2.5 rounded-xl border border-teal-200 bg-teal-50/75 px-3 py-2 text-xs text-teal-950 dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-teal-100">
            <strong>Biên PTV khuyến cáo:</strong> {result.ptvMarginRecommendation}
          </div>

          {/* Active Required Contours */}
          <div className="mt-3 space-y-2">
            {requiredContours.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    item.category === 'nodal'
                      ? 'text-amber-600 dark:text-amber-400'
                      : item.category === 'oar'
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-sky-600 dark:text-sky-400'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {item.structure}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9.5px] font-extrabold uppercase ${
                        item.category === 'nodal'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                          : item.category === 'oar'
                            ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-200'
                            : 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200'
                      }`}
                    >
                      {item.category === 'nodal'
                        ? 'Hạch mở rộng'
                        : item.category === 'oar'
                          ? 'OAR'
                          : 'Bia chính'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.rule}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                    ↳ {item.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Not Routinely Required Nodal Volumes */}
          {optionalContours.length > 0 && (
            <div className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/40 p-2.5 dark:border-slate-800 dark:bg-slate-900/30">
              <p className="text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Chưa có chỉ định vẽ thường quy ở ca hiện tại:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {optionalContours.map((item) => (
                  <span
                    key={item.id}
                    title={item.reason}
                    className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-800"
                  >
                    — {item.structure.split(' (')[0]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

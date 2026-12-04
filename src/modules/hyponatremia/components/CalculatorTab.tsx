import { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Beaker,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Droplets,
  FlaskConical,
  Info,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Syringe,
} from 'lucide-react';
import {
  formatSignedViNumber,
  formatViNumber,
  parseClinicalNumber,
} from '../../../utils/format';
import {
  buildClinicalSummaryText,
  getSerumNaSeverity,
} from '../calculations';
import {
  IV_FLUIDS,
  VOLUME_STATUS_SUGGESTIONS,
} from '../constants';
import type {
  AgeGroup,
  FluidId,
  HyponatremiaCalculationResult,
  HyponatremiaFormState,
  PatientSex,
  VolumeStatus,
} from '../types';

interface CalculatorTabProps {
  form: HyponatremiaFormState;
  result: HyponatremiaCalculationResult;
  onChange: (updater: (prev: HyponatremiaFormState) => HyponatremiaFormState) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: 'calculator' | 'emergency' | 'siadh' | 'etiology') => void;
}

const REQUIRED_TOTAL = 8;

export function CalculatorTab({
  form,
  result,
  onChange,
  onReset,
  onLoadSample,
  onNavigateTab,
}: CalculatorTabProps) {
  const [copied, setCopied] = useState(false);
  const [showGlucoseBox, setShowGlucoseBox] = useState(false);
  const [showAddedKBox, setShowAddedKBox] = useState(false);

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount = REQUIRED_TOTAL - result.missingFields.length;

  const isHypokalemia = result.serumK !== null && result.serumK < 3.5;
  const effectiveAddedKOpen = showAddedKBox || isHypokalemia || (parseClinicalNumber(form.addedKPerLiter) ?? 0) > 0;
  const effectiveGlucoseOpen = showGlucoseBox || form.glucoseInput.trim() !== '';

  const naSeverity =
    result.effectiveNa !== null ? getSerumNaSeverity(result.effectiveNa) : null;

  const volumeSuggestion = form.volumeStatus
    ? VOLUME_STATUS_SUGGESTIONS[form.volumeStatus]
    : null;

  const handleAgeYearsChange = (val: string) => {
    const parsed = parseClinicalNumber(val);
    onChange((prev) => ({
      ...prev,
      ageYearsInput: val,
      ageGroup:
        parsed !== null && parsed > 0 && parsed <= 130
          ? parsed >= 65
            ? '65plus'
            : 'under65'
          : val.trim() === ''
            ? prev.ageGroup
            : prev.ageGroup,
    }));
  };

  const handleSelectAgeGroup = (group: AgeGroup) => {
    onChange((prev) => ({
      ...prev,
      ageGroup: group,
      // Clear mismatched ageYearsInput if clinician manually toggles opposite bucket
      ageYearsInput: (() => {
        const parsed = parseClinicalNumber(prev.ageYearsInput);
        if (parsed === null) return prev.ageYearsInput;
        if (group === 'under65' && parsed >= 65) return '';
        if (group === '65plus' && parsed < 65) return '';
        return prev.ageYearsInput;
      })(),
    }));
  };

  const handleQuickDeltaTarget = (delta: number) => {
    if (result.effectiveNa === null) return;
    const nextTarget = Math.round((result.effectiveNa + delta) * 10) / 10;
    onChange((prev) => ({
      ...prev,
      targetNa: formatViNumber(nextTarget, 1),
    }));
  };

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`hypo-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildClinicalSummaryText(form, result);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea copy
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const criticalAndWarningAlerts = result.alerts.filter((a) => a.severity !== 'info');
  const monitoringAlerts = result.alerts.filter((a) => a.severity === 'info');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: INPUT FORM */}
      <section className="space-y-4 lg:col-span-7">
        {/* Input Form Header Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                <Calculator className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
                Thông số bệnh nhân
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Đã nhập{' '}
                <span className="num-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{REQUIRED_TOTAL}
                </span>{' '}
                thông số bắt buộc
              </p>
            </div>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 active:scale-[0.98] dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950/80"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ca mới / Xóa trắng
            </button>
          </div>

          {/* Emergency Neuro Symptoms Quick Toggle — Always at top for bedside safety */}
          <div
            className={`mb-4 rounded-xl border p-3.5 transition ${
              form.severeNeuroSymptoms
                ? 'border-red-400 bg-red-50/90 dark:border-red-700 dark:bg-red-950/50'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
            }`}
          >
            <label className="flex cursor-pointer items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    form.severeNeuroSymptoms
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <div>
                  <span
                    className={`block text-sm font-bold ${
                      form.severeNeuroSymptoms
                        ? 'text-red-800 dark:text-red-200'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Triệu chứng thần kinh nặng?
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    Nôn ói liên tục, lơ mơ, co giật, hôn mê — Bật để hiện phác đồ Bolus NaCl 3% cấp cứu ngay
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.severeNeuroSymptoms}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    severeNeuroSymptoms: e.target.checked,
                  }))
                }
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-red-600"
              />
            </label>
          </div>

          {/* REQUIRED INPUTS GROUP */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Thông số bắt buộc
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                Hỗ trợ nhập dấu phẩy (,) hoặc chấm (.)
              </span>
            </div>

            {/* Row 1: Age & Sex */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Age Group */}
              <div
                id="hypo-field-ageGroup"
                className={`rounded-xl border p-3 transition ${
                  missingKeySet.has('ageGroup')
                    ? 'border-amber-300/90 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Tuổi <span className="text-rose-500">*</span>
                  </label>
                  {missingKeySet.has('ageGroup') && (
                    <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Chưa chọn
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'under65', label: '< 65 tuổi' },
                      { id: '65plus', label: '≥ 65 tuổi' },
                    ] as { id: AgeGroup; label: string }[]
                  ).map((opt) => {
                    const active = form.ageGroup === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAgeGroup(opt.id)}
                        className={`num-tabular rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-500'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.ageYearsInput}
                    onChange={(e) => handleAgeYearsChange(e.target.value)}
                    placeholder="Hoặc nhập số tuổi (vd: 54)"
                    className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* Sex */}
              <div
                id="hypo-field-sex"
                className={`rounded-xl border p-3 transition ${
                  missingKeySet.has('sex')
                    ? 'border-amber-300/90 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Giới tính <span className="text-rose-500">*</span>
                  </label>
                  {missingKeySet.has('sex') ? (
                    <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Chưa chọn
                    </span>
                  ) : result.tbwFactor !== null ? (
                    <span className="num-tabular rounded-md bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                      k = {formatViNumber(result.tbwFactor, 2)}
                    </span>
                  ) : null}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'male', label: 'Nam' },
                      { id: 'female', label: 'Nữ' },
                    ] as { id: PatientSex; label: string }[]
                  ).map((opt) => {
                    const active = form.sex === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, sex: opt.id }))}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-500'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  Hệ số TBW: Nam &lt;65 (0,60) · Nữ &lt;65 / Nam ≥65 (0,50) · Nữ ≥65 (0,45)
                </p>
              </div>
            </div>

            {/* Row 2: Weight & Serum K+ */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Weight */}
              <div id="hypo-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="input-weightKg"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.tbwLiters !== null && (
                    <span className="num-tabular text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                      TBW = {formatViNumber(result.tbwLiters, 1)} L
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-weightKg"
                    type="text"
                    inputMode="decimal"
                    value={form.weightKg}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, weightKg: e.target.value }))
                    }
                    placeholder="Ví dụ: 60"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-12 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('weightKg')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    kg
                  </span>
                </div>
                {result.missingFields.find((m) => m.fieldKey === 'weightKg')?.reason && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    {result.missingFields.find((m) => m.fieldKey === 'weightKg')?.reason}
                  </p>
                )}
              </div>

              {/* Serum K+ */}
              <div id="hypo-field-currentK">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="input-currentK"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    K⁺ máu hiện tại <span className="text-rose-500">*</span>
                  </label>
                  {isHypokalemia && (
                    <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/80 dark:text-amber-300">
                      Hạ K⁺ → ODS cao
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-currentK"
                    type="text"
                    inputMode="decimal"
                    value={form.currentK}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, currentK: e.target.value }))
                    }
                    placeholder="Ví dụ: 4,0"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      isHypokalemia
                        ? 'border-amber-400 dark:border-amber-600'
                        : missingKeySet.has('currentK')
                          ? 'border-amber-300 dark:border-amber-800/70'
                          : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mmol/L
                  </span>
                </div>
                {result.missingFields.find((m) => m.fieldKey === 'currentK')?.reason && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    {result.missingFields.find((m) => m.fieldKey === 'currentK')?.reason}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Current Na+ & Target Na+ */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Current Na+ */}
              <div id="hypo-field-currentNa">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-currentNa"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Na⁺ máu hiện tại <span className="text-rose-500">*</span>
                  </label>
                  {result.usedCorrectedNa && result.effectiveNa !== null && (
                    <span className="num-tabular rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300">
                      Đang dùng hiệu chỉnh: {formatViNumber(result.effectiveNa, 1)}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-currentNa"
                    type="text"
                    inputMode="decimal"
                    value={form.currentNa}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, currentNa: e.target.value }))
                    }
                    placeholder="Ví dụ: 118"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('currentNa')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mmol/L
                  </span>
                </div>
                {naSeverity && (
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      naSeverity.tone === 'critical'
                        ? 'text-red-600 dark:text-red-400'
                        : naSeverity.tone === 'severe'
                          ? 'text-rose-600 dark:text-rose-400'
                          : naSeverity.tone === 'moderate'
                            ? 'text-amber-600 dark:text-amber-400'
                            : naSeverity.tone === 'mild'
                              ? 'text-sky-600 dark:text-sky-400'
                              : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {naSeverity.label}
                  </p>
                )}
                {result.missingFields.find((m) => m.fieldKey === 'currentNa')?.reason && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    {result.missingFields.find((m) => m.fieldKey === 'currentNa')?.reason}
                  </p>
                )}
              </div>

              {/* Target Na+ */}
              <div id="hypo-field-targetNa">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-targetNa"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Na⁺ mục tiêu <span className="text-rose-500">*</span>
                  </label>
                  {result.targetDeltaNa !== null && (
                    <span
                      className={`num-tabular rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                        result.targetDeltaNa <= 0
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                          : result.targetDeltaNa > result.odsCeiling24h
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300'
                            : 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300'
                      }`}
                    >
                      ΔNa⁺ = {formatSignedViNumber(result.targetDeltaNa, 1)} mmol/L
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-targetNa"
                    type="text"
                    inputMode="decimal"
                    value={form.targetNa}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, targetNa: e.target.value }))
                    }
                    placeholder="Ví dụ: 124"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('targetNa')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mmol/L
                  </span>
                </div>
                {result.effectiveNa !== null && (
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-medium text-slate-400">Chọn nhanh Δ:</span>
                    {[4, 6, 8].map((delta) => (
                      <button
                        key={delta}
                        type="button"
                        onClick={() => handleQuickDeltaTarget(delta)}
                        className="num-tabular rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:border-teal-400 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:bg-teal-950/60 dark:hover:text-teal-300"
                      >
                        +{delta}
                      </button>
                    ))}
                  </div>
                )}
                {result.missingFields.find((m) => m.fieldKey === 'targetNa')?.reason && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    {result.missingFields.find((m) => m.fieldKey === 'targetNa')?.reason}
                  </p>
                )}
              </div>
            </div>

            {/* Row 4: IV Fluid Selection */}
            <div id="hypo-field-fluidId">
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Loại dịch truyền lựa chọn <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('fluidId') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn dịch
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {IV_FLUIDS.map((fluid) => {
                  const selected = form.fluidId === fluid.id;
                  const isSuggested =
                    (form.severeNeuroSymptoms && fluid.id === 'nacl_3') ||
                    (!form.severeNeuroSymptoms &&
                      volumeSuggestion?.recommendedFluidId === fluid.id);

                  return (
                    <button
                      key={fluid.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, fluidId: fluid.id as FluidId }))
                      }
                      className={`group relative flex flex-col items-start rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-teal-600 bg-teal-50/80 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/40 dark:ring-teal-400'
                          : missingKeySet.has('fluidId')
                            ? 'border-amber-200/90 bg-white hover:border-teal-400 dark:border-amber-900/50 dark:bg-slate-900/50 dark:hover:border-teal-500'
                            : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-teal-500'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            selected
                              ? 'text-teal-900 dark:text-teal-200'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {fluid.name}
                        </span>
                        {isSuggested && (
                          <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-900/70 dark:text-teal-200">
                            Gợi ý
                          </span>
                        )}
                      </div>
                      <div className="num-tabular mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <span>Na⁺: {fluid.naConc} mmol/L</span>
                        {fluid.kConc > 0 && (
                          <span className="text-amber-700 dark:text-amber-400">
                            + K⁺: {fluid.kConc}
                          </span>
                        )}
                      </div>
                      <span className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {fluid.tonicityLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 5: Infusion Duration */}
            <div id="hypo-field-durationHours">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="input-durationHours"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Thời gian truyền <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-1.5">
                  {(['6', '12', '24'] as const).map((preset) => {
                    const active = form.durationHours.trim() === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, durationHours: preset }))
                        }
                        className={`num-tabular rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {preset}h
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="relative">
                <input
                  id="input-durationHours"
                  type="text"
                  inputMode="decimal"
                  value={form.durationHours}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, durationHours: e.target.value }))
                  }
                  placeholder="Mặc định: 24"
                  className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-14 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                    missingKeySet.has('durationHours')
                      ? 'border-amber-300 dark:border-amber-800/70'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                  giờ
                </span>
              </div>
            </div>
          </div>

          {/* OPTIONAL CLINICAL MODIFIERS */}
          <div className="mt-5 space-y-3.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn lâm sàng nhanh (Bổ sung)
            </span>

            {/* Volume Status (ECV) */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Trạng thái thể tích dịch (ECV) — Gợi ý chọn dịch
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['hypovolemic', 'euvolemic', 'hypervolemic'] as VolumeStatus[]).map(
                  (status) => {
                    const info = VOLUME_STATUS_SUGGESTIONS[status];
                    const active = form.volumeStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            volumeStatus: prev.volumeStatus === status ? null : status,
                          }))
                        }
                        className={`rounded-xl border px-2 py-2 text-center text-xs font-semibold transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {info.label}
                      </button>
                    );
                  }
                )}
              </div>

              {volumeSuggestion && (
                <div className="mt-2 rounded-xl border border-teal-200/80 bg-teal-50/70 p-3 text-xs dark:border-teal-900/70 dark:bg-teal-950/30">
                  <p className="font-bold text-teal-900 dark:text-teal-200">
                    {volumeSuggestion.guidanceTitle}
                  </p>
                  <p className="mt-1 leading-relaxed text-teal-800/90 dark:text-teal-300/90">
                    {volumeSuggestion.guidanceBody}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          fluidId: volumeSuggestion.recommendedFluidId,
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                    >
                      Áp dụng{' '}
                      {volumeSuggestion.recommendedFluidId === 'nacl_09'
                        ? 'NaCl 0,9%'
                        : 'NaCl 3%'}
                    </button>
                    {form.volumeStatus === 'euvolemic' && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('siadh')}
                        className="inline-flex items-center gap-1 rounded-lg border border-teal-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
                      >
                        Mở phác đồ SIADH <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* High ODS Risk Toggle */}
            <div
              className={`rounded-xl border p-3 transition ${
                result.isHighOdsRisk
                  ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800/80 dark:bg-amber-950/30'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Nguy cơ hủy myelin thẩm thấu (ODS) CAO
                    </span>
                    <span
                      className={`num-tabular rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                        result.isHighOdsRisk
                          ? 'bg-amber-200/80 text-amber-900 dark:bg-amber-900/80 dark:text-amber-200'
                          : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      Trần ≤ {result.odsCeiling24h} mmol/L/24h
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    Ung thư suy kiệt, Na⁺ ≤ 105, hạ K⁺ &lt; 3,5, nghiện rượu, bệnh gan.
                  </p>
                  {result.autoHighOdsReasons.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {result.autoHighOdsReasons.map((reason) => (
                        <span
                          key={reason}
                          className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        >
                          Tự động phát hiện: {reason}
                        </span>
                      ))}
                      {form.manualOdsOverride === false && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onChange((prev) => ({ ...prev, manualOdsOverride: null }));
                          }}
                          className="text-[10px] font-semibold text-teal-700 underline dark:text-teal-400"
                        >
                          Khôi phục tự động
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={result.isHighOdsRisk}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      manualOdsOverride: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-amber-600"
                />
              </label>
            </div>

            {/* Added K+ into 1L IV Fluid (Auto-prominent when K+ < 3.5) */}
            <div
              className={`rounded-xl border transition ${
                isHypokalemia
                  ? 'border-amber-400 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/35'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <button
                type="button"
                onClick={() => setShowAddedKBox((v) => !v)}
                className="flex w-full items-center justify-between gap-2 p-3 text-left"
              >
                <div className="flex items-center gap-2">
                  <Beaker
                    className={`h-4 w-4 ${
                      isHypokalemia
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      K⁺ pha thêm vào 1 lít dịch (mmol/L)
                    </span>
                    {isHypokalemia && (
                      <span className="ml-2 rounded-md bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                        Quan trọng khi K⁺ &lt; 3,5
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="num-tabular text-xs font-semibold text-slate-600 dark:text-slate-300">
                    +{formatViNumber(result.addedKPerLiter, 1)} mmol/L
                  </span>
                  {effectiveAddedKOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {effectiveAddedKOpen && (
                <div className="border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                  <p className="mb-2 text-[11px] text-slate-600 dark:text-slate-400">
                    Cộng trực tiếp vào tử số Adrogué–Madias vì bù K⁺ nâng Na⁺ máu tương đương bù Na⁺.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[130px]">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.addedKPerLiter}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            addedKPerLiter: e.target.value,
                          }))
                        }
                        placeholder="0"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white py-2 pr-16 pl-3 text-xs font-semibold text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[11px] text-slate-400">
                        mmol/L
                      </span>
                    </div>
                    {(['0', '20', '40'] as const).map((kPreset) => (
                      <button
                        key={kPreset}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, addedKPerLiter: kPreset }))
                        }
                        className={`num-tabular rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          form.addedKPerLiter.trim() === kPreset
                            ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {kPreset}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Katz Glucose Correction Box */}
            <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
              <button
                type="button"
                onClick={() => setShowGlucoseBox((v) => !v)}
                className="flex w-full items-center justify-between gap-2 p-3 text-left"
              >
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Hiệu chỉnh Na⁺ theo Glucose máu (Katz)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {result.usedCorrectedNa && result.effectiveNa !== null && (
                    <span className="num-tabular rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      Đã áp dụng: {formatViNumber(result.effectiveNa, 1)}
                    </span>
                  )}
                  {effectiveGlucoseOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {effectiveGlucoseOpen && (
                <div className="space-y-2.5 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[140px]">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.glucoseInput}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            glucoseInput: e.target.value,
                            useCorrectedNa:
                              e.target.value.trim() === '' ? false : prev.useCorrectedNa,
                          }))
                        }
                        placeholder={
                          form.glucoseUnit === 'mmol/L'
                            ? 'Nhập Glucose (vd: 22,5)'
                            : 'Nhập Glucose (vd: 420)'
                        }
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
                      {(['mmol/L', 'mg/dL'] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() =>
                            onChange((prev) => ({ ...prev, glucoseUnit: unit }))
                          }
                          className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition ${
                            form.glucoseUnit === unit
                              ? 'bg-indigo-600 text-white shadow-xs dark:bg-indigo-500'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  {result.katzCorrection ? (
                    result.katzCorrection.isHyperglycemic ? (
                      <div className="rounded-lg border border-indigo-200 bg-indigo-50/80 p-2.5 text-xs dark:border-indigo-900/70 dark:bg-indigo-950/40">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-indigo-700 dark:text-indigo-300">
                              Na⁺ hiệu chỉnh (hệ số{' '}
                              <strong className="num-tabular">
                                {formatViNumber(result.katzCorrection.factor, 1)}
                              </strong>
                              ):
                            </span>{' '}
                            <strong className="num-tabular text-sm text-indigo-950 dark:text-indigo-100">
                              {formatViNumber(result.katzCorrection.correctedNa, 1)} mmol/L
                            </strong>{' '}
                            <span className="num-tabular text-[11px] text-indigo-700 dark:text-indigo-300">
                              ({formatSignedViNumber(result.katzCorrection.deltaAdded, 1)})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onChange((prev) => ({
                                ...prev,
                                useCorrectedNa: !prev.useCorrectedNa,
                              }))
                            }
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                              form.useCorrectedNa
                                ? 'bg-slate-800 text-white hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500'
                            }`}
                          >
                            {form.useCorrectedNa
                              ? 'Bỏ áp dụng (dùng Na⁺ đo)'
                              : 'Áp dụng Na⁺ hiệu chỉnh vào phép tính'}
                          </button>
                        </div>
                        <p className="mt-1.5 text-[11px] text-indigo-800/80 dark:text-indigo-300/80">
                          Tự động dùng hệ số 2,4 khi Glucose &gt; 22,2 mmol/L (&gt; 400 mg/dL). Loại trừ hạ Na⁺ giả nếu tăng protein/lipid máu nặng (đa u tủy xương).
                        </p>
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Đường huyết không tăng (≤ 5,6 mmol/L hoặc ≤ 100 mg/dL) — không cần hiệu chỉnh tăng Na⁺.
                      </p>
                    )
                  ) : (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Nhập cả Na⁺ hiện tại và Glucose máu khi tăng đường huyết để tính Na⁺ hiệu chỉnh (Katz).
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Discreet Sample Case Footer (strictly separated from clinical inputs) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh giao diện (không tự điền mặc định):
            </span>
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <FlaskConical className="h-3.5 w-3.5 text-slate-400" />
              Điền ca mẫu để kiểm thử
            </button>
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: RESULTS & SAFETY ALERTS */}
      <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
        {!result.isReady ? (
          /* LOCKED INPUT-GATED STATE */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/90 p-5 shadow-xs dark:border-slate-700 dark:bg-[#111827]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Nhập đầy đủ thông số bệnh nhân để tính phác đồ
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Khu vực kết quả đang khóa an toàn. Ứng dụng không điền sẵn số liệu bệnh nhân mặc định để tránh nhầm lẫn y lệnh tại giường bệnh.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Còn thiếu {result.missingFields.length} thông số bắt buộc:</span>
                <span className="num-tabular text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{REQUIRED_TOTAL}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                  style={{ width: `${(filledRequiredCount / REQUIRED_TOTAL) * 100}%` }}
                />
              </div>
              <ul className="mt-3 space-y-1.5">
                {result.missingFields.map((item) => (
                  <li key={item.fieldKey}>
                    <button
                      type="button"
                      onClick={() => handleFocusField(item.fieldKey)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs text-slate-700 transition hover:bg-white hover:text-teal-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-teal-300"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-50" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Bedside Ceiling Reminder while locked */}
            <div className="mt-4 rounded-xl border border-sky-200/80 bg-sky-50/60 p-3 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
              <p className="font-bold">Ngưỡng an toàn phòng hủy myelin (ODS):</p>
              <ul className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>• Nguy cơ ODS CAO: mục tiêu +4–6 | trần cứng ≤ 8 mmol/L/24h</li>
                <li>• Nguy cơ ODS THẤP: mục tiêu +6–8 | trần cứng ≤ 10 mmol/L/24h</li>
              </ul>
            </div>
          </div>
        ) : (
          /* UNLOCKED CALCULATION RESULT PANEL */
          <div className="space-y-3.5">
            {/* CRITICAL & WARNING SAFETY ALERTS AT TOP */}
            {criticalAndWarningAlerts.length > 0 && (
              <div className="space-y-2.5" role="alert">
                {criticalAndWarningAlerts.map((alert) => {
                  const isCritical = alert.severity === 'critical';
                  return (
                    <div
                      key={alert.id}
                      className={`rounded-2xl border-2 p-3.5 shadow-xs ${
                        isCritical
                          ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/60 dark:text-red-100'
                          : 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isCritical ? (
                          <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                        ) : (
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold tracking-tight uppercase">
                            {alert.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed font-medium">
                            {alert.message}
                          </p>
                          {alert.detail && (
                            <p className="mt-1.5 text-[11px] leading-relaxed opacity-85">
                              {alert.detail}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* MAIN RESULTS CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                    <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    Kết quả tính bù dịch (Adrogué–Madias)
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {result.selectedFluid?.name}
                    {result.addedKPerLiter > 0
                      ? ` + ${formatViNumber(result.addedKPerLiter, 1)} mmol/L K⁺`
                      : ''}{' '}
                    · Trong{' '}
                    <span className="num-tabular font-semibold">
                      {formatViNumber(result.durationHours ?? 24, 1)} giờ
                    </span>
                  </p>
                </div>

                {/* Status Badge */}
                {!result.isFluidIncompatible &&
                  result.targetDeltaNa !== null &&
                  result.targetDeltaNa > 0 && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        result.isExceedingOdsCeiling
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {result.isExceedingOdsCeiling ? (
                        <>
                          <AlertOctagon className="h-3.5 w-3.5" />
                          Vượt trần ODS
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Trong ngưỡng an toàn
                        </>
                      )}
                    </span>
                  )}
              </div>

              {/* HERO OUTPUTS: PUMP RATE & VOLUME */}
              {result.volumeMl !== null &&
              result.infusionRateMlPerHour !== null &&
              result.naRiseRatePerHour !== null &&
              result.projected24hDeltaNa !== null ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Pump Rate KPI */}
                  <div
                    className={`rounded-xl border-2 p-3.5 ${
                      result.isExceedingOdsCeiling
                        ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/30'
                        : 'border-teal-500/80 bg-teal-50/70 dark:border-teal-500/60 dark:bg-teal-950/35'
                    }`}
                  >
                    <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                      Tốc độ bơm tiêm điện
                    </span>
                    <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl font-extrabold tracking-tight ${
                          result.isExceedingOdsCeiling
                            ? 'text-red-700 dark:text-red-300'
                            : 'text-teal-800 dark:text-teal-300'
                        }`}
                      >
                        {formatViNumber(result.infusionRateMlPerHour, 1)}
                      </span>
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                        mL/giờ
                      </span>
                    </div>
                    <div className="num-tabular mt-1.5 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      <p>
                        Tốc độ tăng:{' '}
                        <strong className="text-slate-900 dark:text-slate-100">
                          {formatViNumber(result.naRiseRatePerHour, 2)} mmol/L/giờ
                        </strong>
                      </p>
                      <p>
                        Quy đổi 24h:{' '}
                        <strong
                          className={
                            result.isExceedingOdsCeiling
                              ? 'text-red-700 dark:text-red-300'
                              : 'text-slate-900 dark:text-slate-100'
                          }
                        >
                          {formatSignedViNumber(result.projected24hDeltaNa, 1)} mmol/L
                        </strong>
                      </p>
                    </div>
                  </div>

                  {/* Total Volume KPI */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-900/70">
                    <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                      Thể tích cần truyền
                    </span>
                    <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                        {formatViNumber(Math.round(result.volumeMl), 0)}
                      </span>
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                        mL
                      </span>
                    </div>
                    <div className="num-tabular mt-1.5 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      <p>
                        Mục tiêu:{' '}
                        <strong className="text-slate-900 dark:text-slate-100">
                          {formatViNumber(result.effectiveNa ?? 0, 1)} →{' '}
                          {formatViNumber(result.targetNa ?? 0, 1)} mmol/L
                        </strong>
                      </p>
                      {result.exactMassBalanceVolumeMl !== null && (
                        <p title="Công thức bảo toàn khối lượng chính xác hơn ~1%">
                          Bảo toàn KL:{' '}
                          <strong className="text-slate-800 dark:text-slate-200">
                            ~{formatViNumber(Math.round(result.exactMassBalanceVolumeMl), 0)} mL
                          </strong>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                  Không tính thể tích truyền nâng Na⁺ do cảnh báo ở trên. Vui lòng kiểm tra lại loại dịch hoặc Na⁺ mục tiêu.
                </div>
              )}

              {/* SECONDARY CLINICAL BREAKDOWN */}
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {/* Adrogué–Madias per 1L */}
                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    ΔNa⁺ dự kiến / 1 L dịch
                  </span>
                  <span
                    className={`num-tabular mt-0.5 block text-lg font-extrabold ${
                      (result.deltaNaPer1L ?? 0) <= 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-900 dark:text-slate-50'
                    }`}
                  >
                    {result.deltaNaPer1L !== null
                      ? `${formatSignedViNumber(result.deltaNaPer1L, 2)} mmol/L`
                      : '—'}
                  </span>
                  <span className="num-tabular block text-[10px] text-slate-400">
                    ({formatViNumber(result.fluidTotalCation ?? 0, 0)} −{' '}
                    {formatViNumber(result.effectiveNa ?? 0, 1)}) / (
                    {formatViNumber(result.tbwLiters ?? 0, 1)} + 1)
                  </span>
                </div>

                {/* TBW */}
                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Tổng nước cơ thể (TBW)
                  </span>
                  <span className="num-tabular mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-50">
                    {result.tbwLiters !== null
                      ? `${formatViNumber(result.tbwLiters, 1)} L`
                      : '—'}
                  </span>
                  <span className="num-tabular block text-[10px] text-slate-400">
                    {form.weightKg.trim()} kg × k = {formatViNumber(result.tbwFactor ?? 0, 2)}
                  </span>
                </div>

                {/* BYT Sodium Deficit */}
                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Na⁺ thiếu (BYT — tham khảo)
                  </span>
                  <span className="num-tabular mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-50">
                    {result.naDeficitMmol !== null && result.naDeficitMmol > 0
                      ? `${formatViNumber(result.naDeficitMmol, 0)} mmol`
                      : '—'}
                  </span>
                  <span className="num-tabular block text-[10px] text-slate-400">
                    {result.naclEquivalentGrams !== null && result.naclEquivalentGrams > 0
                      ? `≈ ${formatViNumber(result.naclEquivalentGrams, 1)} g NaCl (× 0,06)`
                      : 'TBW × ΔNa⁺'}
                  </span>
                </div>

                {/* ODS Ceiling Summary */}
                <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                  <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Trần an toàn ODS / 24h
                  </span>
                  <span
                    className={`num-tabular mt-0.5 block text-lg font-extrabold ${
                      result.isHighOdsRisk
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-teal-700 dark:text-teal-400'
                    }`}
                  >
                    ≤ {result.odsCeiling24h} mmol/L
                  </span>
                  <span className="block text-[10px] text-slate-400">
                    {result.isHighOdsRisk ? 'Nguy cơ CAO' : 'Nguy cơ thấp'} · KN {result.odsRecommendedRange}
                  </span>
                </div>
              </div>

              {/* ACTION BUTTONS: COPY SUMMARY & MIXING SHORTCUT */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 active:scale-[0.99] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Đã sao chép tóm tắt!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Sao chép tóm tắt tính toán
                    </>
                  )}
                </button>

                {form.fluidId === 'nacl_3' && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('emergency')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                  >
                    <Syringe className="h-3.5 w-3.5" />
                    Cách pha NaCl 3%
                  </button>
                )}
              </div>
            </div>

            {/* MANDATORY BLUE MONITORING ALERT (ALERT #4) */}
            {monitoringAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl border border-sky-300 bg-sky-50/90 p-3.5 text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div>
                    <p className="text-xs font-bold">{alert.title}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">{alert.message}</p>
                    {alert.detail && (
                      <p className="mt-1 text-[11px] leading-relaxed opacity-80">
                        {alert.detail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

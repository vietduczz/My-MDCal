import { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Droplets,
  FlaskConical,
  HeartPulse,
  Info,
  Lock,
  Pill,
  Ribbon,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Syringe,
} from 'lucide-react';
import { formatSignedViNumber, formatViNumber } from '../../../utils/format';
import { buildHypercalcemiaSummaryText } from '../calculations';
import type {
  AlbuminUnit,
  CalciumTestType,
  CalciumUnit,
  ClinicalSymptomLevel,
  HypercalcemiaCalculationResult,
  HypercalcemiaFormState,
} from '../types';

interface CalculatorTabProps {
  form: HypercalcemiaFormState;
  result: HypercalcemiaCalculationResult;
  onChange: (
    updater: (prev: HypercalcemiaFormState) => HypercalcemiaFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (
    tab: 'calculator' | 'drugs' | 'severity_ecg' | 'etiology'
  ) => void;
}

export function CalculatorTab({
  form,
  result,
  onChange,
  onReset,
  onLoadSample,
  onNavigateTab,
}: CalculatorTabProps) {
  const [copied, setCopied] = useState(false);

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount =
    result.requiredCountTotal - result.missingFields.length;

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`hyperca-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildHypercalcemiaSummaryText(form, result);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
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

  // Digoxin ALERT 1 is rendered as top banner in index.tsx when active; show all other alerts cleanly here
  const rightAlerts = result.alerts.filter(
    (a) => a.id !== 'digoxin_contraindicated'
  );
  const criticalAndWarnAlerts = rightAlerts.filter((a) => a.severity !== 'info');
  const infoAlerts = rightAlerts.filter((a) => a.severity === 'info');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: INPUT FORM */}
      <section className="space-y-4 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          {/* Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                <Calculator className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
                Thông số bệnh nhân
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Đã nhập{' '}
                <span className="num-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{result.requiredCountTotal}
                </span>{' '}
                thông số bắt buộc · Tự hiệu chỉnh Albumin &amp; chỉnh liều theo CrCl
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

          {/* Digoxin Quick Contraindication Check */}
          <div
            className={`mb-4 rounded-xl border p-3.5 transition ${
              form.onDigoxin
                ? 'border-red-400 bg-red-50/90 dark:border-red-700 dark:bg-red-950/50'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
            }`}
          >
            <label className="flex cursor-pointer items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    form.onDigoxin
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <div>
                  <span
                    className={`block text-sm font-bold ${
                      form.onDigoxin
                        ? 'text-red-800 dark:text-red-200'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Bệnh nhân đang dùng Digoxin?
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    Bật → Cảnh báo đỏ <strong>CHỐNG CHỈ ĐỊNH tuyệt đối Digoxin</strong> (nguy cơ ngừng tim đột ngột khi tăng Calci máu)
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.onDigoxin}
                onChange={(e) =>
                  onChange((prev) => ({ ...prev, onDigoxin: e.target.checked }))
                }
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-red-600"
              />
            </label>
          </div>

          {/* SECTION 1: REQUIRED INPUTS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Thông số bắt buộc
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                1 mmol/L = 4,0 mg/dL
              </span>
            </div>

            {/* Calcium Test Type & Value */}
            <div
              id="hyperca-field-calciumInput"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('calciumInput')
                  ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="input-hyperca-value"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Xét nghiệm Calci máu <span className="text-rose-500">*</span>
                </label>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
                  {(
                    [
                      { id: 'total', label: 'Ca²⁺ toàn phần' },
                      { id: 'ionized', label: 'Ca²⁺ ion hóa' },
                    ] as { id: CalciumTestType; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          calciumType: opt.id,
                        }))
                      }
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                        form.calciumType === opt.id
                          ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="input-hyperca-value"
                  type="text"
                  inputMode="decimal"
                  value={form.calciumInput}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, calciumInput: e.target.value }))
                  }
                  placeholder={
                    form.calciumType === 'total'
                      ? form.calciumUnit === 'mmol/L'
                        ? 'Ví dụ: 3,30 (mmol/L)'
                        : 'Ví dụ: 13,2 (mg/dL)'
                      : form.calciumUnit === 'mmol/L'
                        ? 'Ví dụ: 1,65 (mmol/L)'
                        : 'Ví dụ: 6,6 (mg/dL)'
                  }
                  className="num-tabular min-w-[150px] flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                  {(['mmol/L', 'mg/dL'] as CalciumUnit[]).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, calciumUnit: unit }))
                      }
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                        form.calciumUnit === unit
                          ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>

              {result.measuredCaMmol !== null && result.measuredCaMgDl !== null && (
                <p className="num-tabular mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Quy đổi nhanh:{' '}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {formatViNumber(result.measuredCaMmol, 2)} mmol/L
                  </strong>{' '}
                  ={' '}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {formatViNumber(result.measuredCaMgDl, 1)} mg/dL
                  </strong>
                </p>
              )}

              {form.calciumType === 'ionized' && (
                <p className="mt-1 text-[11px] text-teal-700 dark:text-teal-400">
                  Ưu tiên đo Ca²⁺ ion hóa ở bệnh nhân Đa u tủy xương (tránh tăng Ca²⁺ toàn phần giả do paraprotein). Không cần nhập Albumin.
                </p>
              )}
            </div>

            {/* Albumin (Shown & Required when Total Calcium selected) */}
            {form.calciumType === 'total' && (
              <div id="hyperca-field-albuminInput">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperca-albumin"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Albumin máu <span className="text-rose-500">*</span>
                  </label>
                  {result.effectiveCaMmol !== null &&
                    result.albuminCorrectionDeltaMmol !== null && (
                      <span className="num-tabular rounded-md bg-teal-100 px-2 py-0.5 text-[11px] font-extrabold text-teal-900 dark:bg-teal-950 dark:text-teal-300">
                        Ca²⁺ hiệu chỉnh = {formatViNumber(result.effectiveCaMmol, 2)} mmol/L (
                        {formatSignedViNumber(result.albuminCorrectionDeltaMmol, 2)})
                      </span>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="input-hyperca-albumin"
                    type="text"
                    inputMode="decimal"
                    value={form.albuminInput}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, albuminInput: e.target.value }))
                    }
                    placeholder={
                      form.albuminUnit === 'g/L'
                        ? 'Ví dụ: 25 (chuẩn 40 g/L)'
                        : 'Ví dụ: 2,5 (chuẩn 4,0 g/dL)'
                    }
                    className={`num-tabular min-w-[150px] flex-1 rounded-xl border bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('albuminInput')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                    {(['g/L', 'g/dL'] as AlbuminUnit[]).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, albuminUnit: unit }))
                        }
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                          form.albuminUnit === unit
                            ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Row: CrCl / eGFR & Weight */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div id="hyperca-field-crClInput">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperca-crCl"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Chức năng thận (eGFR / CrCl) <span className="text-rose-500">*</span>
                  </label>
                  {result.crCl !== null && result.crCl < 30 && (
                    <span className="rounded-md bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
                      CCĐ Zoledronic
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hyperca-crCl"
                    type="text"
                    inputMode="decimal"
                    value={form.crClInput}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, crClInput: e.target.value }))
                    }
                    placeholder="Ví dụ: 45"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-18 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      result.crCl !== null && result.crCl < 30
                        ? 'border-red-400 dark:border-red-600'
                        : missingKeySet.has('crClInput')
                          ? 'border-amber-300 dark:border-amber-800/70'
                          : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mL/phút
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-slate-400">
                  Tự chỉnh liều Zoledronic (4 / 3,5 / 3,3 / 3 mg) hoặc chuyển Denosumab khi &lt; 30
                </p>
              </div>

              <div id="hyperca-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperca-weight"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.weightKg !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-teal-700 dark:text-teal-400">
                      Calcitonin: {Math.round(result.weightKg * 4)}–{Math.round(result.weightKg * 8)} IU
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hyperca-weight"
                    type="text"
                    inputMode="decimal"
                    value={form.weightKg}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, weightKg: e.target.value }))
                    }
                    placeholder="Ví dụ: 55"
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
                <p className="mt-1 text-[10px] text-slate-400">
                  Dùng tính liều Calcitonin (4–8 IU/kg) &amp; Pamidronate (1–1,5 mg/kg)
                </p>
              </div>
            </div>

            {/* Symptoms / ECG Selector */}
            <div
              id="hyperca-field-symptomLevel"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('symptomLevel')
                  ? 'border-amber-300 bg-amber-50/35 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Triệu chứng lâm sàng / ECG <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('symptomLevel') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'none_or_mild',
                      label: 'Không TC / Nhẹ',
                      desc: 'Mệt mỏi, táo bón, tiểu nhiều',
                      tone: 'teal',
                    },
                    {
                      id: 'moderate',
                      label: 'Trung bình',
                      desc: 'Buồn nôn, nôn, mất nước, yếu cơ',
                      tone: 'amber',
                    },
                    {
                      id: 'severe',
                      label: 'Nặng / Cấp cứu',
                      desc: 'Lơ mơ, hôn mê, co giật PRES, QT ngắn / loạn nhịp',
                      tone: 'red',
                    },
                  ] as {
                    id: ClinicalSymptomLevel;
                    label: string;
                    desc: string;
                    tone: 'teal' | 'amber' | 'red';
                  }[]
                ).map((opt) => {
                  const active = form.symptomLevel === opt.id;
                  const activeClasses =
                    opt.tone === 'red'
                      ? 'border-red-600 bg-red-600 text-white shadow-xs'
                      : opt.tone === 'amber'
                        ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-xs'
                        : 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, symptomLevel: opt.id }))
                      }
                      className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
                        active
                          ? activeClasses
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="text-xs font-extrabold">{opt.label}</span>
                      <span
                        className={`mt-0.5 text-[10px] leading-snug ${
                          active
                            ? opt.tone === 'amber'
                              ? 'text-slate-900/90'
                              : 'text-white/90 dark:text-slate-950/85'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION 2: QUICK CLINICAL OPTIONS */}
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn lâm sàng nhanh (Điều chỉnh phác đồ tự động)
            </span>

            {/* Heart failure / overload */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.heartFailureOrOverload
                  ? 'border-amber-400 bg-amber-50/75 dark:border-amber-700 dark:bg-amber-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <HeartPulse
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.heartFailureOrOverload
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Suy tim / Quá tải dịch / Nguy cơ phù phổi
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Giảm tốc độ truyền NaCl 0,9% và cho phép phối hợp <strong>Furosemide 20–40 mg TM</strong> thận trọng khi có quá tải dịch.
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.heartFailureOrOverload}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      heartFailureOrOverload: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-amber-600"
                />
              </label>
            </div>

            {/* Steroid-responsive causes */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.steroidResponsiveCause
                  ? 'border-purple-400 bg-purple-50/75 dark:border-purple-700 dark:bg-purple-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Ribbon
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.steroidResponsiveCause
                        ? 'text-purple-700 dark:text-purple-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      U lympho / Đa u tủy xương / Bệnh u hạt / Ngộ độc Vitamin D
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Tự động bổ sung phác đồ <strong>Glucocorticoid</strong> (Hydrocortisone 200–300 mg/ngày hoặc Methylprednisolone 40–80 mg/ngày).
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.steroidResponsiveCause}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      steroidResponsiveCause: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-purple-600"
                />
              </label>
            </div>

            {/* Refractory to Bisphosphonate & Anuria / Dialysis (2-col compact row) */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div
                className={`rounded-xl border p-3 transition ${
                  form.bisphosphonateRefractory
                    ? 'border-indigo-300 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Kháng trị / Tái phát Bisphosphonate
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      Chuyển sang Denosumab 120 mg SC
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.bisphosphonateRefractory}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        bisphosphonateRefractory: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-indigo-600"
                  />
                </label>
              </div>

              <div
                className={`rounded-xl border p-3 transition ${
                  form.anuriaOrRefractoryRenal
                    ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Vô niệu / Suy thận không đáp ứng
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      Bật chỉ định lọc máu cấp cứu
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.anuriaOrRefractoryRenal}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        anuriaOrRefractoryRenal: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-red-600"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh (Ca 3,30 · Alb 25 → 3,60 · CrCl 45 · 55 kg · Nặng):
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

      {/* RIGHT COLUMN: CORRECTED CALCIUM, 4-STEP ORDER & SAFETY ALERTS */}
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
                  Nhập đầy đủ thông số để tính Ca²⁺ hiệu chỉnh &amp; phác đồ 4 bước
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  App tự hiệu chỉnh Calci theo Albumin, phân độ nặng, tính liều Calcitonin/Pamidronate theo kg và tự chỉnh liều Zoledronic acid theo CrCl (hoặc chuyển Denosumab khi CrCl &lt; 30).
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Còn thiếu {result.missingFields.length} thông số bắt buộc:</span>
                <span className="num-tabular text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{result.requiredCountTotal}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                  style={{
                    width: `${(filledRequiredCount / result.requiredCountTotal) * 100}%`,
                  }}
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

            <div className="mt-4 rounded-xl border border-sky-200/80 bg-sky-50/60 p-3 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
              <p className="font-bold">Ngưỡng xử trí nhanh (Ca²⁺ hiệu chỉnh):</p>
              <ul className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>• Nhẹ: 2,60–2,99 mmol/L (10,5–11,9 mg/dL)</li>
                <li>• Trung bình: 3,00–3,49 mmol/L (mốc BYT điều trị tích cực)</li>
                <li>• Nặng (Cấp cứu): ≥ 3,50 mmol/L (≥ 14,0 mg/dL) → thêm Calcitonin</li>
              </ul>
            </div>
          </div>
        ) : (
          /* UNLOCKED CLINICAL ORDER & ALERTS */
          <div className="space-y-3.5">
            {/* CRITICAL & WARNING ALERTS */}
            {criticalAndWarnAlerts.length > 0 && (
              <div className="space-y-2.5" role="alert">
                {criticalAndWarnAlerts.map((alert) => {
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
              {/* Hero Corrected Calcium KPI */}
              <div className="mb-3.5 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div>
                  <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    {form.calciumType === 'total'
                      ? 'Ca²⁺ toàn phần hiệu chỉnh'
                      : 'Ca²⁺ ion hóa máu'}
                  </span>
                  <div className="num-tabular mt-1 flex flex-wrap items-baseline gap-2">
                    <span
                      className={`text-3xl font-extrabold tracking-tight ${
                        result.severity === 'severe'
                          ? 'text-red-700 dark:text-red-400'
                          : result.severity === 'moderate'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-teal-800 dark:text-teal-300'
                      }`}
                    >
                      {formatViNumber(result.effectiveCaMmol ?? 0, 2)}
                    </span>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                      mmol/L
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      ({formatViNumber(result.effectiveCaMgDl ?? 0, 1)} mg/dL)
                    </span>
                  </div>
                  {form.calciumType === 'total' &&
                    result.albuminCorrectionDeltaMmol !== null && (
                      <p className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        Ca²⁺ đo {formatViNumber(result.measuredCaMmol ?? 0, 2)} + 0,02 × (40 −{' '}
                        {formatViNumber(result.albuminGL ?? 0, 1)})
                      </p>
                    )}
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                    result.severity === 'severe'
                      ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                      : result.severity === 'moderate'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                  }`}
                >
                  {result.severity === 'severe' ? (
                    <Activity className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {result.severity === 'severe'
                    ? 'Nặng / Cấp cứu'
                    : result.severity === 'moderate'
                      ? 'Trung bình'
                      : result.severity === 'mild'
                        ? 'Nhẹ'
                        : 'Bình thường'}
                </span>
              </div>

              {/* 4-STEP AUTO TREATMENT ORDER */}
              <div className="space-y-3">
                {/* STEP 1: HYDRATION */}
                <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/70 dark:bg-sky-950/25">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-sky-900 uppercase dark:text-sky-300">
                    <Droplets className="h-3.5 w-3.5" />
                    Bước 1 · Bù dịch nền tảng
                  </div>
                  <p className="num-tabular mt-1 text-xs font-extrabold text-slate-900 dark:text-slate-100">
                    {result.hydrationRegimenTitle}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {result.hydrationRegimenDetail}
                  </p>
                </div>

                {/* STEP 2: CALCITONIN BRIDGING (Auto when Severe) */}
                {result.calcitoninIndicated &&
                  result.calcitoninDoseMinIu !== null &&
                  result.calcitoninDoseMaxIu !== null && (
                    <div className="rounded-xl border-2 border-amber-400 bg-amber-50/70 p-3 dark:border-amber-700 dark:bg-amber-950/35">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-900 uppercase dark:text-amber-300">
                          <Clock className="h-3.5 w-3.5" />
                          Bước 2 · Calcitonin bắc cầu nhanh (2–6h)
                        </span>
                        <span className="rounded-md bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          Tối đa 48–72 giờ
                        </span>
                      </div>
                      <p className="num-tabular mt-1.5 text-sm font-extrabold text-slate-900 dark:text-slate-50">
                        {result.calcitoninDoseMinIu} – {result.calcitoninDoseMaxIu} IU (4–8 IU/kg) SC / IM mỗi 6–12 giờ
                      </p>
                      <p className="num-tabular mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">
                        BYT cũng nêu truyền TM 250–400 IU trong 6–8 giờ. Giảm 0,25–0,5 mmol/L; phải phối hợp Bước 3 vì quen thuốc nhanh sau 48–72h.
                      </p>
                    </div>
                  )}

                {/* STEP 3: ANTI-RESORPTIVE FOUNDATION */}
                {result.antiResorptiveIndicated && result.zoledronicPlan && (
                  <div
                    className={`rounded-xl border-2 p-3 ${
                      result.preferredAntiResorptive === 'denosumab'
                        ? 'border-indigo-400 bg-indigo-50/60 dark:border-indigo-700 dark:bg-indigo-950/35'
                        : 'border-teal-500/75 bg-teal-50/55 dark:border-teal-600/75 dark:bg-teal-950/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-800 uppercase dark:text-slate-200">
                        <Syringe className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                        Bước 3 · Thuốc chống hủy xương (trong 48h đầu)
                      </span>
                      <span className="num-tabular rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-slate-200 dark:text-slate-900">
                        CrCl {formatViNumber(result.crCl ?? 0, 0)} mL/phút
                      </span>
                    </div>

                    {result.preferredAntiResorptive === 'denosumab' ? (
                      <div className="mt-2 space-y-1 text-xs">
                        <p className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                          Ưu tiên bắt buộc: Denosumab 120 mg tiêm dưới da (SC)
                        </p>
                        <p className="num-tabular font-semibold text-slate-800 dark:text-slate-200">
                          Lịch tiêm: Ngày 1, 8, 15, 29 → sau đó mỗi 4 tuần (không cần chỉnh liều thận).
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          {result.zoledronicPlan.isContraindicated
                            ? 'Lý do: Zoledronic acid CHỐNG CHỈ ĐỊNH do CrCl < 30 mL/phút.'
                            : 'Lý do: Kháng trị / tái phát sau Bisphosphonate.'}{' '}
                          Khởi phát 3–10 ngày, duy trì trung vị 104 ngày.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2 space-y-1.5 text-xs">
                        <p className="num-tabular text-sm font-extrabold text-teal-950 dark:text-teal-200">
                          Zoledronic acid {formatViNumber(result.zoledronicPlan.doseMg ?? 4, 1)} mg TM trong{' '}
                          {result.zoledronicPlan.infusionDuration}
                        </p>
                        <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                          {result.zoledronicPlan.actionNote}{' '}
                          <strong>HOẶC Denosumab 120 mg SC</strong> (Endocrine Society gợi ý ưu tiên).
                        </p>
                        <p className="num-tabular rounded-lg bg-white/85 px-2.5 py-1.5 text-[11px] text-slate-600 dark:bg-slate-900/75 dark:text-slate-300">
                          <strong>Thay thế nếu không có Zoledronic:</strong> Pamidronate{' '}
                          <strong>
                            {formatViNumber(result.pamidronateMinMg ?? 60, 0)}–
                            {formatViNumber(result.pamidronateMaxMg ?? 90, 0)} mg
                          </strong>{' '}
                          (1–1,5 mg/kg, tối đa 90 mg) truyền TM 2–4 giờ (≤ 60 mg/giờ theo BYT).
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 4: GLUCOCORTICOID & DIALYSIS */}
                {(result.glucocorticoidIndicated || result.dialysisIndicated) && (
                  <div className="space-y-2">
                    {result.glucocorticoidIndicated && (
                      <div className="rounded-xl border border-purple-300 bg-purple-50/70 p-3 text-xs dark:border-purple-800 dark:bg-purple-950/35">
                        <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-purple-900 uppercase dark:text-purple-300">
                          <Pill className="h-3.5 w-3.5" />
                          Bước 4 · Glucocorticoid (U lympho / ĐUTX / Vitamin D)
                        </span>
                        <p className="num-tabular mt-1 font-bold text-slate-900 dark:text-slate-100">
                          Hydrocortisone 200–300 mg/ngày TM × 3–5 ngày (hoặc Methylprednisolone 40–80 mg/ngày TM)
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-700 dark:text-slate-300">
                          Sau đó chuyển Prednisone/Prednisolone 20–40 mg/ngày uống. Khởi phát 2–5 ngày; ngừng nếu không đáp ứng sau 10 ngày. Cảnh giác hội chứng ly giải khối u (TLS) ở U lympho!
                        </p>
                      </div>
                    )}

                    {result.dialysisIndicated && (
                      <div className="rounded-xl border-2 border-red-400 bg-red-50/80 p-3 text-xs text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-100">
                        <strong className="uppercase">
                          Bước 4 · Chỉ định Lọc máu cấp cứu (Dịch lọc không / ít Calci)
                        </strong>
                        <p className="mt-1 leading-relaxed">
                          Tăng Calci đe dọa tính mạng (&gt; 4,5–5,0 mmol/L, hôn mê, loạn nhịp nặng) kháng trị nội khoa hoặc vô niệu / suy tim không thể bù dịch → Hội chẩn thận–lọc máu cấp cứu ngay.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 active:scale-[0.99] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Đã sao chép phác đồ!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Sao chép tóm tắt xử trí
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('drugs')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                >
                  <Syringe className="h-3.5 w-3.5" />
                  Bảng CrCl Zoledronic
                </button>
              </div>
            </div>

            {/* ALERT 6 — CHECKLIST STOP OFFENDING DRUGS (BLUE) */}
            {infoAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl border border-sky-300 bg-sky-50/90 p-3.5 text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div>
                    <p className="text-xs font-bold">{alert.title}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">
                      {alert.message}
                    </p>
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

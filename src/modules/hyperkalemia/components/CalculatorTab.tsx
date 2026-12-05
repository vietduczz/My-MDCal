import { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Droplets,
  FlaskConical,
  HeartPulse,
  Info,
  Lock,
  Microscope,
  Ribbon,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Syringe,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { buildHyperkalemiaSummaryText } from '../calculations';
import type {
  EcgChangeLevel,
  HyperkalemiaCalculationResult,
  HyperkalemiaFormState,
  RenalUrineStatus,
} from '../types';

interface CalculatorTabProps {
  form: HyperkalemiaFormState;
  result: HyperkalemiaCalculationResult;
  onChange: (
    updater: (prev: HyperkalemiaFormState) => HyperkalemiaFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: 'calculator' | 'pillars' | 'ecg_safety' | 'etiology') => void;
}

const REQUIRED_TOTAL = 5;

export function CalculatorTab({
  form,
  result,
  onChange,
  onReset,
  onLoadSample,
  onNavigateTab,
}: CalculatorTabProps) {
  const [copied, setCopied] = useState(false);
  const [showPhBox, setShowPhBox] = useState(false);

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount = REQUIRED_TOTAL - result.missingFields.length;
  const effectivePhOpen = showPhBox || form.arterialPh.trim() !== '';

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`hyperk-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildHyperkalemiaSummaryText(form, result);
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

  // Emergency ALERT 1 is rendered as top banner in index.tsx; show remaining critical/warning & info alerts in right panel
  const rightAlerts = result.alerts.filter((a) => a.id !== 'emergency_3_pillars');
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

          {/* Emergency Hemodynamic Instability / Arrest Toggle */}
          <div
            className={`mb-4 rounded-xl border p-3.5 transition ${
              form.hemodynamicInstability
                ? 'border-red-400 bg-red-50/90 dark:border-red-700 dark:bg-red-950/50'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
            }`}
          >
            <label className="flex cursor-pointer items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    form.hemodynamicInstability
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <div>
                  <span
                    className={`block text-sm font-bold ${
                      form.hemodynamicInstability
                        ? 'text-red-800 dark:text-red-200'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Huyết động không ổn định / Ngừng tim?
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    Bật → Ưu tiên <strong>Calcium Chloride 10%</strong> (Ca²⁺ gấp 3 lần Ca Gluconate) &amp; kích hoạt cấp cứu tối khẩn
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.hemodynamicInstability}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    hemodynamicInstability: e.target.checked,
                  }))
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
                Hỗ trợ dấu phẩy (,) hoặc chấm (.)
              </span>
            </div>

            {/* Row 1: Current K+ & Weight */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div id="hyperk-field-currentK">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperk-currentK"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    K⁺ máu hiện tại <span className="text-rose-500">*</span>
                  </label>
                  {missingKeySet.has('currentK') && (
                    <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Chưa nhập
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hyperk-currentK"
                    type="text"
                    inputMode="decimal"
                    value={form.currentK}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, currentK: e.target.value }))
                    }
                    placeholder="Ví dụ: 6,6"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('currentK')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mmol/L
                  </span>
                </div>
                {result.severityLabel && (
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      result.severity === 'severe'
                        ? 'text-red-600 dark:text-red-400'
                        : result.severity === 'moderate'
                          ? 'text-amber-600 dark:text-amber-400'
                          : result.severity === 'mild'
                            ? 'text-sky-600 dark:text-sky-400'
                            : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {result.severityLabel}
                  </p>
                )}
                {result.missingFields.find((m) => m.fieldKey === 'currentK')?.reason && (
                  <p className="mt-1 text-[11px] text-rose-600 dark:text-rose-400">
                    {result.missingFields.find((m) => m.fieldKey === 'currentK')?.reason}
                  </p>
                )}
              </div>

              <div id="hyperk-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperk-weightKg"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.weightKg !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      0,1 UI/kg = {formatViNumber(Math.min(10, result.weightKg * 0.1), 1)} UI
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hyperk-weightKg"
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
                {result.weightKg !== null && result.weightKg < 50 && (
                  <p className="mt-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    &lt; 50 kg → Tự động giảm liều Insulin còn 5 UI
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: ECG Changes (Priority #1 trigger) */}
            <div
              id="hyperk-field-ecgChange"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('ecgChange')
                  ? 'border-amber-300 bg-amber-50/35 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Biến đổi điện tâm đồ (ECG) <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('ecgChange') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Ưu tiên số 1 — Chưa chọn
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'none',
                      label: 'Không',
                      desc: 'ECG bình thường',
                      tone: 'teal',
                    },
                    {
                      id: 'peaked_t',
                      label: 'Sóng T nhọn',
                      desc: 'T cao nhọn đối xứng V2–V3',
                      tone: 'amber',
                    },
                    {
                      id: 'severe_conduction',
                      label: 'ECG nặng',
                      desc: 'PR dài, P dẹt, QRS rộng, loạn nhịp',
                      tone: 'red',
                    },
                  ] as {
                    id: EcgChangeLevel;
                    label: string;
                    desc: string;
                    tone: 'teal' | 'amber' | 'red';
                  }[]
                ).map((opt) => {
                  const active = form.ecgChange === opt.id;
                  const activeClasses =
                    opt.tone === 'red'
                      ? 'border-red-600 bg-red-600 text-white shadow-xs dark:border-red-500 dark:bg-red-600'
                      : opt.tone === 'amber'
                        ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-xs'
                        : 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, ecgChange: opt.id }))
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

            {/* Row 3: Current Glucose (mmol/L or mg/dL) */}
            <div id="hyperk-field-glucoseInput">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="input-hyperk-glucose"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Glucose máu hiện tại <span className="text-rose-500">*</span>
                  <span className="ml-1.5 font-normal text-slate-400">
                    (tính lượng Glucose pha kèm Insulin)
                  </span>
                </label>
                {result.glucoseMmol !== null && form.glucoseUnit === 'mg/dL' && (
                  <span className="num-tabular text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    ≈ {formatViNumber(result.glucoseMmol, 1)} mmol/L
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[160px] flex-1">
                  <input
                    id="input-hyperk-glucose"
                    type="text"
                    inputMode="decimal"
                    value={form.glucoseInput}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        glucoseInput: e.target.value,
                      }))
                    }
                    placeholder={
                      form.glucoseUnit === 'mmol/L'
                        ? 'Ví dụ: 6,2 (mmol/L)'
                        : 'Ví dụ: 112 (mg/dL)'
                    }
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 px-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('glucoseInput')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                </div>
                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                  {(['mmol/L', 'mg/dL'] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, glucoseUnit: unit }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                        form.glucoseUnit === unit
                          ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>
              {result.glucoseMmol !== null && result.glucoseMmol < 7.0 && (
                <p className="mt-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  Glucose &lt; 7,0 mmol/L (&lt; 126 mg/dL) → Cần truyền thêm Glucose 10% duy trì 5 giờ
                </p>
              )}
            </div>

            {/* Row 4: Renal Function / Urine Output */}
            <div
              id="hyperk-field-renalStatus"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('renalStatus')
                  ? 'border-amber-300 bg-amber-50/35 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Chức năng thận / Nước tiểu <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('renalStatus') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'normal',
                      label: 'Bình thường',
                      desc: 'Còn nước tiểu tốt',
                    },
                    {
                      id: 'ckd_egfr_lt_30',
                      label: 'Suy thận (eGFR < 30)',
                      desc: 'Giảm Insulin còn 5 UI',
                    },
                    {
                      id: 'oliguria_anuria',
                      label: 'Thiểu niệu – Vô niệu',
                      desc: 'Giảm Insulin + lọc máu sớm',
                    },
                  ] as { id: RenalUrineStatus; label: string; desc: string }[]
                ).map((opt) => {
                  const active = form.renalStatus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, renalStatus: opt.id }))
                      }
                      className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span
                        className={`mt-0.5 text-[10px] ${
                          active
                            ? 'text-teal-50 dark:text-slate-900/80'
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
              2. Tùy chọn lâm sàng nhanh &amp; Bẫy Ung thư học
            </span>

            {/* TLS */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.tumorLysisSyndrome
                  ? 'border-purple-400 bg-purple-50/80 dark:border-purple-700 dark:bg-purple-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Ribbon
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.tumorLysisSyndrome
                        ? 'text-purple-700 dark:text-purple-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Hội chứng ly giải khối u (TLS)
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Sau hóa trị/xạ trị, tăng acid uric + tăng phospho → Cảnh báo hạn chế Calci khi chưa có ECG nặng &amp; hội chẩn lọc máu (CRRT) sớm.
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.tumorLysisSyndrome}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      tumorLysisSyndrome: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-purple-600"
                />
              </label>
            </div>

            {/* High WBC / PLT (Pseudohyperkalemia) */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.highWbcOrPlt
                  ? 'border-amber-400 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Microscope
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.highWbcOrPlt
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Bạch cầu rất cao (WBC &gt; 50 G/L) hoặc Tiểu cầu tăng (&gt; 500–1.000 G/L)
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Nếu ECG bình thường → Cảnh báo loại trừ <strong>Giả tăng Kali máu</strong> bằng khí máu toàn phần (gửi tay).
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.highWbcOrPlt}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      highWbcOrPlt: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-amber-600"
                />
              </label>
            </div>

            {/* Digoxin / Digitalis & Cancer Cachexia (compact 2-col row) */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div
                className={`rounded-xl border p-3 transition ${
                  form.digoxinToxicityRisk
                    ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Digoxin / Ngộ độc Digitalis
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      Thận trọng tối đa với tiêm Calci nhanh
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.digoxinToxicityRisk}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        digoxinToxicityRisk: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-red-600"
                  />
                </label>
              </div>

              <div
                className={`rounded-xl border p-3 transition ${
                  form.cancerCachexia
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Ung thư suy kiệt
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      Giảm liều Insulin còn 5 UI phòng hạ đường huyết
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.cancerCachexia}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        cancerCachexia: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-amber-600"
                  />
                </label>
              </div>
            </div>

            {/* Optional Arterial pH Box */}
            <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
              <button
                type="button"
                onClick={() => setShowPhBox((v) => !v)}
                className="flex w-full items-center justify-between gap-2 p-3 text-left"
              >
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    pH máu động mạch (tùy chọn — gợi ý NaHCO₃ nếu &lt; 7,15)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {result.isSevereAcidosisForBicarb && (
                    <span className="rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      Chỉ định NaHCO₃
                    </span>
                  )}
                  {effectivePhOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {effectivePhOpen && (
                <div className="space-y-2 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={form.arterialPh}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, arterialPh: e.target.value }))
                    }
                    placeholder="Nhập pH (ví dụ: 7,12)"
                    className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  {result.phShiftNote && (
                    <p className="rounded-lg bg-indigo-50/80 p-2.5 text-[11px] leading-relaxed font-medium text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-200">
                      {result.phShiftNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh giao diện (K⁺ 6,6 · T nhọn · Glucose 6,2 · eGFR &lt; 30):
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

      {/* RIGHT COLUMN: 3-PILLAR PRESCRIPTION & SAFETY ALERTS */}
      <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
        {!result.isReady ? (
          /* INPUT-GATED LOCKED STATE */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/90 p-5 shadow-xs dark:border-slate-700 dark:bg-[#111827]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Nhập đầy đủ thông số bệnh nhân để xuất phác đồ 3 trụ cột
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Khu vực y lệnh đang khóa an toàn để tránh nhầm liều Calci / Insulin–Glucose tại giường bệnh.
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

            <div className="mt-4 rounded-xl border border-red-200/80 bg-red-50/60 p-3 text-xs text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
              <p className="font-bold">Thứ tự cấp cứu Tăng K⁺ máu nặng (3 trụ cột):</p>
              <ol className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>1. Bảo vệ màng cơ tim: Calci TM (tác dụng 1–3 phút)</li>
                <li>2. Đẩy K⁺ vào tế bào: Insulin + Glucose + Salbutamol (15–30 phút)</li>
                <li>3. Đào thải K⁺: Lợi tiểu / SZC–Kayexalate / Lọc máu cấp cứu</li>
              </ol>
            </div>
          </div>
        ) : (
          /* UNLOCKED 3-PILLAR ORDER & ALERTS */
          <div className="space-y-3.5">
            {/* CRITICAL & WARNING SAFETY ALERTS */}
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

            {/* 3-PILLAR ACTION CARD */}
            {result.calciumPlan &&
              result.insulinGlucosePlan &&
              result.eliminationPlan && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                        <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        Phác đồ 3 trụ cột đề xuất theo ca bệnh
                      </h3>
                      <p className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        K⁺ {formatViNumber(result.currentK ?? 0, 1)} mmol/L · Glucose{' '}
                        {formatViNumber(result.glucoseMmol ?? 0, 1)} mmol/L
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        result.severity === 'severe'
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : result.severity === 'moderate'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                      }`}
                    >
                      {result.severity === 'severe' ? (
                        <HeartPulse className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      {result.severity === 'severe'
                        ? 'Cấp cứu tối khẩn'
                        : result.severity === 'moderate'
                          ? 'Trung bình'
                          : result.severity === 'mild'
                            ? 'Nhẹ'
                            : '≤ 5,0 mmol/L'}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* PILLAR 1: CALCIUM */}
                    <div
                      className={`rounded-xl border-2 p-3.5 ${
                        result.calciumPlan.isIndicated
                          ? result.calciumPlan.tlsCautionHoldIfNoThreateningEcg
                            ? 'border-amber-400 bg-amber-50/60 dark:border-amber-700 dark:bg-amber-950/30'
                            : 'border-red-400 bg-red-50/70 dark:border-red-700 dark:bg-red-950/35'
                          : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[11px] font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                          Trụ cột 1 · Ổn định màng cơ tim (1–3 phút)
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                            result.calciumPlan.isIndicated
                              ? result.calciumPlan.tlsCautionHoldIfNoThreateningEcg
                                ? 'bg-amber-200 text-amber-950 dark:bg-amber-900 dark:text-amber-200'
                                : 'bg-red-600 text-white'
                              : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {result.calciumPlan.isIndicated
                            ? result.calciumPlan.tlsCautionHoldIfNoThreateningEcg
                              ? 'Hạn chế (TLS)'
                              : 'Bắt buộc ngay'
                            : 'Chưa bắt buộc'}
                        </span>
                      </div>

                      {result.calciumPlan.isIndicated ? (
                        <div className="mt-2 space-y-1 text-xs">
                          <p className="text-sm font-extrabold text-slate-900 dark:text-slate-50">
                            {result.calciumPlan.agentName}
                          </p>
                          <p className="num-tabular font-semibold text-slate-800 dark:text-slate-200">
                            {result.calciumPlan.doseText}
                          </p>
                          <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                            {result.calciumPlan.repeatText} {result.calciumPlan.routeNote}
                          </p>
                        </div>
                      ) : (
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                          K⁺ &lt; 6,5 mmol/L và chưa có biến đổi ECG → Chưa bắt buộc tiêm Calci; theo dõi ECG sát.
                        </p>
                      )}
                    </div>

                    {/* PILLAR 2: INSULIN + GLUCOSE + SALBUTAMOL (+ NaHCO3) */}
                    <div className="rounded-xl border-2 border-teal-500/70 bg-teal-50/50 p-3.5 dark:border-teal-600/70 dark:bg-teal-950/25">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[11px] font-extrabold tracking-wide text-teal-900 uppercase dark:text-teal-200">
                          Trụ cột 2 · Đẩy K⁺ vào tế bào (15–30 phút)
                        </span>
                        <span className="num-tabular rounded-md bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                          Giảm 0,5–1,2 mmol/L
                        </span>
                      </div>

                      {/* Hero Insulin + Glucose Metrics */}
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="rounded-lg bg-white/95 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-bold text-slate-500 uppercase">
                            Regular Insulin (TM)
                          </span>
                          <div className="num-tabular mt-0.5 flex items-baseline gap-1.5">
                            <span
                              className={`text-2xl font-extrabold ${
                                result.insulinGlucosePlan.isReducedDose
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-teal-800 dark:text-teal-300'
                              }`}
                            >
                              {result.insulinGlucosePlan.insulinDoseUnits}
                            </span>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                              UI tĩnh mạch
                            </span>
                          </div>
                          <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                            {result.insulinGlucosePlan.isReducedDose
                              ? `Giảm liều (0,1 UI/kg ≈ ${formatViNumber(result.insulinGlucosePlan.weightBasedUnits, 1)} UI)`
                              : 'Liều chuẩn người lớn'}
                          </span>
                        </div>

                        <div className="rounded-lg bg-white/95 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-bold text-slate-500 uppercase">
                            Glucose đi kèm (theo đường huyết)
                          </span>
                          <p className="num-tabular mt-0.5 text-xs font-extrabold text-slate-900 dark:text-slate-100">
                            {result.insulinGlucosePlan.glucoseBand === 'low_lt_7'
                              ? 'Bolus 25 g + Duy trì 25 g / 5h'
                              : result.insulinGlucosePlan.glucoseBand === 'mid_7_to_13_9'
                                ? 'Truyền 25 g Glucose (15–30p)'
                                : 'Không cần truyền thêm Glucose'}
                          </p>
                          <span className="num-tabular mt-0.5 block text-[10px] text-teal-700 dark:text-teal-400">
                            {result.insulinGlucosePlan.vietnamBottleOrder}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                        <p>
                          <strong>• Bổ trợ β2:</strong> {result.salbutamolNote}
                        </p>
                        {result.bicarbonateNote && (
                          <p className="rounded-lg bg-indigo-100/80 px-2.5 py-1.5 font-bold text-indigo-950 dark:bg-indigo-950/60 dark:text-indigo-200">
                            • {result.bicarbonateNote} (KHÔNG truyền cùng dây với Calci!)
                          </p>
                        )}
                      </div>
                    </div>

                    {/* PILLAR 3: ELIMINATION & DIALYSIS */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                          <Droplets className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                          Trụ cột 3 · Đào thải K⁺ ra khỏi cơ thể
                        </span>
                        {result.eliminationPlan.dialysisUrgent && (
                          <span className="rounded-md bg-red-600 px-2 py-0.5 text-[10px] font-extrabold text-white uppercase">
                            Hội chẩn lọc máu sớm
                          </span>
                        )}
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <li>
                          <strong>• Lợi tiểu quai:</strong> {result.eliminationPlan.furosemideNote}
                        </li>
                        <li>
                          <strong>• Thuốc gắn K⁺:</strong> {result.eliminationPlan.binderRecommendation}
                        </li>
                        {result.eliminationPlan.dialysisUrgent && (
                          <li className="rounded-lg border border-red-300 bg-red-50/90 p-2 font-semibold text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">
                            <strong>Lọc máu cấp cứu:</strong>{' '}
                            {result.eliminationPlan.dialysisReasons.join('; ')}.{' '}
                            {result.eliminationPlan.preferredDialysisModality}
                          </li>
                        )}
                      </ul>
                    </div>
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
                          Đã sao chép y lệnh!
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
                      onClick={() => onNavigateTab('pillars')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                    >
                      <Syringe className="h-3.5 w-3.5" />
                      Chi tiết 3 trụ cột
                    </button>
                  </div>
                </div>
              )}

            {/* MANDATORY BLUE MONITORING SCHEDULE (ALERT 6) */}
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

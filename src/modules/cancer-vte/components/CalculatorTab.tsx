import { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Ban,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FlaskConical,
  HeartPulse,
  Info,
  Lock,
  Pill,
  RotateCcw,
  ShieldAlert,
  Syringe,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { buildCancerVteSummaryText } from '../calculations';
import {
  CANCER_SITE_OPTIONS,
  PROPHYLAXIS_SUBTYPE_OPTIONS,
  TREATMENT_SUBTYPE_OPTIONS,
} from '../constants';
import type {
  CancerSiteCategory,
  CancerVteCalculationResult,
  CancerVteFormState,
  LiverFunctionStatus,
} from '../types';

export type CancerVteTabId =
  | 'calculator'
  | 'scores'
  | 'reversal'
  | 'safety'
  | 'quiz';

interface CalculatorTabProps {
  form: CancerVteFormState;
  result: CancerVteCalculationResult;
  onChange: (
    updater: (prev: CancerVteFormState) => CancerVteFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: CancerVteTabId) => void;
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
    const el = document.getElementById(`vte-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button, select');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildCancerVteSummaryText(form, result);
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

  const criticalAlerts = result.alerts.filter((a) => a.severity === 'critical');
  const warnAndInfoAlerts = result.alerts.filter((a) => a.severity !== 'critical');

  const verdictSurfaceClass =
    result.verdictTone === 'red'
      ? 'border-red-500 bg-red-50/85 dark:border-red-600 dark:bg-red-950/50'
      : result.verdictTone === 'rose'
        ? 'border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40'
        : result.verdictTone === 'amber'
          ? 'border-amber-400 bg-amber-50/75 dark:border-amber-700 dark:bg-amber-950/40'
          : result.verdictTone === 'teal'
            ? 'border-teal-500 bg-teal-50/75 dark:border-teal-600 dark:bg-teal-950/40'
            : 'border-emerald-500 bg-emerald-50/75 dark:border-emerald-600 dark:bg-emerald-950/40';

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: MODE SELECTOR + MINIMAL INPUTS + 5 SAFETY TOGGLES */}
      <section className="space-y-4 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
            <div className="min-w-0">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                <Calculator className="h-4.5 w-4.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <span className="truncate">Đánh giá VTE Ung thư &amp; Chọn thuốc</span>
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Đã nhập{' '}
                <span className="num-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{result.requiredCountTotal}
                </span>{' '}
                thông số bắt buộc · NCCN 1.2026 &amp; ESMO/ASCO/BYT
              </p>
            </div>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 active:scale-[0.98] dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950/80"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ca mới
            </button>
          </div>

          {/* MODE SELECTOR (MODE A: TREATMENT vs MODE B: PROPHYLAXIS) */}
          <div className="mb-4 space-y-2.5">
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900/70">
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({ ...prev, mode: 'treatment' }))
                }
                className={`rounded-lg px-3 py-2 text-xs font-extrabold transition ${
                  form.mode === 'treatment'
                    ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Chế độ A — Điều trị VTE cấp
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    mode: 'prophylaxis',
                    hemodynamicInstability: false,
                  }))
                }
                className={`rounded-lg px-3 py-2 text-xs font-extrabold transition ${
                  form.mode === 'prophylaxis'
                    ? 'bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Chế độ B — Dự phòng VTE
              </button>
            </div>

            {/* Sub-context pills */}
            {form.mode === 'treatment' ? (
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {TREATMENT_SUBTYPE_OPTIONS.map((opt) => {
                  const active = form.treatmentSubtype === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          treatmentSubtype: opt.id,
                          hasCentralCatheter:
                            opt.id === 'crt' ? true : prev.hasCentralCatheter,
                          recurrenceRisk:
                            opt.id === 'dvt_distal' ? 'low' : prev.recurrenceRisk,
                        }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-50/90 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/45 dark:ring-teal-400'
                          : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900/40'
                      }`}
                    >
                      <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                        {opt.label}
                      </span>
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                {PROPHYLAXIS_SUBTYPE_OPTIONS.map((opt) => {
                  const active = form.prophylaxisSubtype === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, prophylaxisSubtype: opt.id }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-50/90 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/45 dark:ring-teal-400'
                          : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900/40'
                      }`}
                    >
                      <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                        {opt.label}
                      </span>
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* SECTION 1: REQUIRED CLINICAL & LAB INPUTS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Thông số bắt buộc
              </span>
              {result.bmi !== null && (
                <span
                  className={`num-tabular rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                    result.bmi >= 40
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : result.bmi >= 35
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                  }`}
                >
                  BMI = {formatViNumber(result.bmi, 1)} kg/m²
                  {result.bmi >= 40
                    ? ' (≥ 40: chỉnh 0,8 mg/kg)'
                    : result.bmi >= 35
                      ? ' (+1 Khorana)'
                      : ''}
                </span>
              )}
            </div>

            {/* Row 1: Weight & Height */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div id="vte-field-weightKg">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="input-vte-weight"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.weightKg !== null && result.weightKg < 50 && (
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      &lt; 50 kg (thận trọng DOAC)
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-vte-weight"
                    type="text"
                    inputMode="decimal"
                    value={form.weightKg}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, weightKg: e.target.value }))
                    }
                    placeholder="Ví dụ: 60"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-11 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('weightKg')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    kg
                  </span>
                </div>
              </div>

              <div id="vte-field-heightCm">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="input-vte-height"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Chiều cao <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-400">Tự tính BMI</span>
                </div>
                <div className="relative">
                  <input
                    id="input-vte-height"
                    type="text"
                    inputMode="decimal"
                    value={form.heightCm}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, heightCm: e.target.value }))
                    }
                    placeholder="Ví dụ: 165"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-11 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('heightCm')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    cm
                  </span>
                </div>
              </div>
            </div>

            {/* Row 2: CrCl & Platelets */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div id="vte-field-crClMlMin">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="input-vte-crcl"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Chức năng thận CrCl <span className="text-rose-500">*</span>
                  </label>
                  {result.crCl !== null && result.crCl < 30 && (
                    <span className="text-[10px] font-bold text-red-600 dark:text-red-400">
                      &lt; 30: Khóa DOAC
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-vte-crcl"
                    type="text"
                    inputMode="decimal"
                    value={form.crClMlMin}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, crClMlMin: e.target.value }))
                    }
                    placeholder="Ví dụ: 68 (Cockcroft-Gault)"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('crClMlMin')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[11px] font-medium text-slate-400">
                    mL/phút
                  </span>
                </div>
              </div>

              <div id="vte-field-plateletsGL">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="input-vte-plt"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Tiểu cầu (PLT) <span className="text-rose-500">*</span>
                  </label>
                  {result.platelets !== null && (
                    <span
                      className={`text-[10px] font-bold ${
                        result.platelets < 25
                          ? 'text-red-600 dark:text-red-400'
                          : result.platelets < 50
                            ? 'text-amber-600 dark:text-amber-400'
                            : result.platelets >= 350
                              ? 'text-sky-600 dark:text-sky-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {result.platelets < 25
                        ? '< 25: Tạm ngừng'
                        : result.platelets < 50
                          ? '25–50: Quy tắc 50/25'
                          : result.platelets >= 350
                            ? '≥ 350 (+1 Khorana)'
                            : 'Đủ ngưỡng'}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-vte-plt"
                    type="text"
                    inputMode="decimal"
                    value={form.plateletsGL}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        plateletsGL: e.target.value,
                      }))
                    }
                    placeholder="Ví dụ: 180"
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-12 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('plateletsGL')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    G/L
                  </span>
                </div>
              </div>
            </div>

            {/* Conditional Recurrence Risk selector when Mode A + PLT 25–49 G/L */}
            {form.mode === 'treatment' &&
              result.platelets !== null &&
              result.platelets >= 25 &&
              result.platelets < 50 && (
                <div className="rounded-xl border-2 border-amber-400 bg-amber-50/70 p-3 dark:border-amber-700 dark:bg-amber-950/35">
                  <p className="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                    Quy tắc 50/25 G/L (NCCN VTE-F) — Chọn nguy cơ tái phát VTE:
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, recurrenceRisk: 'high' }))
                      }
                      className={`rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                        form.recurrenceRisk === 'high'
                          ? 'border-red-600 bg-red-600 font-bold text-white'
                          : 'border-amber-300 bg-white text-slate-800 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      Nguy cơ CAO (DVT gần / PE &lt; 1 tháng)
                      <span className="block text-[10px] opacity-85">
                        → Liều đủ + Truyền TC giữ ≥ 50 G/L
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, recurrenceRisk: 'low' }))
                      }
                      className={`rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                        form.recurrenceRisk === 'low'
                          ? 'border-teal-700 bg-teal-700 font-bold text-white'
                          : 'border-amber-300 bg-white text-slate-800 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      Nguy cơ THẤP (&gt; 1 tháng, DVT xa / CRT)
                      <span className="block text-[10px] opacity-85">
                        → Giảm 50% Enoxaparin (0,5 mg/kg × 2)
                      </span>
                    </button>
                  </div>
                </div>
              )}

            {/* Cancer Site Selector */}
            <div
              id="vte-field-cancerSite"
              className={`rounded-xl border p-3 transition ${
                missingKeySet.has('cancerSite')
                  ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Vị trí &amp; Bối cảnh Ung thư <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('cancerSite') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {CANCER_SITE_OPTIONS.map((opt) => {
                  const active = form.cancerSite === opt.id;
                  const badgeCls =
                    opt.badgeTone === 'rose'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : opt.badgeTone === 'amber'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : opt.badgeTone === 'purple'
                          ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                          : opt.badgeTone === 'sky'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          cancerSite: opt.id as CancerSiteCategory,
                        }))
                      }
                      className={`flex flex-col items-start gap-1 rounded-xl border px-2.5 py-2 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-50/90 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/45 dark:ring-teal-400'
                          : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 hover:bg-white dark:border-slate-800 dark:bg-slate-900/50'
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {opt.label}
                      </span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${badgeCls}`}
                      >
                        {opt.shortBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Liver Function Selector */}
            <div
              id="vte-field-liverFunction"
              className={`rounded-xl border p-3 transition ${
                missingKeySet.has('liverFunction')
                  ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Chức năng gan <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('liverFunction') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'normal',
                      label: 'Bình thường / Suy gan nhẹ (Child-Pugh A)',
                    },
                    {
                      id: 'impaired',
                      label: 'Child-Pugh B/C hoặc AST/ALT > 3× ULN',
                    },
                  ] as { id: LiverFunctionStatus; label: string }[]
                ).map((opt) => {
                  const active = form.liverFunction === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, liverFunction: opt.id }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                        active
                          ? opt.id === 'impaired'
                            ? 'border-red-500 bg-red-50 text-red-900 ring-1 ring-red-500 dark:border-red-500 dark:bg-red-950/50 dark:text-red-100'
                            : 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-100'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contextual modifiers for Mode B (Outpatient Khorana labs / Abdominal-Pelvic Surgery) */}
            {form.mode === 'prophylaxis' &&
              form.prophylaxisSubtype === 'outpatient_chemo' && (
                <div className="rounded-xl border border-sky-200 bg-sky-50/55 p-3 dark:border-sky-900/70 dark:bg-sky-950/30">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-950 dark:text-sky-200">
                      Tiêu chí bổ sung tính nhanh điểm Khorana:
                    </span>
                    {result.khoranaQuickScore !== null && (
                      <span className="num-tabular rounded-full bg-sky-700 px-2 py-0.5 text-[10px] font-extrabold text-white dark:bg-sky-400 dark:text-slate-950">
                        Khorana = {result.khoranaQuickScore} điểm
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-sky-200/80 bg-white/90 px-2.5 py-2 text-xs dark:border-sky-900 dark:bg-slate-900/70">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Bạch cầu trước hóa trị &gt; 11 G/L (+1)
                      </span>
                      <input
                        type="checkbox"
                        checked={form.wbcOver11}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            wbcOver11: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 cursor-pointer accent-sky-600"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-sky-200/80 bg-white/90 px-2.5 py-2 text-xs dark:border-sky-900 dark:bg-slate-900/70">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Hb &lt; 10 g/dL hoặc đang dùng ESA (+1)
                      </span>
                      <input
                        type="checkbox"
                        checked={form.hbUnder10OrEsa}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            hbUnder10OrEsa: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 cursor-pointer accent-sky-600"
                      />
                    </label>
                  </div>
                </div>
              )}

            {form.mode === 'prophylaxis' &&
              form.prophylaxisSubtype === 'major_surgery' && (
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/50 p-3 text-xs dark:border-teal-900/70 dark:bg-teal-950/30">
                  <div>
                    <span className="block font-bold text-teal-950 dark:text-teal-200">
                      Phẫu thuật ung thư vùng bụng–chậu nguy cơ cao?
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Bật → Kéo dài thời gian dự phòng sau mổ lên <strong>4 tuần (28 ngày)</strong>.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.abdominalPelvicSurgery}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        abdominalPelvicSurgery: e.target.checked,
                      }))
                    }
                    className="h-4.5 w-4.5 shrink-0 cursor-pointer accent-teal-600"
                  />
                </label>
              )}
          </div>

          {/* SECTION 2: 5 MANDATORY QUICK CLINICAL SAFETY TOGGLES */}
          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn nhanh (Cấp cứu, Chống chỉ định &amp; HIT)
            </span>

            {form.mode === 'treatment' && (
              <label
                className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition ${
                  form.hemodynamicInstability
                    ? 'border-red-500 bg-red-50/85 dark:border-red-700 dark:bg-red-950/45'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <HeartPulse
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.hemodynamicInstability
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Huyết động không ổn định (PE nguy cơ cao)?
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      HATT &lt; 90 mmHg ≥ 15 phút / sốc tắc nghẽn → Bật cấp cứu <strong>UFH TM + Tiêu sợi huyết (rt-PA)</strong>.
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
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer accent-red-600"
                />
              </label>
            )}

            <label
              className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition ${
                form.absoluteContraindication
                  ? 'border-red-500 bg-red-50/85 dark:border-red-700 dark:bg-red-950/45'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <Ban
                  className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                    form.absoluteContraindication
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-400'
                  }`}
                />
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                    Chống chỉ định tuyệt đối chống đông
                  </span>
                  <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                    Chảy máu nặng đang hoạt động, xuất huyết nội sọ, đang lưu catheter trục thần kinh → Chuyển <strong>IPC / Lưới lọc IVC</strong>.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.absoluteContraindication}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    absoluteContraindication: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer accent-red-600"
              />
            </label>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                  form.strongCypPgpOrAps
                    ? 'border-amber-400 bg-amber-50/75 dark:border-amber-700 dark:bg-amber-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                    Tương tác mạnh CYP3A4/P-gp hoặc APS
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                    Khóa DOAC → LMWH (hoặc Warfarin cho APS)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.strongCypPgpOrAps}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      strongCypPgpOrAps: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-amber-600"
                />
              </label>

              <label
                className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                  form.suspectedHit
                    ? 'border-red-500 bg-red-50/85 dark:border-red-700 dark:bg-red-950/45'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                    Tiền sử hoặc nghi ngờ HIT
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                    Khóa toàn bộ UFH/LMWH · Mở nhanh 4T Score
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.suspectedHit}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      suspectedHit: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-red-600"
                />
              </label>

              <label
                className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                  form.hasCentralCatheter
                    ? 'border-teal-400 bg-teal-50/70 dark:border-teal-700 dark:bg-teal-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                    Đang lưu Catheter TM trung tâm (CVAD)
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                    Bật quy tắc CRT (giữ catheter nếu hoạt động tốt)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.hasCentralCatheter}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      hasCentralCatheter: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-teal-600"
                />
              </label>

              <label
                className={`flex cursor-pointer items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                  form.gastricResectionOrVomiting
                    ? 'border-amber-400 bg-amber-50/75 dark:border-amber-700 dark:bg-amber-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                    Sau cắt dạ dày / Nôn nhiều
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                    Giảm hấp thu đường uống → Ưu tiên LMWH
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={form.gastricResectionOrVomiting}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      gastricResectionOrVomiting: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-amber-600"
                />
              </label>
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh (60 kg · 165 cm · CrCl 68 · PLT 180 · U dạ dày):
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

      {/* RIGHT COLUMN: HERO DECISION & DOSING FIRST, THEN CONTEXTUAL ALERTS */}
      <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
        {!result.isReady ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/90 p-5 shadow-xs dark:border-slate-700 dark:bg-[#111827]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Nhập thông số để chọn chống đông &amp; tính liều an toàn
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  App tự động tính BMI, sàng lọc chống chỉ định DOAC/Heparin theo vị trí u, CrCl, tiểu cầu (quy tắc 50/25) và tính liều chính xác theo cân nặng.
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
              <p className="font-bold">3 mốc quyết định cốt lõi (NCCN 1.2026):</p>
              <ul className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>• <strong>U GI/GU chưa cắt, CrCl &lt; 30, suy gan, PLT &lt; 50:</strong> Khóa DOAC → LMWH / UFH.</li>
                <li>• <strong>Quy tắc tiểu cầu 50 / 25 G/L:</strong> 25–50 giảm nửa liều hoặc truyền TC; &lt; 25 tạm ngừng.</li>
                <li>• <strong>Chẩn đoán:</strong> Không dùng D-dimer để loại trừ VTE ở BN ung thư.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {/* HERO PRIMARY RECOMMENDATION & EXACT DOSING CARD (ALWAYS VISIBLE FIRST!) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className={`rounded-xl border-2 p-3.5 ${verdictSurfaceClass}`}>
                <div className="flex items-start gap-2.5">
                  {result.verdictTone === 'red' || result.verdictTone === 'rose' ? (
                    <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  ) : result.verdictTone === 'amber' ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-extrabold tracking-wide uppercase opacity-90">
                      {result.verdictBadge}
                    </span>
                    <p className="num-tabular mt-1 text-sm font-extrabold text-slate-900 sm:text-base dark:text-slate-50">
                      {result.primaryRecommendation}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {result.primaryRegimenTitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weight-calculated Dose Metrics Strip */}
              {(result.enoxaparinDoseMg !== null || result.ufhBolusIu !== null) && (
                <div className="num-tabular mt-3 grid grid-cols-2 gap-2 text-xs">
                  {result.enoxaparinDoseMg !== null && (
                    <div className="col-span-2 rounded-xl border border-teal-200 bg-teal-50/55 p-3 dark:border-teal-900/70 dark:bg-teal-950/30">
                      <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-teal-900 uppercase dark:text-teal-300">
                        <Syringe className="h-3.5 w-3.5" />
                        Liều Enoxaparin tính theo cân nặng ({formatViNumber(result.weightKg ?? 0, 1)} kg · BMI {formatViNumber(result.bmi ?? 0, 1)})
                      </span>
                      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                        <strong className="text-base font-extrabold text-slate-900 dark:text-slate-50">
                          Ống {result.enoxaparinRoundedMg} mg TDD {result.enoxaparinIntervalLabel}
                        </strong>
                        <span className="text-[11px] font-semibold text-teal-800 dark:text-teal-300">
                          (Chính xác: {formatViNumber(result.enoxaparinDoseMg, 1)} mg)
                        </span>
                      </div>
                    </div>
                  )}

                  {result.ufhBolusIu !== null && result.ufhInfusionIuPerHr !== null && (
                    <>
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                        <span className="block text-[10px] font-bold text-amber-800 uppercase dark:text-amber-300">
                          UFH Bolus (80 IU/kg)
                        </span>
                        <strong className="mt-0.5 block text-sm font-extrabold text-slate-900 dark:text-slate-50">
                          {formatViNumber(result.ufhBolusIu, 0)} IU
                        </strong>
                      </div>
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/30">
                        <span className="block text-[10px] font-bold text-amber-800 uppercase dark:text-amber-300">
                          UFH Truyền (18 IU/kg/h)
                        </span>
                        <strong className="mt-0.5 block text-sm font-extrabold text-slate-900 dark:text-slate-50">
                          {formatViNumber(result.ufhInfusionIuPerHr, 0)} IU/giờ
                        </strong>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Detailed Regimen Steps */}
              <div className="mt-3 space-y-1.5">
                {result.primaryRegimenDetails.map((detail) => (
                  <div
                    key={detail}
                    className="num-tabular flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2 text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
                  >
                    <Pill className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {result.alternativeRegimenText && (
                <div className="num-tabular mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Phương án thay thế:
                  </strong>{' '}
                  {result.alternativeRegimenText}
                </div>
              )}

              {result.durationText && (
                <div className="num-tabular mt-3 rounded-xl border border-sky-200/80 bg-sky-50/55 p-3 text-xs leading-relaxed text-sky-950 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-100">
                  <strong>Thời gian điều trị / dự phòng:</strong> {result.durationText}
                </div>
              )}

              {/* Action Buttons */}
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
                      Sao chép tóm tắt xử trí
                    </>
                  )}
                </button>

                {form.suspectedHit ? (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('scores')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300"
                  >
                    <Activity className="h-3.5 w-3.5" />
                    Tính 4T Score
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('reversal')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Hóa giải / Ngừng mổ
                  </button>
                )}
              </div>
            </div>

            {/* CRITICAL ALERTS (Border-l-4 clean clinical cards right below hero result) */}
            {criticalAlerts.length > 0 && (
              <div className="space-y-2" role="alert">
                {criticalAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-xl border border-red-200 border-l-4 border-l-red-600 bg-red-50/90 p-3 text-red-950 shadow-2xs dark:border-red-900 dark:border-l-red-500 dark:bg-red-950/55 dark:text-red-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertOctagon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-600 dark:text-red-400" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold uppercase">{alert.title}</p>
                        <p className="mt-1 text-xs leading-relaxed font-medium">
                          {alert.message}
                        </p>
                        {alert.detail && (
                          <p className="mt-1 text-[11px] leading-relaxed opacity-85">
                            {alert.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* WARNING & INFO ALERTS */}
            {warnAndInfoAlerts.length > 0 && (
              <div className="space-y-2">
                {warnAndInfoAlerts.map((alert) => {
                  const isWarn = alert.severity === 'warning';
                  return (
                    <div
                      key={alert.id}
                      className={`rounded-xl border border-l-4 p-3 text-xs ${
                        isWarn
                          ? 'border-amber-200 border-l-amber-500 bg-amber-50/85 text-amber-950 dark:border-amber-900/70 dark:border-l-amber-400 dark:bg-amber-950/40 dark:text-amber-100'
                          : 'border-sky-200 border-l-sky-500 bg-sky-50/85 text-sky-950 dark:border-sky-900/70 dark:border-l-sky-400 dark:bg-sky-950/35 dark:text-sky-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isWarn ? (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-bold">{alert.title}</p>
                          <p className="mt-0.5 leading-relaxed opacity-90">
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
                  );
                })}
              </div>
            )}

            {/* Quick Link to 5 Interactive Scores */}
            <button
              type="button"
              onClick={() => onNavigateTab('scores')}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-bold text-slate-700 transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-teal-500 dark:hover:text-teal-300"
            >
              <span className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                Mở 5 thang điểm tương tác (Khorana · Padua · IMPROVE · sPESI · 4T)
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

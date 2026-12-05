import { useState } from 'react';
import {
  Activity,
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
  FlaskConical,
  HeartPulse,
  Info,
  Lock,
  Pill,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Syringe,
  Zap,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { buildHypokalemiaSummaryText } from '../calculations';
import type {
  HypokalemiaCalculationResult,
  HypokalemiaFormState,
  IvAccessType,
  PotassiumRoute,
} from '../types';

interface CalculatorTabProps {
  form: HypokalemiaFormState;
  result: HypokalemiaCalculationResult;
  onChange: (updater: (prev: HypokalemiaFormState) => HypokalemiaFormState) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: 'calculator' | 'protocols' | 'ecg_mg' | 'etiology') => void;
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
  const [showLabModifiers, setShowLabModifiers] = useState(false);
  const [showIvCustom, setShowIvCustom] = useState(false);

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount =
    result.requiredCountTotal - result.missingFields.length;

  const effectiveLabsOpen =
    showLabModifiers ||
    form.serumMg.trim() !== '' ||
    form.arterialPh.trim() !== '';

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`hypok-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildHypokalemiaSummaryText(form, result);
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

  // Alert 1 is already displayed prominently at the module header, so in the right column we show all other active alerts cleanly
  const activeAlerts = result.alerts.filter((a) => a.id !== 'no_iv_push');
  const criticalAndWarnAlerts = activeAlerts.filter((a) => a.severity !== 'info');
  const infoAlerts = activeAlerts.filter((a) => a.severity === 'info');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: INPUT FORM */}
      <section className="space-y-4 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          {/* Form Header */}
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

          {/* Emergency ECG / Severe Symptoms Quick Toggle */}
          <div
            className={`mb-4 rounded-xl border p-3.5 transition ${
              form.severeEcgOrSymptoms
                ? 'border-red-400 bg-red-50/90 dark:border-red-700 dark:bg-red-950/50'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
            }`}
          >
            <label className="flex cursor-pointer items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    form.severeEcgOrSymptoms
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <div>
                  <span
                    className={`block text-sm font-bold ${
                      form.severeEcgOrSymptoms
                        ? 'text-red-800 dark:text-red-200'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Biến đổi ECG nặng / Triệu chứng nặng?
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    Sóng U rõ, QT kéo dài, loạn nhịp thất / xoắn đỉnh, yếu liệt cơ, tiêu cơ vân → Bắt buộc Monitor ECG liên tục &amp; truyền TM tích cực
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={form.severeEcgOrSymptoms}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    severeEcgOrSymptoms: e.target.checked,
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
                Hỗ trợ nhập dấu phẩy (,) hoặc chấm (.)
              </span>
            </div>

            {/* Row 1: Current K+ & Target K+ */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Current K+ */}
              <div id="hypok-field-currentK">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hypok-currentK"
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
                    id="input-hypok-currentK"
                    type="text"
                    inputMode="decimal"
                    value={form.currentK}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, currentK: e.target.value }))
                    }
                    placeholder="Ví dụ: 2,8"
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
                      result.severity === 'emergency' || result.severity === 'severe'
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

              {/* Target K+ */}
              <div id="hypok-field-targetK">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hypok-targetK"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    K⁺ máu mục tiêu <span className="text-rose-500">*</span>
                  </label>
                  {result.deltaK !== null && (
                    <span
                      className={`num-tabular rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                        result.deltaK <= 0
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                          : 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300'
                      }`}
                    >
                      ΔK⁺ = {result.deltaK > 0 ? '+' : ''}
                      {formatViNumber(result.deltaK, 1)} mmol/L
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hypok-targetK"
                    type="text"
                    inputMode="decimal"
                    value={form.targetK}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, targetK: e.target.value }))
                    }
                    placeholder={form.cardiacOrQtcRisk ? 'Gợi ý: 4,0' : 'Gợi ý: 3,5'}
                    className={`num-tabular w-full rounded-xl border bg-white py-2.5 pr-16 pl-3.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('targetK')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                    mmol/L
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-medium text-slate-400">Chọn nhanh:</span>
                  {[
                    { val: '3,5', label: '3,5 (Chuẩn)', highlight: !form.cardiacOrQtcRisk },
                    { val: '4,0', label: '4,0 (Tim mạch / QTc)', highlight: form.cardiacOrQtcRisk },
                  ].map((chip) => (
                    <button
                      key={chip.val}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, targetK: chip.val }))
                      }
                      className={`num-tabular rounded-md border px-2 py-0.5 text-[11px] font-semibold transition ${
                        form.targetK.trim().replace('.', ',') === chip.val
                          ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                          : chip.highlight
                            ? 'border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Weight & Route */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Weight */}
              <div id="hypok-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="input-hypok-weightKg"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.icuMaxDailyMinMmol !== null && result.icuMaxDailyMaxMmol !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      Trần ICU: {result.icuMaxDailyMinMmol}–{result.icuMaxDailyMaxMmol} mmol/24h
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hypok-weightKg"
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

              {/* Available Route */}
              <div
                id="hypok-field-route"
                className={`rounded-xl border p-3 transition ${
                  missingKeySet.has('route')
                    ? 'border-amber-300/90 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Đường dùng khả dụng <span className="text-rose-500">*</span>
                  </label>
                  {missingKeySet.has('route') && (
                    <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Chưa chọn
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'oral', label: 'Uống được' },
                      { id: 'iv', label: 'Không uống (IV)' },
                    ] as { id: PotassiumRoute; label: string }[]
                  ).map((opt) => {
                    const active = form.route === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChange((prev) => ({ ...prev, route: opt.id }))}
                        className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Row 3: IV Access Type */}
            <div
              id="hypok-field-ivAccess"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('ivAccess')
                  ? 'border-amber-300 bg-amber-50/40 dark:border-amber-800/70 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Đường truyền tĩnh mạch{' '}
                  {result.ivAccessRequired ? (
                    <span className="text-rose-500">*</span>
                  ) : (
                    <span className="font-normal text-slate-400">(tùy chọn nếu chỉ bù uống)</span>
                  )}
                </label>
                {missingKeySet.has('ivAccess') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Bắt buộc khi truyền IV / Hạ K⁺ nặng
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    {
                      id: 'peripheral',
                      label: 'Ngoại biên',
                      limits: '≤ 40 mmol/L · ≤ 10 mmol/giờ',
                    },
                    {
                      id: 'central',
                      label: 'TM Trung tâm (CVC / Port-a-cath)',
                      limits: '40–100 mmol/L · 10–20 mmol/giờ',
                    },
                  ] as { id: IvAccessType; label: string; limits: string }[]
                ).map((opt) => {
                  const active = form.ivAccess === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          ivAccess:
                            !result.ivAccessRequired && prev.ivAccess === opt.id
                              ? null
                              : opt.id,
                          // Clear custom bag/hours when switching access so safe defaults recalculate cleanly
                          customDiluentVolumeMl: '',
                          customInfusionHours: '',
                        }))
                      }
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-50/80 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/40 dark:ring-teal-400'
                          : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-teal-500'
                      }`}
                    >
                      <span
                        className={`text-xs font-bold ${
                          active
                            ? 'text-teal-900 dark:text-teal-200'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.limits}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION 2: QUICK CLINICAL OPTIONS */}
          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn lâm sàng nhanh (Phân tầng nguy cơ)
            </span>

            {/* Cardiac / Digoxin / QTc drugs */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.cardiacOrQtcRisk
                  ? 'border-indigo-300 bg-indigo-50/70 dark:border-indigo-800 dark:bg-indigo-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <HeartPulse
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.cardiacOrQtcRisk
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Nguy cơ tim mạch / Digoxin / Thuốc ung thư kéo dài QTc
                    </span>
                    <span className="block text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      Ribociclib, arsenic trioxide, TKI, ondansetron liều cao → Nâng ngưỡng xử trí tích cực (&lt; 3,0) và mục tiêu <strong>≥ 4,0 mmol/L</strong>.
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.cardiacOrQtcRisk}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      cardiacOrQtcRisk: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-indigo-600"
                />
              </label>
            </div>

            {/* Renal Impairment / Oliguria */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.renalImpairment
                  ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.renalImpairment
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Suy thận nặng / Thiểu niệu (eGFR &lt; 30 hoặc nước tiểu &lt; 0,5 mL/kg/giờ)
                    </span>
                    <span className="block text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      Tự động <strong>giảm 50% liều khởi đầu</strong>, khóa tốc độ ≤ 10 mmol/giờ, xét nghiệm K⁺ sau mỗi 20 mmol.
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.renalImpairment}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      renalImpairment: e.target.checked,
                      customBatchDoseMmol: '',
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-red-600"
                />
              </label>
            </div>

            {/* Nephrotoxic Mg-wasting drugs */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.nephrotoxicMgDrugs
                  ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Beaker
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.nephrotoxicMgDrugs
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Đang dùng Cisplatin / Cetuximab / Amphotericin B (nguy cơ hạ Mg²⁺)
                    </span>
                    <span className="block text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      Kích hoạt cảnh báo bắt buộc kiểm tra &amp; bù Magie song song để tránh hạ K⁺ kháng trị.
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.nephrotoxicMgDrugs}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      nephrotoxicMgDrugs: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-amber-600"
                />
              </label>
            </div>

            {/* Optional Labs: Mg2+ & Arterial pH */}
            <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
              <button
                type="button"
                onClick={() => setShowLabModifiers((v) => !v)}
                className="flex w-full items-center justify-between gap-2 p-3 text-left"
              >
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Mg²⁺ máu &amp; pH máu động mạch (tùy chọn)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {result.serumMg !== null && result.serumMg < 0.7 && (
                    <span className="rounded-md bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
                      Hạ Mg²⁺
                    </span>
                  )}
                  {effectiveLabsOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {effectiveLabsOpen && (
                <div className="space-y-3 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        Mg²⁺ máu (ngưỡng &lt; 0,7 mmol/L)
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          inputMode="decimal"
                          value={form.serumMg}
                          onChange={(e) =>
                            onChange((prev) => ({ ...prev, serumMg: e.target.value }))
                          }
                          placeholder="Ví dụ: 0,55"
                          className="num-tabular w-full rounded-lg border border-slate-200 bg-white py-2 pr-16 pl-3 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[11px] text-slate-400">
                          mmol/L
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        pH máu động mạch (chuẩn 7,40)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.arterialPh}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, arterialPh: e.target.value }))
                        }
                        placeholder="Ví dụ: 7,25 hoặc 7,52"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  {result.phNote && (
                    <div
                      className={`rounded-lg border p-2.5 text-xs leading-relaxed ${
                        result.phNote.direction === 'acidosis'
                          ? 'border-red-200 bg-red-50/80 text-red-900 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200'
                          : result.phNote.direction === 'alkalosis'
                            ? 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <strong>Hiệu chỉnh tham khảo theo pH (BYT):</strong> {result.phNote.summary}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh giao diện (ca chuẩn trong tài liệu nguồn):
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
                  Khu vực kết quả đang khóa an toàn để phòng tránh sai sót y lệnh KCl tại giường bệnh.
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
              <p className="font-bold">Quy tắc ước tính nhanh (BYT &amp; Quốc tế):</p>
              <ul className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>• Mỗi 10 mmol KCl nâng K⁺ máu trung bình ~+0,1 mmol/L</li>
                <li>• Đường ngoại biên: ≤ 40 mmol/L · tốc độ ≤ 10 mmol/giờ</li>
                <li>• 1 ống KCl 10% (10 mL = 1 g) = 13,6 mmol K⁺</li>
              </ul>
            </div>
          </div>
        ) : (
          /* UNLOCKED RESULTS PANEL */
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

            {/* MAIN CALCULATION CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                    <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    Ước tính liều bù Kali &amp; chia đợt an toàn
                  </h3>
                  <p className="num-tabular mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    K⁺ {formatViNumber(result.currentK ?? 0, 1)} →{' '}
                    {formatViNumber(result.targetK ?? 0, 1)} mmol/L
                    {form.renalImpairment ? ' · Đã giảm 50% (suy thận)' : ''}
                  </p>
                </div>

                {result.effectiveDeficitMmol !== null && result.effectiveDeficitMmol > 0 && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      result.ivPlan &&
                      (result.ivPlan.exceedsConcentrationLimit ||
                        result.ivPlan.exceedsRateLimit)
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {result.ivPlan &&
                    (result.ivPlan.exceedsConcentrationLimit ||
                      result.ivPlan.exceedsRateLimit) ? (
                      <>
                        <AlertOctagon className="h-3.5 w-3.5" />
                        Vượt giới hạn IV
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Chia {result.ivPlan?.totalBatches ?? result.estimatedBatches} đợt an toàn
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* HERO DEFICIT & BATCH SPLIT */}
              {result.effectiveDeficitMmol !== null && result.effectiveDeficitMmol > 0 ? (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border-2 border-teal-500/80 bg-teal-50/70 p-3.5 dark:border-teal-500/60 dark:bg-teal-950/35">
                      <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                        Tổng K⁺ ước tính cần bù
                      </span>
                      <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold tracking-tight text-teal-800 dark:text-teal-300">
                          {formatViNumber(result.effectiveDeficitMmol, 0)}
                        </span>
                        <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                          mmol
                        </span>
                      </div>
                      <p className="num-tabular mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {form.renalImpairment && result.rawDeficitMmol !== null
                          ? `Gốc ${formatViNumber(result.rawDeficitMmol, 0)} mmol → giảm 50%`
                          : `(${formatViNumber(result.deltaK ?? 0, 1)} × 100) · ≈ ${formatViNumber(result.totalAmpoulesKcl10 ?? 0, 1)} ống KCl 10%`}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-900/70">
                      <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                        Chia đợt (≤ {result.batchCapMmol} mmol/đợt)
                      </span>
                      <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                          {formatViNumber(
                            result.ivPlan?.batchDoseMmol ?? result.defaultBatchDoseMmol ?? 0,
                            0
                          )}
                        </span>
                        <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                          mmol / đợt
                        </span>
                      </div>
                      <p className="num-tabular mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        Chia <strong>{result.ivPlan?.totalBatches ?? result.estimatedBatches} đợt</strong> · XN lại K⁺ sau mỗi đợt
                      </p>
                    </div>
                  </div>

                  {/* IV MIXING & PUMP RATE SECTION (when IV access is selected) */}
                  {result.ivPlan && form.ivAccess && (
                    <div
                      className={`rounded-xl border-2 p-3.5 ${
                        result.ivPlan.exceedsConcentrationLimit ||
                        result.ivPlan.exceedsRateLimit
                          ? 'border-red-400 bg-red-50/60 dark:border-red-700 dark:bg-red-950/30'
                          : 'border-sky-300 bg-sky-50/50 dark:border-sky-800/80 dark:bg-sky-950/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 uppercase dark:text-slate-100">
                          <Syringe className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                          Pha dịch &amp; Tốc độ truyền 1 đợt IV (
                          {form.ivAccess === 'central' ? 'TM Trung tâm' : 'Ngoại biên'})
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowIvCustom((v) => !v)}
                          className="text-[11px] font-bold text-teal-700 underline hover:text-teal-800 dark:text-teal-400"
                        >
                          {showIvCustom ? 'Ẩn tùy chỉnh' : 'Tùy chỉnh chai / giờ'}
                        </button>
                      </div>

                      {/* Primary IV Pump Numbers */}
                      <div className="num-tabular mt-3 grid grid-cols-2 gap-2.5">
                        <div className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-semibold text-slate-500 uppercase">
                            Số ống KCl 10% (10 mL)
                          </span>
                          <span className="mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-50">
                            {formatViNumber(result.ivPlan.ampoulesKcl10, 1)} ống
                          </span>
                          <span className="block text-[10px] text-slate-400">
                            {formatViNumber(result.ivPlan.batchDoseMmol, 0)} mmol / 13,6
                          </span>
                        </div>

                        <div className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-semibold text-slate-500 uppercase">
                            Tốc độ máy truyền dịch
                          </span>
                          <span
                            className={`mt-0.5 block text-lg font-extrabold ${
                              result.ivPlan.exceedsRateLimit
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-teal-700 dark:text-teal-300'
                            }`}
                          >
                            {formatViNumber(result.ivPlan.pumpRateMlPerH, 0)} mL/giờ
                          </span>
                          <span
                            className={`block text-[10px] font-semibold ${
                              result.ivPlan.exceedsRateLimit
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            = {formatViNumber(result.ivPlan.actualRateMmolPerH, 1)} mmol/giờ (trần ≤{' '}
                            {result.ivPlan.hardMaxRateMmolPerH})
                          </span>
                        </div>

                        <div className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-semibold text-slate-500 uppercase">
                            Dung môi NaCl 0,9%
                          </span>
                          <span
                            className={`mt-0.5 block text-base font-extrabold ${
                              result.ivPlan.exceedsConcentrationLimit
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-slate-900 dark:text-slate-50'
                            }`}
                          >
                            {formatViNumber(result.ivPlan.usedDiluentMl, 0)} mL
                          </span>
                          <span
                            className={`block text-[10px] ${
                              result.ivPlan.exceedsConcentrationLimit
                                ? 'font-bold text-red-600 dark:text-red-400'
                                : 'text-slate-400'
                            }`}
                          >
                            Nồng độ: {formatViNumber(result.ivPlan.concentrationMmolPerL, 1)} mmol/L (tối thiểu{' '}
                            {formatViNumber(Math.ceil(result.ivPlan.minSafeDiluentMl), 0)} mL)
                          </span>
                        </div>

                        <div className="rounded-lg bg-white/90 p-2.5 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-semibold text-slate-500 uppercase">
                            Thời gian truyền đợt này
                          </span>
                          <span className="mt-0.5 block text-base font-extrabold text-slate-900 dark:text-slate-50">
                            {formatViNumber(result.ivPlan.usedHours, 1)} giờ
                          </span>
                          <span className="block text-[10px] text-slate-400">
                            Tối thiểu: {formatViNumber(result.ivPlan.minSafeHours, 1)} giờ
                          </span>
                        </div>
                      </div>

                      <p className="mt-2.5 text-[11px] font-semibold text-sky-900 dark:text-sky-200">
                        Theo dõi: {result.ivPlan.recheckCheckpointLabel}
                        {result.ivPlan.needsContinuousEcgMonitor
                          ? ' · BẮT BUỘC Monitor ECG liên tục.'
                          : '.'}
                      </p>

                      {/* Optional live IV parameter tester */}
                      {showIvCustom && (
                        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-sky-200/80 pt-3 dark:border-sky-900/70">
                          <div>
                            <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                              Liều đợt (mmol)
                            </label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={form.customBatchDoseMmol}
                              onChange={(e) =>
                                onChange((prev) => ({
                                  ...prev,
                                  customBatchDoseMmol: e.target.value,
                                }))
                              }
                              placeholder={formatViNumber(result.ivPlan.batchDoseMmol, 0)}
                              className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                              NaCl 0,9% (mL)
                            </label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={form.customDiluentVolumeMl}
                              onChange={(e) =>
                                onChange((prev) => ({
                                  ...prev,
                                  customDiluentVolumeMl: e.target.value,
                                }))
                              }
                              placeholder={formatViNumber(result.ivPlan.usedDiluentMl, 0)}
                              className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                              Thời gian (giờ)
                            </label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={form.customInfusionHours}
                              onChange={(e) =>
                                onChange((prev) => ({
                                  ...prev,
                                  customInfusionHours: e.target.value,
                                }))
                              }
                              placeholder={formatViNumber(result.ivPlan.usedHours, 1)}
                              className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ORAL PREPARATIONS CONVERSION (Always shown if oral route or reference) */}
                  {result.oralPlan && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
                      <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                        <Pill className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        Quy đổi chế phẩm đường uống{' '}
                        {form.route === 'iv' && (
                          <span className="font-normal text-slate-400">(tham khảo)</span>
                        )}
                      </h4>
                      <div className="num-tabular mt-2 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                          <span className="block text-[10px] text-slate-500">
                            KCl 500 mg (6,8 mmol/viên)
                          </span>
                          <strong className="mt-0.5 block text-sm text-slate-900 dark:text-slate-100">
                            ~{formatViNumber(result.oralPlan.totalTablets500mg, 1)} viên tổng
                          </strong>
                          <span className="text-[10px] text-slate-400">
                            (~{formatViNumber(result.oralPlan.batchTablets500mg, 1)} viên/đợt)
                          </span>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                          <span className="block text-[10px] text-slate-500">
                            KCl 600 mg SR (8,0 mmol/viên)
                          </span>
                          <strong className="mt-0.5 block text-sm text-slate-900 dark:text-slate-100">
                            ~{formatViNumber(result.oralPlan.totalTablets600mg, 1)} viên tổng
                          </strong>
                          <span className="text-[10px] text-slate-400">
                            (~{formatViNumber(result.oralPlan.batchTablets600mg, 1)} viên/đợt)
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                        {result.oralPlan.suggestedRegimen} XN lại K⁺:{' '}
                        <strong>{result.oralPlan.recheckTiming}</strong>.{' '}
                        <span className="text-amber-700 dark:text-amber-400">
                          Lưu ý: Không dùng Panangin làm nguồn chính trị hạ K⁺ vừa–nặng.
                        </span>
                      </p>
                    </div>
                  )}

                  {/* DAILY CEILINGS FOOTER */}
                  <div className="num-tabular flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
                    <span>
                      Trần khoa thường: <strong className="text-slate-900 dark:text-slate-100">≤ 100 mmol/ngày</strong>
                    </span>
                    {result.icuMaxDailyMinMmol !== null && result.icuMaxDailyMaxMmol !== null && (
                      <span>
                        Trần ICU (2–3 mmol/kg):{' '}
                        <strong className="text-slate-900 dark:text-slate-100">
                          {result.icuMaxDailyMinMmol}–{result.icuMaxDailyMaxMmol} mmol/24h
                        </strong>
                      </span>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-2">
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

                    <button
                      type="button"
                      onClick={() => onNavigateTab('protocols')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      Giới hạn pha IV
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                  Không tính liều bù Kali vì K⁺ mục tiêu không cao hơn K⁺ hiện tại.
                </div>
              )}
            </div>

            {/* ALERT 6 — HYPONATREMIA CROSS-LINK INFO CARD */}
            {infoAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl border border-sky-300 bg-sky-50/90 p-3.5 text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">{alert.title}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">{alert.message}</p>
                    {alert.actionLinkHref && alert.actionLinkLabel && (
                      <a
                        href={alert.actionLinkHref}
                        className="mt-2 inline-flex items-center gap-1 rounded-lg bg-sky-700 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        {alert.actionLinkLabel}
                        <ArrowRight className="h-3 w-3" />
                      </a>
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

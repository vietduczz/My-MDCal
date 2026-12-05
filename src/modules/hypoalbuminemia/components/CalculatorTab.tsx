import { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Ban,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  FlaskConical,
  HeartPulse,
  Info,
  Lock,
  Ribbon,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Syringe,
} from 'lucide-react';
import { formatViNumber } from '../../../utils/format';
import { buildHypoalbuminemiaSummaryText } from '../calculations';
import { CLINICAL_CONTEXT_OPTIONS } from '../constants';
import type {
  AlbuminClinicalContext,
  AlbuminInputUnit,
  HypoalbuminemiaCalculationResult,
  HypoalbuminemiaFormState,
} from '../types';

interface CalculatorTabProps {
  form: HypoalbuminemiaFormState;
  result: HypoalbuminemiaCalculationResult;
  onChange: (
    updater: (prev: HypoalbuminemiaFormState) => HypoalbuminemiaFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (
    tab: 'calculator' | 'indications' | 'safety' | 'etiology'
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
    const el = document.getElementById(`hypoalb-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildHypoalbuminemiaSummaryText(form, result);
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

  const criticalAndWarnAlerts = result.alerts.filter((a) => a.severity !== 'info');
  const infoAlerts = result.alerts.filter((a) => a.severity === 'info');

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
                Thông số bệnh nhân &amp; Bối cảnh lâm sàng
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Đã nhập{' '}
                <span className="num-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{result.requiredCountTotal}
                </span>{' '}
                thông số bắt buộc · Tự quyết định CÓ / KHÔNG chỉ định truyền Albumin TM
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

          {/* SECTION 1: REQUIRED INPUTS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Thông số bắt buộc
              </span>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                1 g/dL = 10 g/L
              </span>
            </div>

            {/* Row 1: Albumin & Weight */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Albumin */}
              <div id="hypoalb-field-albuminInput">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hypoalb-albumin"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Albumin máu hiện tại <span className="text-rose-500">*</span>
                  </label>
                  {result.albuminGL !== null && result.albuminGdL !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      {form.albuminUnit === 'g/L'
                        ? `= ${formatViNumber(result.albuminGdL, 2)} g/dL`
                        : `= ${formatViNumber(result.albuminGL, 1)} g/L`}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    id="input-hypoalb-albumin"
                    type="text"
                    inputMode="decimal"
                    value={form.albuminInput}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, albuminInput: e.target.value }))
                    }
                    placeholder={
                      form.albuminUnit === 'g/L' ? 'Ví dụ: 22' : 'Ví dụ: 2,2'
                    }
                    className={`num-tabular min-w-0 flex-1 rounded-xl border bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('albuminInput')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <div className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                    {(['g/L', 'g/dL'] as AlbuminInputUnit[]).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, albuminUnit: unit }))
                        }
                        className={`rounded-lg px-2 py-1.5 text-xs font-bold transition ${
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
                {result.severityLabel && (
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      result.severity === 'very_severe'
                        ? 'text-red-600 dark:text-red-400'
                        : result.severity === 'severe'
                          ? 'text-rose-600 dark:text-rose-400'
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
              </div>

              {/* Weight */}
              <div id="hypoalb-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hypoalb-weight"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Cân nặng <span className="text-rose-500">*</span>
                  </label>
                  {result.maxDailyDoseG !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      Trần ngày: ≤ {result.maxDailyDoseG} g
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hypoalb-weight"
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
                {result.nutritionProteinMinG !== null &&
                  result.nutritionProteinMaxG !== null && (
                    <p className="num-tabular mt-1 text-[10px] text-slate-400">
                      Nhu cầu đạm ung thư: {result.nutritionProteinMinG}–
                      {result.nutritionProteinMaxG} g/ngày
                    </p>
                  )}
              </div>
            </div>

            {/* Clinical Context Selector (6 evidence scenarios) */}
            <div
              id="hypoalb-field-clinicalContext"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('clinicalContext')
                  ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Bối cảnh lâm sàng chính (chọn 1 trong 7 nhóm){' '}
                  <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('clinicalContext') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Chưa chọn
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                {CLINICAL_CONTEXT_OPTIONS.map((opt) => {
                  const active = form.clinicalContext === opt.id;
                  const tagColors =
                    opt.tagTone === 'teal'
                      ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                      : opt.tagTone === 'amber'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          clinicalContext: opt.id as AlbuminClinicalContext,
                          isOncologyPatient:
                            opt.id === 'oncology_isolated_severe'
                              ? true
                              : prev.isOncologyPatient,
                        }))
                      }
                      className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? 'border-teal-600 bg-teal-50/90 ring-1 ring-teal-600 dark:border-teal-400 dark:bg-teal-950/45 dark:ring-teal-400'
                          : 'border-slate-200 bg-slate-50/70 hover:border-teal-400 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-teal-500'
                      }`}
                    >
                      <span
                        className={`text-xs font-bold ${
                          active
                            ? 'text-teal-950 dark:text-teal-100'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${tagColors}`}
                      >
                        {opt.shortTag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Conditional Ascites Volume Input for Large-Volume Paracentesis */}
              {form.clinicalContext === 'cirrhosis_paracentesis' && (
                <div
                  id="hypoalb-field-ascitesVolumeL"
                  className="mt-3 rounded-xl border border-teal-300 bg-teal-50/70 p-3 dark:border-teal-800 dark:bg-teal-950/35"
                >
                  <label
                    htmlFor="input-hypoalb-ascites"
                    className="mb-1.5 block text-xs font-bold text-teal-950 dark:text-teal-200"
                  >
                    Thể tích dịch báng tháo ra (L) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="input-hypoalb-ascites"
                      type="text"
                      inputMode="decimal"
                      value={form.ascitesVolumeL}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          ascitesVolumeL: e.target.value,
                        }))
                      }
                      placeholder="Ví dụ: 6 (tính 6–8 g / mỗi lít khi > 5 L)"
                      className="num-tabular w-full rounded-lg border border-teal-300 bg-white py-2 pr-12 pl-3 text-sm font-semibold text-slate-900 placeholder:font-normal focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-teal-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400">
                      Lít
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SECTION 2: QUICK CLINICAL TOGGLES */}
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn nhanh (An toàn TACO &amp; Ung thư)
            </span>

            {/* Heart failure / overload / severe anemia */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.heartFailureOrOverload
                  ? 'border-red-400 bg-red-50/85 dark:border-red-700 dark:bg-red-950/45'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <HeartPulse
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.heartFailureOrOverload
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Suy tim / Quá tải thể tích / Thiếu máu nặng?
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Bật cảnh báo đỏ <strong>phù phổi cấp / TACO</strong> và khóa tốc độ truyền chậm tối đa <strong>≤ 1 mL/phút (2–4 giờ/chai)</strong>.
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
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-red-600"
                />
              </label>
            </div>

            {/* Oncology Patient Toggle */}
            <div
              className={`rounded-xl border p-3 transition ${
                form.isOncologyPatient
                  ? 'border-purple-400 bg-purple-50/75 dark:border-purple-700 dark:bg-purple-950/35'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Ribbon
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.isOncologyPatient
                        ? 'text-purple-700 dark:text-purple-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Bệnh nhân Ung thư
                    </span>
                    <span className="block text-[11px] text-slate-600 dark:text-slate-400">
                      Hiển thị mục tiêu dinh dưỡng suy kiệt, lưu ý cổ trướng ác tính và tăng độc tính thuốc gắn protein (Cisplatin, Taxanes, TKI, Phenytoin, Warfarin).
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.isOncologyPatient}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      isOncologyPatient: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-purple-600"
                />
              </label>
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh (Albumin 22 g/L · 60 kg · Xơ gan SBP):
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

      {/* RIGHT COLUMN: DECISION VERDICT, VIAL CONVERSION & SAFETY ALERTS */}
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
                  Nhập thông số &amp; chọn bối cảnh để quyết định chỉ định Albumin
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  App tự động thẩm định chỉ định theo ICTMG 2024 / AASLD / SSC 2021, chọn nồng độ 5% hay 20%–25%, tính liều, quy đổi số chai tại VN và tốc độ truyền an toàn.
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
              <p className="font-bold">Nguyên tắc chỉ định nhanh:</p>
              <ul className="mt-1 space-y-0.5 text-[11px]">
                <li>• <strong>Có chỉ định chuẩn:</strong> Xơ gan chọc dịch &gt; 5 L, SBP, HRS-AKI.</li>
                <li>• <strong>Thực hành lâm sàng Ung thư:</strong> Hạ Albumin đơn thuần <strong>&lt; 25 g/L</strong> → tính tổng liều thiếu hụt theo <strong>Công thức 2</strong> (đích 25 g/L).</li>
                <li>• <strong>KHÔNG khuyến cáo:</strong> Hạ Albumin đơn thuần ≥ 25 g/L, suy dinh dưỡng thuần túy.</li>
              </ul>
            </div>
          </div>
        ) : (
          /* UNLOCKED CLINICAL DECISION & DOSING PANEL */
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

            {/* MAIN VERDICT & DOSING CARD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              {/* Verdict Header Banner */}
              <div
                className={`rounded-xl border-2 p-3.5 ${
                  result.verdict === 'indicated'
                    ? 'border-emerald-500/80 bg-emerald-50/70 dark:border-emerald-600 dark:bg-emerald-950/35'
                    : result.verdict === 'consider'
                      ? 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/35'
                      : 'border-rose-400 bg-rose-50/75 dark:border-rose-700 dark:bg-rose-950/40'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {result.verdict === 'indicated' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : result.verdict === 'consider' ? (
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <Ban className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-extrabold tracking-wide uppercase opacity-85">
                      {result.verdictLabel}
                    </span>
                    <p className="num-tabular mt-1 text-sm font-extrabold text-slate-900 dark:text-slate-50">
                      {result.regimenTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {result.regimenDetail}
                    </p>
                    {form.clinicalContext === 'isolated_malnutrition_cancer' &&
                      result.albuminGL !== null &&
                      result.albuminGL < 25 && (
                        <button
                          type="button"
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              clinicalContext: 'oncology_isolated_severe',
                              isOncologyPatient: true,
                            }))
                          }
                          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-teal-500/70 bg-white px-2.5 py-1.5 text-[11px] font-bold text-teal-800 shadow-2xs transition hover:bg-teal-50 dark:border-teal-500/60 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-teal-950/60"
                        >
                          BN Ung thư có Albumin &lt; 25 g/L? Tính phác đồ bù theo Công thức 2
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                  </div>
                </div>
              </div>

              {/* Preparation & Vial Conversion (When Infusion Indicated or Considered) */}
              {result.verdict !== 'not_recommended' && result.bottleBreakdown && (
                <div className="mt-3.5 space-y-3">
                  <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3 dark:border-teal-900/70 dark:bg-teal-950/25">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-teal-900 uppercase dark:text-teal-300">
                        <Syringe className="h-3.5 w-3.5" />
                        Chế phẩm &amp; Quy đổi chai tại VN ({result.bottleBreakdown.doseLabel})
                      </span>
                      <span className="rounded-md bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                        {result.preferredPreparation}
                      </span>
                    </div>

                    <div className="num-tabular mt-2.5 grid grid-cols-2 gap-2 text-xs">
                      {result.bottleBreakdown.vials5Pct250mL && (
                        <div className="col-span-2 rounded-lg border border-sky-200 bg-white/95 p-2.5 dark:border-sky-900 dark:bg-slate-900/80">
                          <span className="block text-[10px] font-semibold text-sky-700 dark:text-sky-400">
                            Albumin 5% · chai 250 mL (12,5 g)
                          </span>
                          <strong className="mt-0.5 block text-sm text-slate-900 dark:text-slate-50">
                            {result.bottleBreakdown.vials5Pct250mL} (250–500 mL)
                          </strong>
                        </div>
                      )}
                      <div className="rounded-lg bg-white/95 p-2.5 dark:bg-slate-900/80">
                        <span className="block text-[10px] text-slate-500">
                          Albumin 20% · chai 100 mL (20 g)
                        </span>
                        <strong className="mt-0.5 block text-sm text-slate-900 dark:text-slate-50">
                          {result.bottleBreakdown.vials20Pct100mL}
                        </strong>
                      </div>
                      <div className="rounded-lg bg-white/95 p-2.5 dark:bg-slate-900/80">
                        <span className="block text-[10px] text-slate-500">
                          Albumin 20% · chai 50 mL (10 g)
                        </span>
                        <strong className="mt-0.5 block text-sm text-slate-900 dark:text-slate-50">
                          {result.bottleBreakdown.vials20Pct50mL}
                        </strong>
                      </div>
                      <div className="col-span-2 rounded-lg bg-white/95 px-2.5 py-2 dark:bg-slate-900/80">
                        <span className="text-[10px] text-slate-500">
                          Hoặc Albumin 25% · chai 50 mL (12,5 g):{' '}
                        </span>
                        <strong className="text-xs text-slate-900 dark:text-slate-50">
                          {result.bottleBreakdown.vials25Pct50mL}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Safe Infusion Rate */}
                  {result.safeInfusionRateText && (
                    <div
                      className={`rounded-xl border p-3 text-xs ${
                        form.heartFailureOrOverload
                          ? 'border-red-300 bg-red-50/70 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100'
                          : 'border-slate-200 bg-slate-50/80 text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase">
                        <Droplets className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                        Tốc độ truyền an toàn
                      </span>
                      <p className="num-tabular mt-1 leading-relaxed font-medium">
                        {result.safeInfusionRateText}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Secondary Schedule / Maintenance or Nutrition Targets (avoid repeating Step 1 when full step-by-step plan is shown) */}
              {result.secondaryScheduleText &&
                result.treatmentPlanSteps.length === 0 && (
                  <div className="num-tabular mt-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                    <strong>Kế hoạch tiếp theo / Duy trì:</strong>{' '}
                    {result.secondaryScheduleText}
                  </div>
                )}

              {/* Full Step-by-Step Treatment Plan (when provided, e.g., Oncology < 25 g/L Formula 2 plan) */}
              {result.treatmentPlanSteps.length > 0 && (
                <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50/45 p-3.5 text-xs text-slate-800 dark:border-teal-900/70 dark:bg-teal-950/25 dark:text-slate-200">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-teal-900 uppercase dark:text-teal-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    Kế hoạch điều trị &amp; theo dõi đầy đủ
                  </p>
                  <ul className="num-tabular mt-2 space-y-1.5 text-[11px] leading-relaxed">
                    {result.treatmentPlanSteps.map((step) => (
                      <li
                        key={step}
                        className="rounded-lg bg-white/85 px-2.5 py-2 text-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Reference Formula 2 (VN Clinical Pharmacy Deficit to 25 g/L) — Shown as footnote for non-Formula-2 contexts */}
              {result.verdict !== 'not_recommended' &&
                form.clinicalContext !== 'oncology_isolated_severe' &&
                result.referenceDeficitG !== null &&
                result.referenceDeficitG > 0 && (
                  <div className="num-tabular mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-3 text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">
                      Tham khảo Dược lâm sàng VN (đích 25 g/L):
                    </strong>{' '}
                    Lượng Albumin thiếu ước tính ={' '}
                    <strong>{formatViNumber(result.referenceDeficitG, 1)} g</strong> (≈{' '}
                    {result.referenceDeficitVials20Pct50mL} chai 20% 50 mL hoặc{' '}
                    {formatViNumber(result.referenceDeficitVials20Pct100mL ?? 0, 1)} chai 20% 100 mL).{' '}
                    <em>Chỉ dùng tham khảo — luôn ưu tiên liều chuẩn theo bệnh cảnh ở trên.</em>
                  </div>
                )}

              {/* Oncology Special Callout (When Oncology toggle is ON or Oncology < 25 g/L context selected) */}
              {(form.isOncologyPatient ||
                form.clinicalContext === 'oncology_isolated_severe') && (
                <div className="mt-3 rounded-xl border-2 border-purple-300 bg-purple-50/60 p-3 text-xs text-purple-950 dark:border-purple-800 dark:bg-purple-950/35 dark:text-purple-100">
                  <p className="flex items-center gap-1.5 font-extrabold uppercase">
                    <Ribbon className="h-4 w-4 text-purple-700 dark:text-purple-400" />
                    Lưu ý đặc thù bệnh nhân Ung thư
                  </p>
                  <ul className="num-tabular mt-1.5 space-y-1 text-[11px] leading-relaxed">
                    <li>
                      • <strong>Dinh dưỡng suy kiệt ({formatViNumber(result.weightKg ?? 0, 1)} kg):</strong> Đạm{' '}
                      <strong>{result.nutritionProteinMinG}–{result.nutritionProteinMaxG} g/ngày</strong> (1,2–1,5 g/kg) · Năng lượng{' '}
                      <strong>{result.nutritionKcalMin}–{result.nutritionKcalMax} kcal/ngày</strong> (25–30 kcal/kg).
                    </li>
                    <li>
                      • <strong>Cổ trướng ác tính không tăng áp lực cửa:</strong> Không bù Albumin thường quy; chỉ cân nhắc nếu tụt HA / suy thận cấp.
                    </li>
                    <li>
                      • <strong>Độc tính thuốc gắn protein:</strong> Rà soát liều &amp; độc tính <strong>Cisplatin, Taxanes, TKI, Phenytoin, Warfarin</strong> khi Albumin &lt; 30 g/L.
                    </li>
                  </ul>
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
                      Sao chép tóm tắt đánh giá
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('indications')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Bảng ICTMG 2024
                </button>
              </div>
            </div>

            {/* ALERT 5 — DAILY CAP & ANAPHYLAXIS MONITORING (BLUE) */}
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

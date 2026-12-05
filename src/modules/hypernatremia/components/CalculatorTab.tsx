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
  Clock,
  Copy,
  Droplets,
  FlaskConical,
  Info,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import {
  formatSignedViNumber,
  formatViNumber,
  parseClinicalNumber,
} from '../../../utils/format';
import {
  buildHypernatremiaSummaryText,
  getHyperNaSeverity,
} from '../calculations';
import { HYPERNA_FLUIDS } from '../constants';
import type {
  AgeGroup,
  HyperNaFluidId,
  HypernatremiaCalculationResult,
  HypernatremiaFormState,
  OnsetType,
  PatientSex,
  RouteAvailability,
  VolumeStatus,
} from '../types';

interface CalculatorTabProps {
  form: HypernatremiaFormState;
  result: HypernatremiaCalculationResult;
  onChange: (
    updater: (prev: HypernatremiaFormState) => HypernatremiaFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (
    tab: 'calculator' | 'fluids_timing' | 'etiology' | 'formulas'
  ) => void;
}

const REQUIRED_TOTAL = 7;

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
  const [showCustomTargetBox, setShowCustomTargetBox] = useState(false);
  const [showAddedKBox, setShowAddedKBox] = useState(false);

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount = REQUIRED_TOTAL - result.missingFields.length;

  const effectiveGlucoseOpen = showGlucoseBox || form.glucoseInput.trim() !== '';
  const effectiveCustomTargetOpen =
    showCustomTargetBox ||
    form.customTargetNa.trim() !== '' ||
    form.customDurationHours.trim() !== '';
  const effectiveAddedKOpen =
    showAddedKBox || (parseClinicalNumber(form.addedKPerLiter) ?? 0) > 0;

  const naSeverity =
    result.effectiveNa !== null ? getHyperNaSeverity(result.effectiveNa) : null;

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
          : prev.ageGroup,
    }));
  };

  const handleSelectAgeGroup = (group: AgeGroup) => {
    onChange((prev) => ({
      ...prev,
      ageGroup: group,
      ageYearsInput: (() => {
        const parsed = parseClinicalNumber(prev.ageYearsInput);
        if (parsed === null) return prev.ageYearsInput;
        if (group === 'under65' && parsed >= 65) return '';
        if (group === '65plus' && parsed < 65) return '';
        return prev.ageYearsInput;
      })(),
    }));
  };

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`hyperna-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildHypernatremiaSummaryText(form, result);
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

  // Top red banner handles shock ALERT 2 when active; display remaining alerts cleanly in right column
  const rightAlerts = result.alerts.filter(
    (a) => a.id !== 'hemodynamic_resuscitation_first'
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
                  {filledRequiredCount}/{REQUIRED_TOTAL}
                </span>{' '}
                thông số bắt buộc · App tự đề xuất dịch &amp; thời gian an toàn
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

          {/* Emergency Shock / Hemodynamic Instability Toggle */}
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
                    Huyết động không ổn định / Sốc giảm thể tích?
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    Bật → Khóa ưu tiên Bước 1 là <strong>hồi sức tuần hoàn bằng NaCl 0,9%</strong> trước khi hạ Na⁺ bằng dịch nhược trương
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
                    overrideFluidId: null,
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

            {/* Row 1: Age & Sex */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div
                id="hyperna-field-ageGroup"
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
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  value={form.ageYearsInput}
                  onChange={(e) => handleAgeYearsChange(e.target.value)}
                  placeholder="Hoặc nhập số tuổi (vd: 58)"
                  className="num-tabular mt-2 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div
                id="hyperna-field-sex"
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
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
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

            {/* Row 2: Weight & Current Na+ */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div id="hyperna-field-weightKg">
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="input-hyperna-weightKg"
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
                    id="input-hyperna-weightKg"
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
              </div>

              <div id="hyperna-field-currentNa">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="input-hyperna-currentNa"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Na⁺ máu hiện tại <span className="text-rose-500">*</span>
                  </label>
                  {result.usedCorrectedNa && result.effectiveNa !== null && (
                    <span className="num-tabular rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      Hiệu chỉnh: {formatViNumber(result.effectiveNa, 1)}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="input-hyperna-currentNa"
                    type="text"
                    inputMode="decimal"
                    value={form.currentNa}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, currentNa: e.target.value }))
                    }
                    placeholder="Ví dụ: 158"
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
                      naSeverity.tone === 'severe'
                        ? 'text-red-600 dark:text-red-400'
                        : naSeverity.tone === 'moderate'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {naSeverity.label}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: ECV Volume Status */}
            <div
              id="hyperna-field-volumeStatus"
              className={`rounded-xl border p-3.5 transition ${
                missingKeySet.has('volumeStatus')
                  ? 'border-amber-300 bg-amber-50/35 dark:border-amber-800/60 dark:bg-amber-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Trạng thái thể tích dịch (ECV) <span className="text-rose-500">*</span>
                </label>
                {missingKeySet.has('volumeStatus') && (
                  <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    Dùng tự chọn loại dịch
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'hypovolemic',
                      label: 'Giảm thể tích',
                      desc: 'Khô da niêm, tụt HA tư thế',
                    },
                    {
                      id: 'euvolemic',
                      label: 'Đẳng thể tích',
                      desc: 'Mất nước tự do / ĐT nhạt',
                    },
                    {
                      id: 'hypervolemic',
                      label: 'Tăng thể tích',
                      desc: 'Phù, quá tải muối (ICU)',
                    },
                  ] as { id: VolumeStatus; label: string; desc: string }[]
                ).map((opt) => {
                  const active = form.volumeStatus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          volumeStatus: opt.id,
                          overrideFluidId: null,
                        }))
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

            {/* Row 4: Onset & Available Route */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div
                id="hyperna-field-onset"
                className={`rounded-xl border p-3 transition ${
                  missingKeySet.has('onset')
                    ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Thời gian khởi phát <span className="text-rose-500">*</span>
                  </label>
                  {missingKeySet.has('onset') && (
                    <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Chưa chọn
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {(
                    [
                      {
                        id: 'chronic',
                        label: 'Mạn (> 48h hoặc không rõ)',
                        sub: 'Chuẩn 0,4 mmol/L/giờ (≤ 10/24h)',
                      },
                      {
                        id: 'acute',
                        label: 'Cấp thực sự (≤ 24–48h)',
                        sub: 'Hạ 1 mmol/L/giờ × 6–10h đầu',
                      },
                    ] as { id: OnsetType; label: string; sub: string }[]
                  ).map((opt) => {
                    const active = form.onset === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            onset: opt.id,
                            customTargetNa: '',
                            customDurationHours: '',
                          }))
                        }
                        className={`flex flex-col items-start rounded-lg border px-2.5 py-2 text-left transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="text-xs font-bold">{opt.label}</span>
                        <span
                          className={`num-tabular text-[10px] ${
                            active
                              ? 'text-teal-50 dark:text-slate-900/80'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id="hyperna-field-route"
                className={`rounded-xl border p-3 transition ${
                  missingKeySet.has('route')
                    ? 'border-amber-300 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/15'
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
                <div className="grid grid-cols-1 gap-1.5">
                  {(
                    [
                      {
                        id: 'oral_ng',
                        label: 'Uống / Sonde dạ dày được',
                        sub: 'Ưu tiên nước tự do (an toàn nhất)',
                      },
                      {
                        id: 'iv',
                        label: 'Cần truyền tĩnh mạch (IV)',
                        sub: 'App tự đề xuất NaCl 0,45% / D5W',
                      },
                    ] as { id: RouteAvailability; label: string; sub: string }[]
                  ).map((opt) => {
                    const active = form.route === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({
                            ...prev,
                            route: opt.id,
                            overrideFluidId: null,
                          }))
                        }
                        className={`flex flex-col items-start rounded-lg border px-2.5 py-2 text-left transition ${
                          active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="text-xs font-bold">{opt.label}</span>
                        <span
                          className={`text-[10px] ${
                            active
                              ? 'text-teal-50 dark:text-slate-900/80'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: OPTIONAL MODIFIERS */}
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. Tùy chọn nhanh (Nước mất tiếp diễn, Đường huyết, Tùy chỉnh mục tiêu)
            </span>

            {/* Ongoing Losses Toggle + Fever + Urine cH2Oe */}
            <div
              className={`rounded-xl border transition ${
                form.includeOngoingLosses
                  ? 'border-teal-400 bg-teal-50/50 dark:border-teal-700 dark:bg-teal-950/25'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
              }`}
            >
              <label className="flex cursor-pointer items-start justify-between gap-3 p-3">
                <div className="flex items-start gap-2.5">
                  <Thermometer
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                      form.includeOngoingLosses
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-slate-400'
                    }`}
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Cộng bù nước mất tiếp diễn (Ongoing losses)
                    </span>
                    <span className="num-tabular block text-[11px] text-slate-600 dark:text-slate-400">
                      Mặc định +30 mL/giờ (da/hô hấp/phân — BYT) ± sốt ± nước tiểu tự do (cH₂Oe)
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.includeOngoingLosses}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      includeOngoingLosses: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-teal-600"
                />
              </label>

              {form.includeOngoingLosses && (
                <div className="space-y-2.5 border-t border-teal-200/70 px-3 pt-2.5 pb-3 dark:border-teal-900/60">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                        Nhiệt độ sốt (°C)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.feverTempC}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            feverTempC: e.target.value,
                          }))
                        }
                        placeholder="> 37°C"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                        UV (mL/giờ)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.urineVolumeMlPerH}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            urineVolumeMlPerH: e.target.value,
                          }))
                        }
                        placeholder="Vd: 150"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                        U<sub>Na</sub> (mmol/L)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.urineNa}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, urineNa: e.target.value }))
                        }
                        placeholder="Vd: 30"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                        U<sub>K</sub> (mmol/L)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.urineK}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, urineK: e.target.value }))
                        }
                        placeholder="Vd: 20"
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>
                  {result.ongoingLosses && (
                    <p className="num-tabular text-[11px] font-semibold text-teal-800 dark:text-teal-300">
                      Tổng nước mất tiếp diễn cộng thêm: +{formatViNumber(result.ongoingLosses.totalOngoingMlPerH, 1)} mL/giờ
                      {result.ongoingLosses.urineFreeWaterClearanceMlPerH !== null
                        ? ` (cH₂Oe = ${formatSignedViNumber(result.ongoingLosses.urineFreeWaterClearanceMlPerH, 1)} mL/giờ)`
                        : ''}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Quick clinical risk checkboxes (Steroid/DM & Polyuria/DI) */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div
                className={`rounded-xl border p-3 transition ${
                  form.polyuriaOrDiabetesInsipidus
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Đa niệu / Nghi Đái tháo nhạt
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      AVP-D (DDAVP) · AVP-R (tăng Ca²⁺ / hạ K⁺)
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.polyuriaOrDiabetesInsipidus}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        polyuriaOrDiabetesInsipidus: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-amber-600"
                  />
                </label>
              </div>

              <div
                className={`rounded-xl border p-3 transition ${
                  form.steroidOrDiabetesRisk
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/35'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <label className="flex cursor-pointer items-start justify-between gap-2">
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-slate-100">
                      Dùng Corticoid / Đái tháo đường
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      Cảnh báo tăng đường huyết nếu truyền D5W
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.steroidOrDiabetesRisk}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        steroidOrDiabetesRisk: e.target.checked,
                      }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-amber-600"
                  />
                </label>
              </div>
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
                    Glucose máu (Hiệu chỉnh Na⁺ &amp; tự chuyển D5W → NaCl 0,45%)
                  </span>
                </div>
                {effectiveGlucoseOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {effectiveGlucoseOpen && (
                <div className="space-y-2.5 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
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
                          ? 'Nhập Glucose (vd: 18)'
                          : 'Nhập Glucose (vd: 320)'
                      }
                      className="num-tabular min-w-[140px] flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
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
                              ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  {result.katzCorrection && result.katzCorrection.isHyperglycemic && (
                    <div className="rounded-lg border border-indigo-200 bg-indigo-50/80 p-2.5 text-xs dark:border-indigo-900/70 dark:bg-indigo-950/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="num-tabular text-indigo-900 dark:text-indigo-200">
                          Na⁺ hiệu chỉnh:{' '}
                          <strong className="text-sm">
                            {formatViNumber(result.katzCorrection.correctedNa, 1)} mmol/L
                          </strong>{' '}
                          ({formatSignedViNumber(result.katzCorrection.deltaAdded, 1)})
                        </span>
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
                              ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500'
                          }`}
                        >
                          {form.useCorrectedNa
                            ? 'Bỏ áp dụng (dùng Na⁺ đo)'
                            : 'Áp dụng Na⁺ hiệu chỉnh'}
                        </button>
                      </div>
                      {result.katzCorrection.isHighGlucoseForD5wSwitch && (
                        <p className="mt-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          Đường huyết cao (&gt; 11,1 mmol/L): App tự động chuyển gợi ý từ Glucose 5% sang NaCl 0,45%.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Optional Custom Target Na+ & Duration + Added K+ */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
                <button
                  type="button"
                  onClick={() => setShowCustomTargetBox((v) => !v)}
                  className="flex w-full items-center justify-between gap-2 p-3 text-left"
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <Clock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    Tùy chỉnh Na⁺ mục tiêu / Giờ
                  </span>
                  {effectiveCustomTargetOpen ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                {effectiveCustomTargetOpen && (
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-500">
                        Na⁺ mục tiêu
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.customTargetNa}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            customTargetNa: e.target.value,
                          }))
                        }
                        placeholder={
                          result.autoTargetNa
                            ? `Auto: ${formatViNumber(result.autoTargetNa, 1)}`
                            : 'Tự động'
                        }
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold text-slate-500">
                        Thời gian (giờ)
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={form.customDurationHours}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            customDurationHours: e.target.value,
                          }))
                        }
                        placeholder={
                          result.recommendedDurationHours
                            ? `Auto: ${formatViNumber(result.recommendedDurationHours, 1)}h`
                            : 'Tự động'
                        }
                        className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
                <button
                  type="button"
                  onClick={() => setShowAddedKBox((v) => !v)}
                  className="flex w-full items-center justify-between gap-2 p-3 text-left"
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <Beaker className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    K⁺ pha thêm / 1 L dịch
                  </span>
                  <span className="num-tabular text-xs font-semibold text-slate-500">
                    +{formatViNumber(result.addedKPerLiter, 0)}
                  </span>
                </button>
                {effectiveAddedKOpen && (
                  <div className="flex items-center gap-1.5 border-t border-slate-200/70 px-3 pt-2.5 pb-3 dark:border-slate-800">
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
                      className="num-tabular w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    {(['0', '20', '40'] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, addedKPerLiter: k }))
                        }
                        className={`num-tabular rounded-lg border px-2 py-1.5 text-[11px] font-bold ${
                          form.addedKPerLiter.trim() === k
                            ? 'border-amber-600 bg-amber-600 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh (Nam &lt;65 · 60 kg · Na⁺ 158 · Đẳng TT · Mạn · IV):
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

      {/* RIGHT COLUMN: AUTO FLUID RECOMMENDATION, RATES & SAFETY ALERTS */}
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
                  Nhập đầy đủ 7 thông số để App tự đề xuất dịch &amp; tốc độ truyền
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  App tự chọn loại dịch nhược trương, thời gian hạ Na⁺ an toàn và tính lượng nước tự do thiếu theo BYT + Adrogué–Madias.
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

            <div className="mt-4 rounded-xl border border-sky-200/80 bg-sky-50/60 p-3 text-xs text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
              <p className="font-bold">Ngưỡng giảm Na⁺ an toàn (Phòng phù não hồi ứng):</p>
              <ul className="num-tabular mt-1 space-y-0.5 text-[11px]">
                <li>• Thể Mạn (&gt; 48h / không rõ): chuẩn 0,4 mmol/L/giờ · trần ≤ 0,5/giờ &amp; ≤ 10–12/24h</li>
                <li>• Thể Cấp (≤ 24–48h): hạ 1 mmol/L/giờ × 6–10h đầu, về &lt; 145 trong 24h</li>
              </ul>
            </div>
          </div>
        ) : (
          /* UNLOCKED AUTO-RECOMMENDATION RESULTS */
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

            {/* MAIN AUTO-RECOMMENDED FLUID & RATE CARD */}
            {result.recommendedFluid && result.activeFluid && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
                    <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    Khuyến nghị dịch &amp; Tốc độ truyền
                  </h3>

                  {!result.fluidCannotLowerNa &&
                    result.targetDropMmol !== null &&
                    result.targetDropMmol > 0 && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          result.isExceedingSafeDropLimit
                            ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {result.isExceedingSafeDropLimit ? (
                          <>
                            <AlertOctagon className="h-3.5 w-3.5" />
                            Vượt trần giảm Na⁺
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Tốc độ an toàn
                          </>
                        )}
                      </span>
                    )}
                </div>

                {/* AUTO-RECOMMENDED FLUID BANNER + QUICK SWITCHER */}
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900/70 dark:bg-teal-950/30">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[10px] font-extrabold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                      Dịch App khuyến nghị tự động
                    </span>
                    <span className="num-tabular rounded-md bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                      Na⁺ {result.recommendedFluid.naConc} mmol/L
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-teal-950 dark:text-teal-100">
                    {result.recommendedFluid.name}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-teal-900/90 dark:text-teal-200/90">
                    {result.recommendedFluidReason}
                  </p>
                  {result.adjunctiveNote && (
                    <p className="mt-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 dark:bg-slate-900/75 dark:text-slate-200">
                      Xử trí kèm theo: {result.adjunctiveNote}
                    </p>
                  )}

                  {/* Quick fluid comparator chips */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      Tính thử dịch khác:
                    </span>
                    {HYPERNA_FLUIDS.map((f) => {
                      const active = result.activeFluid?.id === f.id;
                      const isRec = result.recommendedFluid?.id === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              overrideFluidId: isRec ? null : (f.id as HyperNaFluidId),
                            }))
                          }
                          className={`num-tabular rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${
                            active
                              ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {f.shortName} ({f.naConc})
                          {isRec ? ' ★' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* HERO OUTPUTS: TOTAL INFUSION RATE & VOLUME */}
                {result.totalInfusionRateMlPerH !== null &&
                result.correctionVolumeMl !== null &&
                result.usedDurationHours !== null &&
                result.hourlyDropRate !== null ? (
                  <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-xl border-2 p-3.5 ${
                        result.isExceedingSafeDropLimit
                          ? 'border-red-400 bg-red-50/70 dark:border-red-800 dark:bg-red-950/30'
                          : 'border-teal-500/80 bg-teal-50/60 dark:border-teal-500/60 dark:bg-teal-950/35'
                      }`}
                    >
                      <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                        Tổng tốc độ khuyến nghị
                      </span>
                      <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                        <span
                          className={`text-3xl font-extrabold tracking-tight ${
                            result.isExceedingSafeDropLimit
                              ? 'text-red-700 dark:text-red-300'
                              : 'text-teal-800 dark:text-teal-300'
                          }`}
                        >
                          {formatViNumber(result.totalInfusionRateMlPerH, 1)}
                        </span>
                        <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                          mL/giờ
                        </span>
                      </div>
                      <div className="num-tabular mt-1.5 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        <p>
                          Hạ Na⁺: <strong>{formatViNumber(result.baseCorrectionRateMlPerH ?? 0, 1)}</strong>
                          {result.ongoingLosses
                            ? ` + mất tiếp diễn ${formatViNumber(result.ongoingLosses.totalOngoingMlPerH, 1)}`
                            : ''}{' '}
                          mL/giờ
                        </p>
                        <p>
                          Tốc độ giảm:{' '}
                          <strong
                            className={
                              result.isExceedingSafeDropLimit
                                ? 'text-red-700 dark:text-red-300'
                                : 'text-slate-900 dark:text-slate-100'
                            }
                          >
                            −{formatViNumber(result.hourlyDropRate, 2)} mmol/L/giờ
                          </strong>
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-900/70">
                      <span className="block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                        Thể tích hạ Na⁺ đợt này
                      </span>
                      <div className="num-tabular mt-1 flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                          {formatViNumber(Math.round(result.correctionVolumeMl), 0)}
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
                        <p>
                          Trong{' '}
                          <strong className="text-slate-900 dark:text-slate-100">
                            {formatViNumber(result.usedDurationHours, 1)} giờ
                          </strong>{' '}
                          (quy đổi 24h: −{formatViNumber(result.projected24hDrop ?? 0, 1)})
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                    Chưa tính tốc độ hạ Na⁺ — kiểm tra cảnh báo dịch truyền hoặc mục tiêu ở trên.
                  </div>
                )}

                {/* SECONDARY BREAKDOWN CARDS */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Tổng nước tự do thiếu (BYT)
                    </span>
                    <span className="num-tabular mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-50">
                      {formatViNumber(result.freeWaterDeficitLiters ?? 0, 2)} L
                    </span>
                    <span className="num-tabular block text-[10px] text-slate-400">
                      Về 140 mmol/L (~{formatViNumber(Math.round((result.freeWaterDeficitLiters ?? 0) * 1000), 0)} mL)
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Adrogué–Madias / 1 L dịch
                    </span>
                    <span
                      className={`num-tabular mt-0.5 block text-lg font-extrabold ${
                        result.fluidCannotLowerNa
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

                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Tổng nước cơ thể (TBW)
                    </span>
                    <span className="num-tabular mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-50">
                      {formatViNumber(result.tbwLiters ?? 0, 1)} L
                    </span>
                    <span className="num-tabular block text-[10px] text-slate-400">
                      {form.weightKg.trim()} kg × k = {formatViNumber(result.tbwFactor ?? 0, 2)}
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Dự kiến bù đủ về 140
                    </span>
                    <span className="num-tabular mt-0.5 block text-lg font-extrabold text-teal-700 dark:text-teal-400">
                      ~{formatViNumber(result.estimatedFullCorrectionHours ?? 0, 0)} giờ
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {form.onset === 'chronic'
                        ? 'Thể mạn thường cần 48–72 giờ'
                        : 'Thể cấp hoàn tất trong 24 giờ'}
                    </span>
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
                    onClick={() => onNavigateTab('fluids_timing')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-950"
                  >
                    <Droplets className="h-3.5 w-3.5" />
                    Bảng chọn dịch
                  </button>
                </div>
              </div>
            )}

            {/* MANDATORY BLUE MONITORING SCHEDULE (ALERT 5) */}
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

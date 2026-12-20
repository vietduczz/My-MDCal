import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  Info,
  Lock,
  Pill,
  Plus,
  RotateCcw,
  Search,
  Syringe,
  X,
} from 'lucide-react';
import { formatViNumber, normalizeSearchText } from '../../../utils/format';
import { buildAntibioticsSummaryText } from '../calculations';
import { DIAGNOSES_15 } from '../data/diagnoses15';
import { ANTIBIOTIC_DRUGS_24, DRUG_BY_ID } from '../data/drugs24';
import {
  getDrugGroupChipClass,
  getDrugGroupLeftBorder,
  renderRenalCellText,
  splitClinicalLines,
} from '../utils/uiHelpers';
import type {
  AntibioticId,
  AntibioticsCalculationResult,
  AntibioticsFormState,
  BetaLactamAllergy,
  DiagnosisId,
  LiverStatus,
  PatientSex,
  ScrUnit,
} from '../types';

export type AntibioticsTabId =
  | 'calculator'
  | 'infusion'
  | 'scores_diseases'
  | 'renal_adr'
  | 'quiz';

interface CalculatorTabProps {
  form: AntibioticsFormState;
  result: AntibioticsCalculationResult;
  onChange: (
    updater: (prev: AntibioticsFormState) => AntibioticsFormState
  ) => void;
  onReset: () => void;
  onLoadSample: () => void;
  onNavigateTab: (tab: AntibioticsTabId) => void;
  onInspectDrugInfusion: (drugId: AntibioticId) => void;
}

export function CalculatorTab({
  form,
  result,
  onChange,
  onReset,
  onLoadSample,
  onNavigateTab,
  onInspectDrugInfusion,
}: CalculatorTabProps) {
  const [copied, setCopied] = useState(false);
  const [drugSearch, setDrugSearch] = useState('');

  const missingKeySet = new Set(result.missingFields.map((m) => m.fieldKey));
  const filledRequiredCount =
    result.requiredCountTotal - result.missingFields.length;

  const filteredDrugs = useMemo(() => {
    const q = normalizeSearchText(drugSearch);
    if (!q) return ANTIBIOTIC_DRUGS_24;
    return ANTIBIOTIC_DRUGS_24.filter((d) =>
      normalizeSearchText(`${d.name} ${d.groupLabel}`).includes(q)
    );
  }, [drugSearch]);

  const selectedDiagnosis = form.diagnosisId
    ? DIAGNOSES_15.find((d) => d.id === form.diagnosisId) ?? null
    : null;
  const selectedTier = selectedDiagnosis
    ? selectedDiagnosis.tiers.find((t) => t.id === form.tierId) ??
      selectedDiagnosis.tiers[0]
    : null;

  const toggleDrug = (id: AntibioticId) => {
    onChange((prev) => ({
      ...prev,
      selectedDrugIds: prev.selectedDrugIds.includes(id)
        ? prev.selectedDrugIds.filter((x) => x !== id)
        : [...prev.selectedDrugIds, id],
    }));
  };

  const addDrugIfMissing = (id: AntibioticId) => {
    onChange((prev) => ({
      ...prev,
      selectedDrugIds: prev.selectedDrugIds.includes(id)
        ? prev.selectedDrugIds
        : [...prev.selectedDrugIds, id],
    }));
  };

  const handleFocusField = (fieldKey: string) => {
    const el = document.getElementById(`abx-field-${fieldKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const focusable = el.querySelector<HTMLElement>('input, select, button');
      focusable?.focus();
    }
  };

  const handleCopySummary = async () => {
    const text = buildAntibioticsSummaryText(form, result);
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

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* LEFT COLUMN: PATIENT INPUTS, DIAGNOSIS & DRUG PICKER */}
      <section className="space-y-4 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
            <div className="min-w-0">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                <Calculator className="h-4.5 w-4.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <span className="truncate">Thông số bệnh nhân &amp; Chọn phác đồ</span>
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Đã nhập{' '}
                <span className="num-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {filledRequiredCount}/{result.requiredCountTotal}
                </span>{' '}
                thông số bắt buộc · Tự tính CrCl, chỉnh liều gan–thận &amp; kiểm tra tương tác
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

          {/* SECTION 1: DIAGNOSIS & SEVERITY TIER (15 TOPICS) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                1. Chẩn đoán (15 bệnh lý BYT 708) &amp; Kháng sinh (24 thuốc)
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab('scores_diseases')}
                className="text-xs font-bold text-teal-700 hover:underline dark:text-teal-300"
              >
                Tính MASCC &amp; 15 Bệnh →
              </button>
            </div>

            <div id="abx-field-diagnosisId" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="select-abx-diagnosis"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Chẩn đoán nhiễm khuẩn
                </label>
                <select
                  id="select-abx-diagnosis"
                  value={form.diagnosisId ?? ''}
                  onChange={(e) => {
                    const nextId = (e.target.value || null) as DiagnosisId | null;
                    const diag = nextId
                      ? DIAGNOSES_15.find((d) => d.id === nextId)
                      : null;
                    onChange((prev) => ({
                      ...prev,
                      diagnosisId: nextId,
                      tierId: diag ? diag.tiers[0].id : null,
                    }));
                  }}
                  className={`w-full rounded-xl border bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                    missingKeySet.has('diagnosisId')
                      ? 'border-amber-300 dark:border-amber-800/70'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <option value="">-- Chọn 1 trong 15 chẩn đoán --</option>
                  <optgroup label="Chương I — Nhiễm khuẩn hô hấp">
                    {DIAGNOSES_15.filter((d) => d.chapter === 'respiratory').map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Chương II — Nhiễm khuẩn huyết & Sốc NK">
                    {DIAGNOSES_15.filter((d) => d.chapter === 'sepsis').map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Chương IV & V — Da mô mềm & Tiêu hóa">
                    {DIAGNOSES_15.filter((d) => d.chapter === 'skin_gi').map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Chương VI–XI — Xương khớp, TKTW, Tiết niệu & SGMD">
                    {DIAGNOSES_15.filter((d) => d.chapter === 'bone_cns_gu_fn').map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label
                  htmlFor="select-abx-tier"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Phân tầng / Tình huống lâm sàng
                </label>
                <select
                  id="select-abx-tier"
                  disabled={!selectedDiagnosis}
                  value={selectedTier?.id ?? ''}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, tierId: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-50 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {selectedDiagnosis ? (
                    selectedDiagnosis.tiers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))
                  ) : (
                    <option value="">Chọn chẩn đoán trước</option>
                  )}
                </select>
              </div>
            </div>

            {/* Quick-add recommended drugs for active diagnosis */}
            {selectedTier && (
              <div className="rounded-xl border border-teal-200/80 bg-teal-50/45 p-3 dark:border-teal-900/70 dark:bg-teal-950/25">
                <p className="text-[11px] font-bold text-teal-900 dark:text-teal-300">
                  Bấm để thêm nhanh thuốc gợi ý của phác đồ vào đơn kiểm tra:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedTier.recommendedDrugIds.map((drugId) => {
                    const drug = DRUG_BY_ID[drugId];
                    if (!drug) return null;
                    const chosen = form.selectedDrugIds.includes(drugId);
                    return (
                      <button
                        key={drugId}
                        type="button"
                        onClick={() => toggleDrug(drugId)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                          chosen
                            ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-teal-300/80 bg-white text-teal-900 hover:border-teal-500 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-200'
                        }`}
                      >
                        {chosen ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Plus className="h-3 w-3" />
                        )}
                        {drug.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Multi-select 24 Antibiotics picker */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Đơn kháng sinh đang kiểm tra ({form.selectedDrugIds.length} thuốc / 24 KS)
                </span>
                {form.selectedDrugIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({ ...prev, selectedDrugIds: [] }))
                    }
                    className="text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                  >
                    Xóa các thuốc đã chọn
                  </button>
                )}
              </div>

              {form.selectedDrugIds.length > 0 && (
                <div className="mb-2.5 flex flex-wrap gap-1.5">
                  {form.selectedDrugIds.map((id) => {
                    const d = DRUG_BY_ID[id];
                    if (!d) return null;
                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white dark:bg-teal-500 dark:text-slate-950"
                      >
                        {d.name}
                        <button
                          type="button"
                          onClick={() => toggleDrug(id)}
                          aria-label={`Bỏ ${d.name}`}
                          className="rounded-full p-0.5 hover:bg-black/15"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="relative mb-2">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={drugSearch}
                  onChange={(e) => setDrugSearch(e.target.value)}
                  placeholder="Tìm trong 24 kháng sinh (VD: Vancomycin, Meropenem, Pip-tazo...)"
                  className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="flex max-h-32 flex-wrap gap-1 overflow-y-auto pr-1">
                {filteredDrugs.map((drug) => {
                  const active = form.selectedDrugIds.includes(drug.id);
                  return (
                    <button
                      key={drug.id}
                      type="button"
                      onClick={() => toggleDrug(drug.id)}
                      className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                        active
                          ? 'border-teal-600 bg-teal-100 text-teal-900 dark:border-teal-400 dark:bg-teal-950 dark:text-teal-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {drug.index}. {drug.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION 2: ANTHROPOMETRICS & RENAL FUNCTION (COCKCROFT-GAULT) */}
          <div className="mt-5 space-y-3.5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                2. Nhân trắc &amp; Chức năng thận (Cockcroft–Gault)
              </span>
              {result.crCl !== null && (
                <span
                  className={`num-tabular rounded-md px-2 py-0.5 text-[11px] font-extrabold ${
                    result.crCl < 30 || form.onHemodialysis
                      ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                      : result.crCl <= 50
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  CrCl = {formatViNumber(result.crCl, 1)} mL/phút
                  {form.onHemodialysis ? ' (HD)' : ''}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {/* Age */}
              <div id="abx-field-ageYears">
                <label
                  htmlFor="input-abx-age"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Tuổi <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="input-abx-age"
                    type="text"
                    inputMode="numeric"
                    value={form.ageYears}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, ageYears: e.target.value }))
                    }
                    placeholder="VD: 62"
                    className={`num-tabular w-full rounded-xl border bg-white py-2 pr-10 pl-3 text-sm font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('ageYears')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[11px] text-slate-400">
                    tuổi
                  </span>
                </div>
              </div>

              {/* Sex */}
              <div id="abx-field-sex">
                <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Giới <span className="text-rose-500">*</span>
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {(
                    [
                      { id: 'male', label: 'Nam' },
                      { id: 'female', label: 'Nữ' },
                    ] as { id: PatientSex; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({ ...prev, sex: opt.id }))
                      }
                      className={`rounded-xl border py-2 text-xs font-bold transition ${
                        form.sex === opt.id
                          ? 'border-teal-600 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                          : missingKeySet.has('sex')
                            ? 'border-amber-300 bg-amber-50/30 text-slate-700 dark:border-amber-800/70 dark:text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight ABW */}
              <div id="abx-field-weightKg">
                <label
                  htmlFor="input-abx-weight"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Cân nặng <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="input-abx-weight"
                    type="text"
                    inputMode="decimal"
                    value={form.weightKg}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, weightKg: e.target.value }))
                    }
                    placeholder="VD: 65"
                    className={`num-tabular w-full rounded-xl border bg-white py-2 pr-9 pl-3 text-sm font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('weightKg')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[11px] text-slate-400">
                    kg
                  </span>
                </div>
              </div>

              {/* Height */}
              <div id="abx-field-heightCm">
                <label
                  htmlFor="input-abx-height"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Chiều cao <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="input-abx-height"
                    type="text"
                    inputMode="decimal"
                    value={form.heightCm}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, heightCm: e.target.value }))
                    }
                    placeholder="VD: 168"
                    className={`num-tabular w-full rounded-xl border bg-white py-2 pr-9 pl-3 text-sm font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('heightCm')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[11px] text-slate-400">
                    cm
                  </span>
                </div>
              </div>
            </div>

            {/* SCr + Unit toggle + Hemodialysis */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div id="abx-field-scrInput" className="sm:col-span-7">
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="input-abx-scr"
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Creatinin huyết thanh (SCr) <span className="text-rose-500">*</span>
                  </label>
                  {result.scrMgDl !== null && (
                    <span className="num-tabular text-[10px] font-semibold text-slate-500">
                      {form.scrUnit === 'umol/L'
                        ? `= ${formatViNumber(result.scrMgDl, 2)} mg/dL`
                        : `= ${formatViNumber(result.scrMgDl * 88.4, 1)} µmol/L`}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    id="input-abx-scr"
                    type="text"
                    inputMode="decimal"
                    value={form.scrInput}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, scrInput: e.target.value }))
                    }
                    placeholder={
                      form.scrUnit === 'umol/L' ? 'VD: 132,6' : 'VD: 1,5'
                    }
                    className={`num-tabular min-w-0 flex-1 rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-900 placeholder:font-normal focus:border-teal-500 focus:outline-none dark:bg-slate-950 dark:text-slate-100 ${
                      missingKeySet.has('scrInput')
                        ? 'border-amber-300 dark:border-amber-800/70'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  />
                  <div className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
                    {(['umol/L', 'mg/dL'] as ScrUnit[]).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() =>
                          onChange((prev) => ({ ...prev, scrUnit: u }))
                        }
                        className={`rounded-lg px-2 py-1 text-xs font-bold transition ${
                          form.scrUnit === u
                            ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-end sm:col-span-5">
                <label
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs transition ${
                    form.onHemodialysis
                      ? 'border-red-400 bg-red-50/75 font-bold text-red-900 dark:border-red-700 dark:bg-red-950/45 dark:text-red-200'
                      : 'border-slate-200 bg-slate-50/60 font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300'
                  }`}
                >
                  <span>Lọc máu ngắt quãng (HD)?</span>
                  <input
                    type="checkbox"
                    checked={form.onHemodialysis}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        onHemodialysis: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 shrink-0 cursor-pointer accent-red-600"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* SECTION 3: LIVER, ALLERGY, PREGNANCY & INTERACTING CO-MEDS */}
          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              3. Gan, Dị ứng Beta-lactam, Thuốc nền &amp; Cờ lâm sàng
            </span>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="select-abx-liver"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Chức năng gan
                </label>
                <select
                  id="select-abx-liver"
                  value={form.liverStatus}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      liverStatus: e.target.value as LiverStatus,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="normal">Bình thường</option>
                  <option value="child_ab">Child-Pugh A–B</option>
                  <option value="child_c">Suy gan nặng (Child-Pugh C)</option>
                  <option value="severe_cholestasis">Tắc mật nặng</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="select-abx-allergy"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Tiền sử dị ứng Beta-lactam
                </label>
                <select
                  id="select-abx-allergy"
                  value={form.betaLactamAllergy}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      betaLactamAllergy: e.target.value as BetaLactamAllergy,
                    }))
                  }
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold focus:border-teal-500 focus:outline-none dark:bg-slate-950 ${
                    form.betaLactamAllergy === 'severe_anaphylaxis_sjs'
                      ? 'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:text-red-200'
                      : 'border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:text-slate-100'
                  }`}
                >
                  <option value="none">Không dị ứng</option>
                  <option value="mild_rash">Phát ban nhẹ (không phản vệ)</option>
                  <option value="severe_anaphylaxis_sjs">
                    Sốc phản vệ / SJS–TEN (CHẶN Beta-lactam)
                  </option>
                </select>
              </div>
            </div>

            {/* Co-medication & clinical risk toggles */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-4">
              {(
                [
                  { k: 'isPregnantOrLactating', l: 'Có thai / cho con bú', red: false },
                  { k: 'onValproate', l: 'Đang dùng Valproate', red: true },
                  { k: 'onMethotrexate', l: 'Hóa trị Methotrexate', red: true },
                  { k: 'onCisplatin', l: 'Hóa trị Cisplatin', red: false },
                  { k: 'onWarfarin', l: 'Đang dùng Warfarin', red: false },
                  { k: 'onQtDrugOndansetron', l: 'Ondansetron / QTc', red: false },
                  { k: 'suspectMrsa', l: 'Nghi MRSA', red: false },
                  { k: 'suspectAnaerobes', l: 'Nghi Kỵ khí', red: false },
                ] as const
              ).map((item) => {
                const checked = form[item.k];
                return (
                  <label
                    key={item.k}
                    className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 transition ${
                      checked
                        ? item.red
                          ? 'border-red-500 bg-red-50 font-bold text-red-900 dark:border-red-600 dark:bg-red-950/50 dark:text-red-200'
                          : 'border-amber-400 bg-amber-50 font-bold text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-slate-200 bg-slate-50/60 font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300'
                    }`}
                  >
                    <span className="leading-tight">{item.l}</span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, [item.k]: e.target.checked }))
                      }
                      className="h-3.5 w-3.5 shrink-0 cursor-pointer accent-teal-600"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Discreet Sample Case Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Kiểm thử nhanh (Nam 62t · 65 kg · SCr 132,6 → CrCl 46 · Sốt giảm BCH · Cefepime + Vancomycin):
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

      {/* RIGHT COLUMN: HERO CrCl + REGIMEN + ADJUSTED DRUG ORDERS FIRST */}
      <section className="space-y-4 lg:sticky lg:top-20 lg:col-span-5">
        {!result.isReady ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/90 p-5 shadow-xs dark:border-slate-700 dark:bg-[#111827]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Nhập thông số bệnh nhân để tính CrCl &amp; hiệu chỉnh kháng sinh
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  App tự động chọn cân nặng tính toán (ABW / IBW / AdjBW), tính CrCl Cockcroft–Gault, chỉnh liều gan–thận cho 24 KS và rà soát tương tác thuốc ung thư.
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
          </div>
        ) : (
          <div className="space-y-4">
            {/* LARGE VIVID HERO CrCl CARD (Color-coded by Renal Function) */}
            {(() => {
              const crClVal = result.crCl ?? 0;
              const crClGradient =
                form.onHemodialysis || crClVal < 10
                  ? 'from-red-600 via-red-700 to-rose-800 shadow-red-600/25'
                  : crClVal < 30
                    ? 'from-orange-600 via-rose-600 to-red-600 shadow-rose-600/25'
                    : crClVal <= 50
                      ? 'from-amber-500 via-orange-500 to-orange-600 shadow-amber-500/25'
                      : 'from-emerald-600 via-teal-600 to-cyan-700 shadow-teal-600/25';
              const renalStatusLabel = form.onHemodialysis
                ? 'LỌC MÁU NGẮT QUÃNG (HD) — Cần liều sau HD'
                : crClVal < 10
                  ? 'SUY THẬN RẤT NẶNG (< 10 mL/phút)'
                  : crClVal < 30
                    ? 'SUY THẬN NẶNG (10–29 mL/phút)'
                    : crClVal <= 50
                      ? 'SUY THẬN NHẸ – TRUNG BÌNH (30–50 mL/phút)'
                      : 'CHỨC NĂNG THẬN BẢO TỒN (> 50 mL/phút)';

              return (
                <div
                  className={`num-tabular rounded-2xl bg-gradient-to-br p-5 text-white shadow-lg ${crClGradient}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="block text-[11px] font-extrabold tracking-wider text-white/85 uppercase">
                        Độ thanh thải Creatinin (CrCl — Cockcroft–Gault)
                      </span>
                      <div className="mt-1.5 flex items-baseline gap-2">
                        <strong className="text-4xl font-black tracking-tight sm:text-5xl">
                          {formatViNumber(crClVal, 1)}
                        </strong>
                        <span className="text-sm font-bold text-white/90">
                          mL/phút
                        </span>
                      </div>
                    </div>
                    <span className="rounded-xl bg-black/20 px-2.5 py-1 text-[11px] font-extrabold tracking-wide backdrop-blur-xs">
                      {renalStatusLabel}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-black/15 px-3 py-2 text-xs backdrop-blur-xs">
                    <div>
                      <span className="block text-[10px] font-semibold text-white/75 uppercase">
                        Dùng {result.weightInfo!.dosingWeightType}
                      </span>
                      <strong className="text-sm font-extrabold">
                        {formatViNumber(result.weightInfo!.dosingWeightKg, 1)} kg
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-white/75 uppercase">
                        ABW / IBW
                      </span>
                      <strong className="text-sm font-extrabold">
                        {formatViNumber(result.weightInfo!.abwKg, 0)} /{' '}
                        {formatViNumber(result.weightInfo!.ibwKg, 0)} kg
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-white/75 uppercase">
                        SCr quy đổi
                      </span>
                      <strong className="text-sm font-extrabold">
                        {formatViNumber(result.scrMgDl ?? 0, 2)} mg/dL
                      </strong>
                    </div>
                  </div>
                  {result.weightInfo!.isObeseForDosing && (
                    <p className="mt-2 text-[11px] font-bold text-amber-100">
                      • Béo phì (ABW &gt; 1,25×IBW): App tự dùng AdjBW cho CrCl &amp; Aminoglycosid; riêng Vancomycin tính theo ABW.
                    </p>
                  )}
                </div>
              );
            })()}

            {/* HERO CARD 2: EMPIRIC REGIMEN (SEPARATED LARGER LINES) & ADJUSTED DRUG ORDERS */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#111827]">
              {/* Active Diagnosis Empiric Regimen — Separated Lines & Larger Font */}
              {result.activeDiagnosis && result.activeTier && (
                <div className="rounded-xl border-2 border-teal-200 bg-teal-50/45 p-3.5 dark:border-teal-800/80 dark:bg-teal-950/25">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-teal-200/70 pb-2 dark:border-teal-800/70">
                    <span className="text-xs font-extrabold tracking-wide text-teal-900 uppercase dark:text-teal-300">
                      Phác đồ gợi ý BYT 708 — {result.activeDiagnosis.shortName}
                    </span>
                    <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                      {result.activeTier.label}
                    </span>
                  </div>

                  {/* Separated Regimen Option Lines (Larger font) */}
                  <div className="mt-2.5 space-y-2">
                    <span className="block text-[11px] font-extrabold text-slate-600 uppercase dark:text-slate-300">
                      Phác đồ ưu tiên:
                    </span>
                    {splitClinicalLines(result.activeTier.regimenSummary).map(
                      (line, idx) => (
                        <div
                          key={line}
                          className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-white px-3 py-2.5 shadow-2xs dark:border-teal-800/70 dark:bg-slate-900/85"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700 text-[11px] font-extrabold text-white dark:bg-teal-400 dark:text-slate-950">
                            {idx + 1}
                          </span>
                          <p className="text-sm leading-snug font-extrabold text-slate-900 dark:text-slate-50">
                            {line}
                          </p>
                        </div>
                      )
                    )}
                  </div>

                  {/* Separated Standard Dosing Lines (Larger readable font) */}
                  <div className="mt-3 space-y-1.5">
                    <span className="block text-[11px] font-extrabold text-slate-600 uppercase dark:text-slate-300">
                      Liều chuẩn từng thuốc:
                    </span>
                    {splitClinicalLines(result.activeTier.standardDosing).map(
                      (doseLine) => (
                        <div
                          key={doseLine}
                          className="num-tabular flex items-start gap-2 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-2 text-[13px] leading-snug font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-100"
                        >
                          <Pill className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                          <span>{doseLine}</span>
                        </div>
                      )
                    )}
                  </div>

                  <p className="num-tabular mt-2.5 rounded-lg bg-sky-50/90 px-3 py-2 text-xs leading-relaxed font-medium text-sky-950 dark:bg-sky-950/40 dark:text-sky-100">
                    <strong>Thời gian &amp; lưu ý:</strong> {result.activeTier.durationAndNotes}
                  </p>
                  {result.activeTier.outsideListNote && (
                    <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                      {result.activeTier.outsideListNote}
                    </p>
                  )}
                  {(form.suspectMrsa || form.suspectAnaerobes) && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {form.suspectMrsa && !form.selectedDrugIds.includes('vancomycin') && (
                        <button
                          type="button"
                          onClick={() => addDrugIfMissing('vancomycin')}
                          className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-rose-700"
                        >
                          + Thêm Vancomycin (MRSA)
                        </button>
                      )}
                      {form.suspectAnaerobes &&
                        !form.selectedDrugIds.includes('metronidazole') && (
                          <button
                            type="button"
                            onClick={() => addDrugIfMissing('metronidazole')}
                            className="rounded-lg bg-cyan-700 px-2.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-cyan-800"
                          >
                            + Thêm Metronidazole (Kỵ khí)
                          </button>
                        )}
                    </div>
                  )}
                </div>
              )}

              {/* Adjusted Doses for Selected Antibiotics */}
              {result.adjustedDrugs.length > 0 ? (
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 uppercase dark:text-slate-100">
                      <Pill className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      Đơn hiệu chỉnh Gan–Thận ({result.adjustedDrugs.length} thuốc)
                    </span>
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                      Liều nạp đầu giữ 100%
                    </span>
                  </div>

                  {result.adjustedDrugs.map((rec) => (
                    <div
                      key={rec.drug.id}
                      className={`num-tabular rounded-xl border border-l-4 p-3.5 text-xs shadow-2xs ${
                        rec.isBlocked
                          ? 'border-red-400 border-l-red-600 bg-red-50/90 dark:border-red-700 dark:bg-red-950/50'
                          : `border-slate-200 ${getDrugGroupLeftBorder(rec.drug.group)} bg-white dark:border-slate-800 dark:bg-slate-900/70`
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <strong className="text-[15px] font-extrabold text-slate-950 dark:text-white">
                            {rec.drug.name}
                          </strong>
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${getDrugGroupChipClass(rec.drug.group)}`}
                          >
                            {rec.drug.groupLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onInspectDrugInfusion(rec.drug.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                        >
                          <Syringe className="h-3 w-3" />
                          Pha &amp; giọt/phút
                        </button>
                      </div>

                      {rec.isBlocked && rec.blockReason && (
                        <p className="mt-2 rounded-lg bg-red-600 px-3 py-2 text-xs font-extrabold text-white">
                          {rec.blockReason}
                        </p>
                      )}

                      <div className="mt-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                        <span className="block text-[10px] font-bold text-slate-500 uppercase dark:text-slate-400">
                          Liều duy trì ({rec.renalBandLabel}):
                        </span>
                        <p className="mt-0.5 text-sm font-extrabold text-slate-950 dark:text-teal-200">
                          {renderRenalCellText(rec.adjustedRenalDose)}
                        </p>
                      </div>

                      {rec.weightBasedCalcNote && (
                        <p className="mt-2 rounded-lg border border-teal-200 bg-teal-50/80 px-3 py-2 text-xs font-bold text-teal-950 dark:border-teal-800 dark:bg-teal-950/45 dark:text-teal-100">
                          {rec.weightBasedCalcNote}
                        </p>
                      )}

                      {rec.hepaticNote && (
                        <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-950 dark:border-amber-800 dark:bg-amber-950/45 dark:text-amber-200">
                          Suy gan: {rec.hepaticNote}
                        </p>
                      )}

                      {rec.fosfomycinSodiumMeqNote && (
                        <p className="mt-2 rounded-lg border border-orange-300 bg-orange-50 px-3 py-2 text-xs font-bold text-orange-950 dark:border-orange-800 dark:bg-orange-950/45 dark:text-orange-200">
                          {rec.fosfomycinSodiumMeqNote}
                        </p>
                      )}

                      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-slate-100">Truyền TM:</strong>{' '}
                        {rec.drug.ivInfusionPrep}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3.5 text-center text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
                  Bấm chọn 1 hoặc nhiều thuốc ở cột trái để tính liều hiệu chỉnh gan–thận, tải lượng Na⁺ và kiểm tra tương tác cặp.
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 active:scale-[0.99] dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Đã sao chép y lệnh!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Sao chép tóm tắt kháng sinh
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('renal_adr')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-400 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-900 transition hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Bảng Gan–Thận &amp; ADR
                </button>
              </div>
            </div>

            {/* CRITICAL RED ALERTS */}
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
                        <p className="text-xs font-extrabold uppercase">
                          {alert.title}
                        </p>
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
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
